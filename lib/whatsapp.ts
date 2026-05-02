// WhatsApp Configuration
// Replace this with your actual WhatsApp Business Number
// Format: country code + number (without + sign)
// Example: 62812345678 for +62-812-345-678

export const WHATSAPP_NUMBER = '6281234567890' // Replace with your WhatsApp number

export interface OrderItem {
  name: string
  price: number
  quantity: number
}

export interface CustomerInfo {
  name: string
  phone: string
  address: string
}

export function generateOrderMessage(
  items: OrderItem[],
  customer: CustomerInfo,
  total: number,
  tax: number,
  notes?: string
): string {
  const grandTotal = total + tax
  const itemsList = items
    .map((item) => `• ${item.name} x${item.quantity} = Rp ${(item.price * item.quantity).toLocaleString('id-ID')}`)
    .join('\n')

  const message = `
*PESANAN KULLA - OLEH-OLEH KALIMANTAN*

*DATA PELANGGAN:*
Nama: ${customer.name}
Nomor WhatsApp: ${customer.phone}
Alamat: ${customer.address}

*RINCIAN PESANAN:*
${itemsList}

────────────────────────
Subtotal: Rp ${total.toLocaleString('id-ID')}
PPN 10%: Rp ${tax.toLocaleString('id-ID')}
────────────────────────
*TOTAL: Rp ${grandTotal.toLocaleString('id-ID')}*
────────────────────────

${notes ? `*Catatan Tambahan:*\n${notes}\n` : ''}

Tolong konfirmasi pesanan ini. Terima kasih telah berbelanja di KULLA!
  `.trim()

  return message
}

export function generateWhatsAppLink(message: string): string {
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`
}

export function openWhatsApp(message: string): void {
  const link = generateWhatsAppLink(message)
  window.open(link, '_blank')
}
