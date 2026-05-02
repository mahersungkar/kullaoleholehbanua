import { Phone, Mail, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-kulla-dark-green text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-black text-xl mb-4 text-kulla-cream">KULLA</h3>
            <p className="text-gray-300 text-sm">
              Marketplace terpercaya untuk oleh-oleh khas Kalimantan berkualitas premium. Kami menjamin keaslian dan kualitas setiap produk.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Kategori Produk</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-kulla-cream transition">Berlian & Aksesoris</a></li>
              <li><a href="#" className="hover:text-kulla-cream transition">Oleh-Oleh Makanan</a></li>
              <li><a href="#" className="hover:text-kulla-cream transition">Kopi Premium</a></li>
              <li><a href="#" className="hover:text-kulla-cream transition">Souvenir</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">Hubungi Kami</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-kulla-cream" />
                <span>+62 812 3456 7890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-kulla-cream" />
                <span>info@kulla.co.id</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-kulla-cream mt-0.5" />
                <span>Banjarmasin, Kalimantan Selatan</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-kulla-green pt-8 text-center text-sm text-gray-300">
          <p>&copy; 2024 KULLA - Oleh-Oleh Khas Kalimantan. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  )
}
