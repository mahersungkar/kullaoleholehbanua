
const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

async function checkContent() {
  const { data, error } = await supabase.from('site_content').select('*')
  if (error) {
    console.error(error)
    return
  }
  data.forEach(item => {
    console.log(`Key: ${item.key}, Type: ${typeof item.content}, Value:`, item.content)
  })
}

checkContent()
