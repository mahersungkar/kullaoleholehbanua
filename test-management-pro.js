require('dotenv').config({ path: '.env.local' });

const API_URL = 'http://localhost:3000/api/site-content'; // BACK TO PORT 3000
const SECRET_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

async function runManagementTest() {
    console.log('🚀 STARTING SITE MANAGEMENT AUTOMATION TEST (Port 3000)...');
    console.log('--------------------------------------------------\n');

    const testData = {
        batch: [
            { key: 'admin-name', content: 'Admin Super Kulla Test' },
            { key: 'whatsapp-number', content: '62818123116' },
            { key: 'whatsapp_group_link', content: 'https://chat.whatsapp.com/KullaCommunityTest' },
            {
                key: 'social_links',
                content: {
                    instagram: 'https://www.instagram.com/kulla_oleholehbanua/?hl=en',
                    facebook: 'https://facebook.com/kulla.test',
                    tiktok: 'https://www.tiktok.com/@kullaoleholehbanua'
                }
            },
            {
                key: 'footer_info',
                content: {
                    description: 'Oleh-oleh premium khas Kalimantan dengan kualitas terbaik dan rasa autentik.',
                    address_bandara: 'Cabang Bandara Syamsudin Noor, Banjarbaru.',
                    address_pusat: 'Cabang Pusat Martapura, Kabupaten Banjar.'
                }
            },
            {
                key: 'curated_section',
                content: {
                    title1: 'PILIH OLEH-OLEH',
                    title2: 'IMPIANMU',
                    description: 'Kalimantan cultural style dipadukan dengan estetika modern temukan koleksi eksklusif yang menggabungkan keindahan tradisional dengan sentuhan masa kini yang mewah.',
                    img_left: 'https://placehold.co/400x600?text=Left+Visual',
                    img_center: 'https://placehold.co/400x600?text=Center+Visual',
                    img_right: 'https://placehold.co/400x600?text=Right+Visual',
                    badge_left: 'Premium',
                    badge_center: 'Terlaris',
                    badge_right: 'Khas Banua'
                }
            },
            {
                key: 'pesona_section',
                content: {
                    hashtag: 'PESONA KALIMANTAN',
                    title_main: 'Warisan Budaya dalam',
                    title_gold: 'Setiap Produk',
                    description1: 'Kulla menghadirkan esensi terbaik Kalimantan...',
                    description2: 'Setiap produk yang Anda pilih mendukung pengrajin lokal...',
                    features: [
                        '100% Produk Lokal Autentik',
                        'Pemberdayaan Pengrajin Daerah',
                        'Pelestarian Budaya Banua',
                        'Kualitas Premium Terjamin'
                    ],
                    images: [
                        'https://placehold.co/600x600?text=Grid+1',
                        'https://placehold.co/600x600?text=Grid+2',
                        'https://placehold.co/600x600?text=Grid+3',
                        'https://placehold.co/600x600?text=Grid+4'
                    ]
                }
            },
            {
                key: 'whatsapp_group_section',
                content: {
                    title_line1_black: 'Dapatkan',
                    title_line1_gold: 'Penawaran',
                    title_line2_gold: 'Eksklusif',
                    title_line3_black: 'Langsung ke HP Anda',
                    description: 'Gabung grup WhatsApp kami sekarang dan dapatkan notifikasi promo, koleksi terbaru, dan tips memilih oleh-oleh Kalimantan terbaik.',
                    img_left: 'https://placehold.co/400x600?text=Promo+Left',
                    img_right: 'https://placehold.co/400x600?text=Promo+Right'
                }
            }
        ]
    };

    try {
        console.log('📡 Sending Batch Update to API...');
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${SECRET_KEY}`
            },
            body: JSON.stringify(testData)
        });

        const responseText = await res.text();
        let result;
        try {
            result = JSON.parse(responseText);
        } catch (e) {
            console.error('❌ API Error (Non-JSON):', responseText);
            process.exit(1);
        }

        if (res.ok) {
            console.log('✅ SUCCESS: Batch Settings Updated!');
        } else {
            console.error('❌ FAIL:', result.error || responseText);
            process.exit(1);
        }

        console.log('\n🔍 VERIFYING SAVED DATA...');
        const getRes = await fetch(API_URL);
        const savedData = await getRes.json();

        const checks = [
            { name: 'Admin Name', val: savedData['admin-name'] === 'Admin Super Kulla Test' },
            { name: 'WA Number', val: savedData['whatsapp-number'] === '62818123116' },
            { name: 'WA Group Title', val: savedData['whatsapp_group_section']?.title_line1_gold === 'Penawaran' },
            { name: 'Pesona Hashtag', val: savedData['pesona_section']?.hashtag === 'PESONA KALIMANTAN' },
            { name: 'Curated Title', val: savedData['curated_section']?.title2 === 'IMPIANMU' }
        ];

        checks.forEach(c => {
            console.log(`${c.val ? '✅' : '❌'} [CHECK] ${c.name}: ${c.val ? 'MATCH' : 'MISMATCH'}`);
        });

        console.log('\n--------------------------------------------------');
        console.log('✨ MANAGEMENT TEST FINISHED');

    } catch (error) {
        console.error('💥 CRITICAL ERROR:', error.message);
    }
}

runManagementTest();
