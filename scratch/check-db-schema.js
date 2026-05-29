const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkSchema() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .limit(5);

  if (error) {
    console.error('Error fetching categories:', error);
  } else {
    console.log('Categories data sample:', JSON.stringify(data, null, 2));
  }
}

checkSchema();
