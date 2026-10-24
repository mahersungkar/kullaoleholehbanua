// Satu-satunya sumber daftar Super Admin (dipakai middleware & API auth).
// Admin lain dikelola lewat tabel `admin_profiles`.
export const SUPER_ADMIN_EMAILS = [
  'admin@kulla.com',
  'kullaoleholehbanua@gmail.com',
  'simleyy08@gmail.com',
];

export function isSuperAdminEmail(email?: string | null) {
  return SUPER_ADMIN_EMAILS.includes(email?.toLowerCase() || '');
}
