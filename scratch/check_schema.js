
const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

async function checkSchema() {
  console.log('--- PRODUCTS ---')
  const { data: pData } = await supabase.from('products').select('*').limit(1)
  console.log('Fields:', Object.keys(pData?.[0] || {}))

  console.log('--- SITE CONTENT ---')
  const { data: sData } = await supabase.from('site_content').select('*').limit(1)
  console.log('Fields:', Object.keys(sData?.[0] || {}))
  
  if (sData?.[0]) {
    console.log('Sample Content:', sData[0].key, typeof sData[0].content)
  }
}

checkSchema()
