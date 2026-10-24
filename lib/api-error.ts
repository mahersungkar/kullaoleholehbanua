import { NextResponse } from 'next/server';

// Detail error hanya dicatat di log server, tidak dikirim ke client
// (mencegah bocornya struktur tabel/query database).
export function serverError(error: unknown, context: string) {
  console.error(`[API] ${context}:`, error);
  return NextResponse.json({ error: 'Terjadi kesalahan pada server' }, { status: 500 });
}
