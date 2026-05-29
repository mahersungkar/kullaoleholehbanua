const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function checkOrderItems() {
    console.log('Fetching orders and order_items...');
    const { data, error } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .limit(1);

    if (error) {
        console.error('Fetch Error:', error);
    } else {
        console.log('First Order:', JSON.stringify(data, null, 2));
    }
}

checkOrderItems();
