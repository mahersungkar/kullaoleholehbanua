'use client'

export function SkeletonProductCard() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] h-full flex flex-col">
      {/* Image Block */}
      <div className="relative w-full aspect-square bg-gray-100 animate-shimmer" />

      {/* Content Block */}
      <div className="p-5 flex flex-col flex-grow space-y-3">
        {/* Category */}
        <div className="w-1/3 h-3 bg-gray-100 rounded-full animate-shimmer" />
        
        {/* Title */}
        <div className="space-y-2">
          <div className="w-full h-4 bg-gray-100 rounded-full animate-shimmer" />
          <div className="w-5/6 h-4 bg-gray-100 rounded-full animate-shimmer" />
        </div>
        
        {/* Description */}
        <div className="space-y-1.5 flex-grow pt-1">
          <div className="w-full h-2.5 bg-gray-50 rounded-full animate-shimmer" />
          <div className="w-11/12 h-2.5 bg-gray-50 rounded-full animate-shimmer" />
        </div>

        {/* Price */}
        <div className="w-1/2 h-6 bg-gray-100 rounded-full animate-shimmer pt-2" />

        {/* Actions Layout */}
        <div className="flex gap-2 pt-2">
          <div className="flex-grow h-11 bg-gray-100 rounded-xl animate-shimmer" />
          <div className="w-11 h-11 bg-gray-100 rounded-xl animate-shimmer flex-shrink-0" />
        </div>
      </div>
    </div>
  )
}
