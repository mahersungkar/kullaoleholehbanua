const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function checkSchema() {
    console.log('Checking categories table schema...');
    const { data, error } = await supabase
        .rpc('get_table_columns', { table_name: 'categories' });

    if (error) {
        // If RPC doesn't exist, try a direct query to information_schema if possible, 
        // but Supabase usually restricts this. 
        // Let's try to just fetch one row and see the keys.
        const { data: row, error: fetchError } = await supabase
            .from('categories')
            .select('*')
            .limit(1);
        
        if (fetchError) {
            console.error('Fetch Error:', fetchError);
        } else {
            console.log('Sample row keys:', Object.keys(row[0] || {}));
            console.log('Sample data:', row[0]);
        }
    } else {
        console.log('Columns:', data);
    }
}

checkSchema();
