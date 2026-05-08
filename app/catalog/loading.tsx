import { Skeleton } from "@/components/ui/skeleton"

export default function CatalogLoading() {
  return (
    <main className="min-h-screen bg-kulla-cream flex flex-col pt-[72px]">
      <div className="h-18 py-3 px-6 bg-white border-b border-gray-50 flex items-center justify-between">
         <Skeleton className="w-40 h-10" />
         <Skeleton className="w-96 h-8 rounded-full hidden lg:block" />
         <Skeleton className="w-10 h-10 rounded-full" />
      </div>

      {/* Page Header Skeleton */}
      <div className="bg-kulla-emerald-900 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Skeleton className="w-32 h-4 mx-auto mb-4 bg-white/20" />
          <Skeleton className="w-64 h-12 mx-auto bg-white/20" />
          <Skeleton className="w-24 h-1 mx-auto mt-6 bg-white/20 rounded-full" />
        </div>
      </div>

      {/* Search Bar Skeleton */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4">
           <Skeleton className="max-w-2xl mx-auto h-16 rounded-full mb-6" />
           <div className="flex justify-center gap-3 overflow-hidden">
             {[1,2,3,4,5].map(i => (
               <Skeleton key={i} className="w-32 h-10 rounded-full flex-shrink-0" />
             ))}
           </div>
        </div>
      </div>

      {/* Grid Skeleton */}
      <section className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 py-12 w-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="aspect-[4/5] rounded-3xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
