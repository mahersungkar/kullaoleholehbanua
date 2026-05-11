import { createClient } from '@supabase/supabase-js'
import fs from 'fs/promises'
import path from 'path'
import dotenv from 'dotenv'

// Load environment variables from .env.local
dotenv.config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY // Use service role if available for bypass RLS

if (!supabaseUrl || !supabaseKey) {
  console.error('Error: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY must be set in .env.local')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function migrate() {
  console.log('🚀 Starting migration from mock-db.json to Supabase...')

  try {
    const dbPath = path.join(process.cwd(), 'lib', 'mock-db.json')
    const dbData = JSON.parse(await fs.readFile(dbPath, 'utf8'))

    // 1. Migrate Categories
    console.log('--- Migrating Categories ---')
    const categoryMapping = {} // old_id -> new_uuid
    for (const cat of dbData.categories) {
      const { data, error } = await supabase
        .from('categories')
        .upsert({ name: cat.name, slug: cat.name.toLowerCase().replace(/ /g, '-') })
        .select()
        .single()
      
      if (error) {
        console.error(`Error migrating category ${cat.name}:`, error.message)
      } else {
        categoryMapping[cat.id] = data.id
        console.log(`✅ Category migrated: ${cat.name}`)
      }
    }

    // 2. Migrate Products
    console.log('\n--- Migrating Products ---')
    for (const prod of dbData.products) {
      const payload = {
        name: prod.name,
        description: prod.description,
        details: prod.details,
        price: prod.price,
        promo_price: prod.promo_price || null,
        is_promo: prod.is_promo || false,
        image_url: prod.image,
        images: prod.images || [prod.image],
        badge: prod.badge || null,
        is_featured: prod.is_featured || false,
        category_id: categoryMapping[prod.category_id] || null,
        seo_title: prod.name,
        seo_description: prod.description
      }

      const { error } = await supabase.from('products').upsert(payload, { onConflict: 'name' })
      if (error) {
        console.error(`Error migrating product ${prod.name}:`, error.message)
      } else {
        console.log(`✅ Product migrated: ${prod.name}`)
      }
    }

    // 3. Migrate Banners
    console.log('\n--- Migrating Banners ---')
    for (const banner of dbData.banners) {
      const payload = {
        title1: banner.title1,
        title2: banner.title2,
        description: banner.description,
        image_url: banner.image,
        link_url: banner.link,
        button_text: banner.button_text,
        is_active: true
      }
      const { error } = await supabase.from('banners').upsert(payload, { onConflict: 'title1' })
      if (error) {
        console.error(`Error migrating banner ${banner.title1}:`, error.message)
      } else {
        console.log(`✅ Banner migrated: ${banner.title1}`)
      }
    }

    // 4. Migrate Articles
    console.log('\n--- Migrating Articles ---')
    for (const art of dbData.articles) {
      const payload = {
        title: art.title,
        excerpt: art.excerpt,
        content: art.content,
        image_url: art.image,
        author: art.author,
        published_date: art.date
      }
      const { error } = await supabase.from('articles').upsert(payload, { onConflict: 'title' })
      if (error) {
        console.error(`Error migrating article ${art.title}:`, error.message)
      } else {
        console.log(`✅ Article migrated: ${art.title}`)
      }
    }

    // 5. Migrate Site Content
    console.log('\n--- Migrating Site Content ---')
    for (const [key, content] of Object.entries(dbData.site_content)) {
      const { error } = await supabase.from('site_content').upsert({ key, content })
      if (error) {
        console.error(`Error migrating site content ${key}:`, error.message)
      } else {
        console.log(`✅ Site content migrated: ${key}`)
      }
    }

    console.log('\n✨ Migration completed successfully!')
  } catch (err) {
    console.error('❌ Critical migration error:', err.message)
  }
}

migrate()
