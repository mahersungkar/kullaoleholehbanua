const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function testDirectUpsert() {
    console.log('Testing direct upsert to site_content...');
    const { data, error } = await supabase
        .from('site_content')
        .upsert({
            key: 'test-key',
            content: { hello: 'world' },
            updated_at: new Date().toISOString()
        });

    if (error) {
        console.error('Upsert Error:', error);
    } else {
        console.log('Upsert Success!');
    }
}

testDirectUpsert();
