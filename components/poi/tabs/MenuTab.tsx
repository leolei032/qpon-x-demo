
import React from 'react';
import { POI } from '../../../types';
import { Utensils, ZoomIn } from 'lucide-react';

interface MenuTabProps {
  poi: POI;
}

const MenuTab: React.FC<MenuTabProps> = ({ poi }) => {
  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-xl font-bold flex items-center gap-2 text-slate-900">
          <Utensils size={20} />
          Digital Menu Gallery
        </h2>
        <span className="text-xs font-black text-slate-400 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
          {poi.menuImages?.length || 0} Pages
        </span>
      </div>

      {(poi.menuImages || []).length > 0 ? (
        <div className="flex gap-4 overflow-x-auto pb-8 scrollbar-hide -mx-1 px-1">
          {(poi.menuImages || []).map((img, idx) => (
            <div key={idx} className="shrink-0 w-32 md:w-48 group cursor-pointer">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-2 bg-slate-100 shadow-md transition-all group-hover:shadow-xl ring-1 ring-slate-200/50">
                <img 
                  src={img} 
                  alt={`Menu Page ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ZoomIn size={24} className="text-white drop-shadow-md" />
                </div>
                <div className="absolute bottom-2 left-2 bg-black/30 backdrop-blur-sm px-2 py-0.5 rounded-lg border border-white/10">
                  <span className="text-[9px] text-white font-black uppercase tracking-widest">P.{idx + 1}</span>
                </div>
              </div>
              <h4 className="font-bold text-slate-800 text-xs text-center uppercase tracking-tighter opacity-60 group-hover:opacity-100 transition-opacity">
                Menu Page {idx + 1}
              </h4>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center text-slate-400 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
          <Utensils size={40} className="mx-auto mb-4 opacity-20" />
          <p className="font-bold">Digital menu is currently being scanned.</p>
          <p className="text-xs mt-1">Please check back soon or ask for a physical menu on site.</p>
        </div>
      )}
    </div>
  );
};

export default MenuTab;
