
import React from 'react';
import { POI } from '../../types';

interface PoiGalleryProps {
  poi: POI;
}

const PoiGallery: React.FC<PoiGalleryProps> = ({ poi }) => {
  return (
    <div className="px-4 md:px-8 mb-8">
      <div className="grid grid-cols-12 grid-rows-2 gap-2 h-72 md:h-[32rem] rounded-3xl overflow-hidden shadow-sm">
        <div className="col-span-12 md:col-span-6 row-span-2 relative group cursor-pointer overflow-hidden">
           <img src={poi.imageUrl} alt={poi.name} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700" />
        </div>
        <div className="hidden md:block col-span-3 row-span-1 relative group cursor-pointer overflow-hidden">
           <img src={poi.images?.[1] || poi.imageUrl} className="w-full h-full object-cover" alt="Gallery 1" />
        </div>
        <div className="hidden md:block col-span-3 row-span-1 relative group cursor-pointer overflow-hidden">
           <img src={poi.images?.[2] || poi.imageUrl} className="w-full h-full object-cover" alt="Gallery 2" />
        </div>
        <div className="hidden md:block col-span-2 row-span-1 relative group cursor-pointer overflow-hidden">
           <img src={poi.images?.[3] || poi.imageUrl} className="w-full h-full object-cover" alt="Gallery 3" />
        </div>
        <div className="hidden md:block col-span-2 row-span-1 relative group cursor-pointer overflow-hidden">
           <img src={poi.images?.[4] || poi.imageUrl} className="w-full h-full object-cover" alt="Gallery 4" />
        </div>
        <div className="hidden md:block col-span-2 row-span-1 relative group cursor-pointer overflow-hidden bg-slate-900">
           <img src={poi.imageUrl} className="w-full h-full object-cover opacity-50" alt="More" />
           <div className="absolute inset-0 flex items-center justify-center text-white font-black text-xl">+ {poi.reviewCount}</div>
        </div>
      </div>
    </div>
  );
};

export default PoiGallery;
