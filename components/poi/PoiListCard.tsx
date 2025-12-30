
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Star, Utensils, Clock, MapPin } from 'lucide-react';
import { ExtendedPOI } from '../../data/listMock';

interface PoiListCardProps {
  poi: ExtendedPOI;
}

const PoiListCard: React.FC<PoiListCardProps> = ({ poi }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all flex flex-col md:flex-row h-auto md:h-72 group border-l-4 border-l-transparent hover:border-l-amber-500">
      {/* Left: Image Carousel */}
      <div className="w-full md:w-80 relative shrink-0 overflow-hidden bg-slate-100">
        <img 
          src={poi.imageUrl} 
          alt={poi.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
        />
        <button className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur rounded-full shadow-lg text-slate-700 hover:text-red-500 hover:scale-110 transition-all">
          <Heart size={20} />
        </button>
        
        {/* Carousel indicators simulation */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-white shadow-sm ring-2 ring-amber-500/20" />
          <div className="w-2 h-2 rounded-full bg-white/40" />
          <div className="w-2 h-2 rounded-full bg-white/40" />
        </div>
      </div>

      {/* Right: Content */}
      <div className="flex-grow p-6 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex justify-between items-start">
            <h3 
              onClick={() => navigate(`/poi/${poi.id}`)}
              className="text-xl md:text-2xl font-black text-slate-900 cursor-pointer hover:text-amber-600 transition-colors"
            >
              {poi.ranking}. {poi.name}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex gap-0.5 items-center">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={16}
                  className={`${i < Math.floor(poi.rating) ? 'text-amber-500 fill-amber-500' : 'text-slate-200 fill-slate-200'}`} 
                />
              ))}
            </div>
            <span className="text-xs text-slate-400 font-black uppercase tracking-widest">
              {poi.reviewCount} REVIEWS
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
            <span className="flex items-center gap-1.5 text-slate-600 font-bold">
              <Utensils size={14} className="text-amber-500" />
              {poi.cuisine}
            </span>
            <span className="text-slate-200">•</span>
            <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-500 font-black text-[10px] uppercase">
              {poi.priceLevel}
            </span>
            <span className="text-slate-200">•</span>
            <span className="flex items-center gap-1.5 text-emerald-600 font-black text-xs uppercase tracking-tight">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {poi.status === 'Open' ? 'Open Now' : 'Closed'}
            </span>
          </div>

          {poi.reviewSnippets && (
            <div className="pt-2 space-y-2 border-l-2 border-slate-50 pl-4">
              {poi.reviewSnippets.map((snippet, i) => (
                <p key={i} className="text-sm text-slate-500 leading-relaxed italic before:content-['“'] after:content-['”'] line-clamp-1 font-medium">
                  {snippet}
                </p>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-slate-50 pt-4">
          <div className="flex items-center gap-1.5 text-slate-400 text-xs font-bold">
            <MapPin size={14} />
            {poi.location}
          </div>
          <button 
            onClick={() => navigate(`/poi/${poi.id}`)}
            className="bg-amber-600 text-white px-10 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-amber-700 transition-all shadow-lg shadow-amber-600/20 active:scale-95"
          >
            Reserve Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default PoiListCard;
