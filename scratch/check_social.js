
const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

async function checkSpecific() {
  const { data, error } = await supabase.from('site_content').select('*').eq('key', 'social_links')
  console.log('Result for social_links:', data)
}

checkSpecific()
