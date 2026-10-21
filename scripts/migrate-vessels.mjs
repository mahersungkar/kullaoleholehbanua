import { createClient } from '@supabase/supabase-js';
import fs from 'fs/promises';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Error: Supabase environment variables are missing in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ';' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current);
  
  return result.map(val => {
    val = val.trim();
    if (val.startsWith('"') && val.endsWith('"')) {
      val = val.slice(1, -1).trim();
    }
    return val === '' ? null : val;
  });
}

function parseDate(dateStr) {
  if (!dateStr) return new Date().toISOString();
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
}

async function migrate() {
  console.log('🚀 Starting vessel database migration...');
  const csvPath = 'C:\\Users\\Dell\\Downloads\\vessel.csv';

  try {
    const rawContent = await fs.readFile(csvPath, 'utf8');
    const lines = rawContent.split(/\r?\n/).filter(line => line.trim().length > 0);
    
    if (lines.length <= 1) {
      console.error('Error: CSV file is empty or only contains headers.');
      process.exit(1);
    }

    const header = parseCSVLine(lines[0]);
    console.log('Headers parsed:', header);

    console.log('Fetching country flags mapping from Supabase...');
    const countryMap = {};
    const { data: flags, error: flagsError } = await supabase
      .from('country_flags')
      .select('id, code');
    
    if (flagsError) {
      console.warn('⚠️ Warning: country_flags table not found or inaccessible. Flag IDs will map to NULL.');
    } else if (flags) {
      flags.forEach(flag => {
        if (flag.code) {
          countryMap[flag.code.toUpperCase()] = flag.id;
        }
      });
      console.log(`✅ Loaded ${flags.length} country flags mapping.`);
    }

    const vesselsToInsert = [];
    
    for (let i = 1; i < lines.length; i++) {
      const row = parseCSVLine(lines[i]);
      if (row.length < header.length) continue;

      const cnCode = row[3] ? row[3].toUpperCase() : null;
      const countryFlagId = cnCode ? (countryMap[cnCode] || null) : null;

      const createdAt = parseDate(row[5]);
      const createdBy = row[6] || 'system';
      const updatedAt = row[7] ? parseDate(row[7]) : createdAt;
      const updatedBy = row[8] || createdBy;

      const vessel = {
        vessel_code: row[1],
        vessel_name: row[4] || row[0],
        country_flag_id: countryFlagId,
        call_sign: row[9],
        imo_no: null,
        mmsi_no: null,
        year_build: 0,
        teus_capacity: 0,
        weight_capacity: 0.0,
        deadweight: 0.0,
        length_overall: 0.0,
        created_at: createdAt,
        created_by: createdBy,
        updated_at: updatedAt,
        updated_by: updatedBy,
        deleted_at: null,
        deleted_by: null
      };

      vesselsToInsert.push(vessel);
    }

    console.log(`Parsed ${vesselsToInsert.length} vessels. Starting batch insertion...`);

    const chunkSize = 200;
    let insertedCount = 0;

    for (let i = 0; i < vesselsToInsert.length; i += chunkSize) {
      const chunk = vesselsToInsert.slice(i, i + chunkSize);
      const { error } = await supabase.from('vessels').insert(chunk);
      
      if (error) {
        console.error(`❌ Error inserting chunk ${i} to ${i + chunk.length}:`, error.message);
        console.log('Sample error payload:', chunk[0]);
        throw error;
      } else {
        insertedCount += chunk.length;
        console.log(`✅ Inserted ${insertedCount}/${vesselsToInsert.length} vessels...`);
      }
    }

    console.log('✨ Migration completed successfully!');
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
  }
}

migrate();
