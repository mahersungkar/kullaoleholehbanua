
const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

async function testSave() {
  const key = 'social_links'
  const content = {
    instagram: 'https://instagram.com/test',
    facebook: '',
    tiktok: ''
  }
  const { data, error } = await supabase.from('site_content').upsert({ key, content })
  if (error) console.error('Error:', error)
  else console.log('Saved successfully')
}

testSave()
