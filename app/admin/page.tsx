export default function AdminDashboard() {
  const stats = [
    { label: 'Total Produk', value: '24', trend: '+12% bulan ini' },
    { label: 'Kategori Aktif', value: '8', trend: 'Stabil' },
    { label: 'Banner Aktif', value: '3', trend: 'Sedang tayang' },
    { label: 'Pesanan Hari Ini (WhatsApp)', value: '15', trend: '+5% dari kemarin' },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
      <p className="text-gray-500">Selamat datang di Panel Admin KULLA Oleh-Oleh Banua.</p>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-gray-500 text-sm font-medium mb-2">{stat.label}</h3>
            <p className="text-3xl font-black text-kulla-emerald-900">{stat.value}</p>
            <p className="text-xs text-kulla-gold-600 mt-2 font-medium">{stat.trend}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mt-8">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Aksi Cepat</h2>
        <div className="flex gap-4">
          <button className="bg-kulla-emerald-800 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-kulla-emerald-900 transition">
            + Tambah Produk Baru
          </button>
          <button className="bg-white border-2 border-kulla-emerald-800 text-kulla-emerald-800 px-6 py-3 rounded-xl text-sm font-semibold hover:bg-gray-50 transition">
            + Tambah Banner
          </button>
        </div>
      </div>
    </div>
  )
}
