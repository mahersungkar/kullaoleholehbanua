/**
 * Kulla API Automation Tester 🐟
 * Created by Lele
 */

const ENDPOINTS = [
  'http://127.0.0.1:3000/api/products',
  'http://127.0.0.1:3000/api/categories',
  'http://127.0.0.1:3000/api/banners',
  'http://127.0.0.1:3000/api/articles',
  'http://127.0.0.1:3000/api/site-content',
  'http://127.0.0.1:3000/api/orders',
];

// Load env to get Service Role Key for bypass
require('dotenv').config({ path: '.env.local' });
const INTERNAL_SECRET = process.env.SUPABASE_SERVICE_ROLE_KEY;

async function testAPI(url) {
  const start = performance.now();
  try {
    const headers = url.includes('/api/orders') 
      ? { 'Authorization': `Bearer ${INTERNAL_SECRET}` }
      : {};

    const response = await fetch(url, { headers });
    const end = performance.now();
    const duration = (end - start).toFixed(2);

    if (response.ok) {
      console.log(`\x1b[32m✅ [${response.status}] OK\x1b[0m | \x1b[36m${duration}ms\x1b[0m | ${url}`);
    } else {
      console.log(`\x1b[31m🚨 [${response.status}] ERROR\x1b[0m | \x1b[36m${duration}ms\x1b[0m | ${url}`);
    }
  } catch (error) {
    const end = performance.now();
    const duration = (end - start).toFixed(2);
    console.log(`\x1b[31m❌ [FAIL] CRITICAL\x1b[0m | \x1b[36m${duration}ms\x1b[0m | ${url}`);
    console.error(`   👉 Reason: ${error.message}`);
  }
}

async function runTests() {
  console.log('\n\x1b[1m🚀 Kulla API Health Check\x1b[0m');
  console.log('--------------------------------------------------');
  
  for (const url of ENDPOINTS) {
    await testAPI(url);
  }

  console.log('--------------------------------------------------');
  console.log('\x1b[1m✨ Test Finished\x1b[0m\n');
}

runTests();
