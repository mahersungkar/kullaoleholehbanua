const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function checkSchema() {
    console.log('Checking products table schema...');
    const { data: row, error: fetchError } = await supabase
        .from('products')
        .select('*')
        .limit(1);
    
    if (fetchError) {
        console.error('Fetch Error:', fetchError);
    } else {
        console.log('Sample row keys:', Object.keys(row[0] || {}));
    }
}

checkSchema();
