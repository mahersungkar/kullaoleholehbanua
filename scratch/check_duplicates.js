
const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

async function checkDuplicates() {
  const { data, error } = await supabase.from('site_content').select('key')
  if (error) {
    console.error(error)
    return
  }
  const counts = {}
  data.forEach(item => {
    counts[item.key] = (counts[item.key] || 0) + 1
  })
  console.log('Key counts:', counts)
}

checkDuplicates()
