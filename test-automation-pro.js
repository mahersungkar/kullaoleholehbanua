/**
 * KULLA TOTAL AUTOMATION QA 🐟
 * Created by Lele - The Senior Architect
 */

require('dotenv').config({ path: '.env.local' });
const INTERNAL_SECRET = process.env.SUPABASE_SERVICE_ROLE_KEY;
const BASE_URL = 'http://127.0.0.1:3000';

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  bold: '\x1b[1m'
};

async function logStep(msg) {
  console.log(`\n${colors.bold}${colors.cyan}>> ${msg}${colors.reset}`);
}

async function runFullTest() {
  console.log(`${colors.bold}🚀 STARTING TOTAL AUTOMATION TEST...${colors.reset}`);
  console.log('--------------------------------------------------');

  // PHASE 1: HEALTH CHECK (GET)
  await logStep('PHASE 1: HEALTH CHECK (GET)');
  const getEndpoints = [
    '/api/products',
    '/api/categories',
    '/api/banners',
    '/api/articles',
    '/api/site-content',
    '/api/orders'
  ];

  for (const path of getEndpoints) {
    const start = performance.now();
    try {
      const res = await fetch(`${BASE_URL}${path}`, {
        headers: { 'Authorization': `Bearer ${INTERNAL_SECRET}` }
      });
      const duration = (performance.now() - start).toFixed(2);
      if (res.ok) {
        console.log(`${colors.green}✅ [${res.status}] OK${colors.reset} | ${duration}ms | ${path}`);
      } else {
        console.log(`${colors.red}🚨 [${res.status}] ERROR${colors.reset} | ${duration}ms | ${path}`);
      }
    } catch (e) {
      console.log(`${colors.red}❌ FAIL${colors.reset} | ${path} - ${e.message}`);
    }
  }

  // PHASE 2: CRUD CYCLE (POST & DELETE)
  await logStep('PHASE 2: CRUD CYCLE (WRITE TEST)');
  const testProduct = {
    name: 'TEST PRODUCT AUTOMATION',
    description: 'This is an automated test product',
    price: 99999,
    image: 'https://images.unsplash.com/photo-1512152272829-e3139592d56f?q=80&w=1000',
    category_id: null
  };

  try {
    // 1. Create
    console.log('📝 Creating test product...');
    const createRes = await fetch(`${BASE_URL}/api/products`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${INTERNAL_SECRET}`
      },
      body: JSON.stringify(testProduct)
    });

    if (createRes.ok) {
      console.log(`${colors.green}✅ Create Product Success!${colors.reset}`);
      
      // 2. Verify in List
      console.log('🔍 Verifying product in list...');
      const listRes = await fetch(`${BASE_URL}/api/products`);
      const products = await listRes.json();
      const found = products.find(p => p.name === testProduct.name);
      
      if (found) {
        console.log(`${colors.green}✅ Product verified in database! (ID: ${found.id})${colors.reset}`);
        
        // 3. Delete
        console.log('🗑️ Cleaning up (Deleting test product)...');
        const deleteRes = await fetch(`${BASE_URL}/api/products?id=${found.id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${INTERNAL_SECRET}` }
        });
        
        if (deleteRes.ok) {
          console.log(`${colors.green}✅ Cleanup Success! Database is clean.${colors.reset}`);
        } else {
          console.log(`${colors.red}🚨 Cleanup Failed! Please delete manually ID: ${found.id}${colors.reset}`);
        }
      } else {
        console.log(`${colors.red}❌ Verification Failed! Product not found in list.${colors.reset}`);
      }
    } else {
      const err = await createRes.json();
      console.log(`${colors.red}❌ Create Failed: ${err.error}${colors.reset}`);
    }
  } catch (e) {
    console.log(`${colors.red}❌ CRUD Test Fatal Error: ${e.message}${colors.reset}`);
  }

  // PHASE 3: SEO AUDIT
  await logStep('PHASE 3: SEO AUDIT');
  const seoFiles = ['/sitemap.xml', '/robots.txt'];
  for (const file of seoFiles) {
    try {
      const res = await fetch(`${BASE_URL}${file}`);
      if (res.ok) {
        console.log(`${colors.green}✅ Found: ${file}${colors.reset}`);
      } else {
        console.log(`${colors.yellow}⚠️ Missing: ${file}${colors.reset}`);
      }
    } catch (e) {
      console.log(`${colors.red}❌ SEO File Test Error: ${e.message}${colors.reset}`);
    }
  }

  console.log('\n--------------------------------------------------');
  console.log(`${colors.bold}✨ AUTOMATION FINISHED${colors.reset}\n`);
}

runFullTest();
