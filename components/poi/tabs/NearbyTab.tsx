
import React from 'react';
import { POI } from '../../../types';
import { MOCK_POIS } from '../../../data/pois';
import { useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';

interface NearbyTabProps {
  currentPoi: POI;
  onPoiChange: (tab: string) => void;
}

const NearbyTab: React.FC<NearbyTabProps> = ({ currentPoi, onPoiChange }) => {
  const navigate = useNavigate();
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in duration-300">
      {MOCK_POIS.filter(p => p.id !== currentPoi.id).slice(0, 4).map(p => (
        <div 
          key={p.id} 
          onClick={() => {
            navigate(`/poi/${p.id}`); 
            onPoiChange('Overview'); 
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group cursor-pointer"
        >
          <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-3 relative bg-slate-100">
            <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500" />
            <div className="absolute top-2 right-2 bg-white/95 px-1.5 py-0.5 rounded-lg flex items-center gap-0.5 shadow-sm">
              <Star size={10} className="text-amber-500 fill-amber-500" />
              <span className="text-[10px] font-black">{p.rating}</span>
            </div>
          </div>
          <h4 className="font-bold text-slate-800 text-sm truncate group-hover:text-amber-600 transition-colors">{p.name}</h4>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{p.category}</p>
        </div>
      ))}
    </div>
  );
};

export default NearbyTab;
