const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function fetchBanners() {
    const { data, error } = await supabase
        .from('banners')
        .select('*');

    if (error) {
        console.error('Error fetching banners:', error);
    } else {
        console.log('Banners list:', JSON.stringify(data, null, 2));
    }
}

fetchBanners();
