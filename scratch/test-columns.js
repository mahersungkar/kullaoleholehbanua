const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function testColumns() {
    console.log('Testing if parent_id and is_fixed exist...');
    const { error } = await supabase
        .from('categories')
        .insert([{ 
            name: 'Test Temp', 
            slug: 'test-temp',
            parent_id: null,
            is_fixed: false
        }]);

    if (error) {
        console.log('Error code:', error.code);
        console.log('Error message:', error.message);
        if (error.message.includes('parent_id') || error.message.includes('is_fixed')) {
            console.log('Columns do NOT exist.');
        } else {
            console.log('Some other error occurred.');
        }
    } else {
        console.log('Columns EXIST.');
        // Cleanup
        await supabase.from('categories').delete().eq('slug', 'test-temp');
    }
}

testColumns();
