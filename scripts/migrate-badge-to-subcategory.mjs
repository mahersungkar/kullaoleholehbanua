// Memindahkan "badge" yang selama ini dipakai sebagai sub kategori menjadi sub kategori sungguhan.
//
// Pemakaian:
//   node scripts/migrate-badge-to-subcategory.mjs           -> dry-run (hanya menampilkan rencana)
//   node scripts/migrate-badge-to-subcategory.mjs --apply   -> jalankan + simpan backup ke scripts/backups/
//
// Aturan:
// - Badge yang namanya ada di DEFAULT_BADGES (label promosi) tidak disentuh.
// - Badge lain dicocokkan ke sub kategori dengan nama sama di bawah kategori utama produk.
//   Kalau belum ada, sub kategori dibuat. Produk dipindah ke sub kategori itu dan badge dikosongkan.
// - Daftar badge di Settings (site_content.product_badges) dikembalikan ke label promosi saja.

import { createClient } from '@supabase/supabase-js';
import fs from 'fs/promises';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const APPLY = process.argv.includes('--apply');
const DEFAULT_BADGES = ['Baru', 'Terlaris', 'Premium', 'Limited Edition'];

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Error: NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY tidak ada di .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const slugify = (name) =>
  name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const norm = (s) => (s || '').trim().toLowerCase();

async function main() {
  const [{ data: categories, error: catErr }, { data: products, error: prodErr }, { data: badgeRow }] = await Promise.all([
    supabase.from('categories').select('*'),
    supabase.from('products').select('id, name, badge, category_id'),
    supabase.from('site_content').select('*').eq('key', 'product_badges').maybeSingle(),
  ]);
  if (catErr) throw catErr;
  if (prodErr) throw prodErr;

  const byId = new Map(categories.map((c) => [c.id, c]));
  const usedSlugs = new Set(categories.map((c) => c.slug));
  const promoBadges = new Set(DEFAULT_BADGES.map(norm));

  const toCreate = new Map(); // key: mainId|badge -> {name, slug, parent_id}
  const moves = [];
  const skipped = [];

  for (const p of products) {
    if (!p.badge || promoBadges.has(norm(p.badge))) continue;

    const cat = byId.get(p.category_id);
    if (!cat) {
      skipped.push({ product: p.name, badge: p.badge, reason: 'kategori produk tidak ditemukan' });
      continue;
    }
    const main = cat.parent_id ? byId.get(cat.parent_id) : cat;

    // Badge sama dengan nama kategori utama (mis. "SNACK", "Aksesoris") -> cukup kosongkan badge
    if (norm(p.badge) === norm(main.name)) {
      moves.push({ product: p, targetId: p.category_id, targetLabel: `${main.name} (tetap)`, existing: true });
      continue;
    }

    const existingSub = categories.find((c) => c.parent_id === main.id && norm(c.name) === norm(p.badge));
    if (existingSub) {
      moves.push({ product: p, targetId: existingSub.id, targetLabel: `${main.name} › ${existingSub.name}`, existing: true });
      continue;
    }

    const key = `${main.id}|${norm(p.badge)}`;
    if (!toCreate.has(key)) {
      let slug = slugify(p.badge);
      if (usedSlugs.has(slug)) slug = `${slugify(main.name)}-${slug}`;
      usedSlugs.add(slug);
      toCreate.set(key, { name: p.badge.trim(), slug, parent_id: main.id, position: 0, mainName: main.name });
    }
    moves.push({ product: p, createKey: key, targetLabel: `${main.name} › ${p.badge.trim()} (baru)` });
  }

  // Ringkasan
  console.log(`\n${APPLY ? 'APPLY' : 'DRY-RUN'}: ${moves.length} produk dipindah, ${toCreate.size} sub kategori baru, ${skipped.length} dilewati\n`);
  console.log('Sub kategori baru:');
  for (const c of toCreate.values()) console.log(`  + ${c.mainName} › ${c.name}  (slug: ${c.slug})`);
  const summary = moves.reduce((acc, m) => ((acc[m.targetLabel] = (acc[m.targetLabel] || 0) + 1), acc), {});
  console.log('\nTujuan pemindahan:');
  for (const [label, n] of Object.entries(summary).sort()) console.log(`  ${String(n).padStart(3)} -> ${label}`);
  if (skipped.length) {
    console.log('\nDilewati:');
    for (const s of skipped) console.log(`  - ${s.product} [${s.badge}]: ${s.reason}`);
  }

  if (!APPLY) {
    console.log('\nTidak ada yang diubah. Jalankan dengan --apply untuk menerapkan.');
    return;
  }

  // Backup sebelum mengubah
  await fs.mkdir('scripts/backups', { recursive: true });
  const backupPath = `scripts/backups/badge-migration-${Date.now()}.json`;
  await fs.writeFile(backupPath, JSON.stringify({
    products: moves.map((m) => ({ id: m.product.id, badge: m.product.badge, category_id: m.product.category_id })),
    product_badges: badgeRow?.content ?? null,
  }, null, 2));
  console.log(`\nBackup disimpan: ${backupPath}`);

  // Buat sub kategori baru
  const createdIds = new Map();
  for (const [key, c] of toCreate) {
    const { data, error } = await supabase
      .from('categories')
      .insert([{ name: c.name, slug: c.slug, parent_id: c.parent_id, position: c.position }])
      .select('id')
      .single();
    if (error) throw new Error(`Gagal membuat sub kategori ${c.name}: ${error.message}`);
    createdIds.set(key, data.id);
  }

  // Pindahkan produk
  let done = 0;
  for (const m of moves) {
    const targetId = m.createKey ? createdIds.get(m.createKey) : m.targetId;
    const { error } = await supabase.from('products').update({ category_id: targetId, badge: null }).eq('id', m.product.id);
    if (error) throw new Error(`Gagal memindah ${m.product.name}: ${error.message}`);
    done++;
  }

  // Daftar badge kembali ke label promosi
  const { error: badgeErr } = await supabase
    .from('site_content')
    .upsert({ key: 'product_badges', content: DEFAULT_BADGES }, { onConflict: 'key' });
  if (badgeErr) throw badgeErr;

  console.log(`Selesai: ${createdIds.size} sub kategori dibuat, ${done} produk dipindah, daftar badge di-reset.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
