export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="flex flex-col items-center">
        {/* Spinner */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-kulla-emerald-900/10" />
          <div className="absolute inset-0 rounded-full border-4 border-t-kulla-gold-500 animate-spin" />
        </div>
        
        {/* Text */}
        <div className="mt-6 flex flex-col items-center gap-1">
          <span className="font-display font-black text-xl text-kulla-emerald-900 tracking-tight">KULLA</span>

        </div>
      </div>
    </div>
  )
}
