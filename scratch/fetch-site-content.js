const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function fetchSiteContent() {
    const { data, error } = await supabase
        .from('site_content')
        .select('*');

    if (error) {
        console.error('Error fetching site content:', error);
    } else {
        console.log('Site Content list:');
        data.forEach(item => {
            console.log(`Key: ${item.key}`);
            console.log(`Content type: ${typeof item.content}`);
            console.log(`Content:`, JSON.stringify(item.content, null, 2));
            console.log('---');
        });
    }
}

fetchSiteContent();
