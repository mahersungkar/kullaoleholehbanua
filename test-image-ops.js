require('dotenv').config({ path: '.env.local' });

const API_URL = 'http://localhost:3000/api/site-content';
const SECRET_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

async function testImageOps() {
    console.log('🖼️ TESTING IMAGE OPS (UPDATE & DELETE)...');
    console.log('--------------------------------------------------\n');

    try {
        // 1. UPDATE: Set sebuah gambar dummy
        console.log('📤 Step 1: Updating Image URL...');
        const updateRes = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${SECRET_KEY}`
            },
            body: JSON.stringify({
                key: 'test-image-logic',
                content: { url: 'https://placehold.co/600x400?text=Kulla+Image' }
            })
        });

        if (updateRes.ok) console.log('✅ Update Success: Image URL stored.');

        // 2. VERIFY UPDATE
        const check1 = await (await fetch(API_URL)).json();
        console.log('🔍 Current Data:', check1['test-image-logic']);

        // 3. DELETE (CLEAR): Mengosongkan URL
        console.log('\n🗑️ Step 2: Deleting (Clearing) Image URL...');
        const deleteRes = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${SECRET_KEY}`
            },
            body: JSON.stringify({
                key: 'test-image-logic',
                content: { url: '' } // Simulasi klik hapus
            })
        });

        if (deleteRes.ok) console.log('✅ Delete Success: Image URL cleared.');

        // 4. VERIFY DELETE
        const check2 = await (await fetch(API_URL)).json();
        const finalUrl = check2['test-image-logic']?.url;
        
        if (finalUrl === '') {
            console.log('✅ VERIFIED: Image is now empty in Database.');
        } else {
            console.error('❌ FAILED: Image URL still exists:', finalUrl);
        }

        console.log('\n--------------------------------------------------');
        console.log('✨ IMAGE OPS TEST FINISHED');

    } catch (error) {
        console.error('💥 ERROR:', error.message);
    }
}

testImageOps();
