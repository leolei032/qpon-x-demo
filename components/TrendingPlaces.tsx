
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';
import { TranslationStrings } from '../types';
import { MOCK_POIS } from '../data/pois';

interface TrendingPlacesProps {
  t: TranslationStrings;
  searchQuery?: string;
}

const TrendingPlaces: React.FC<TrendingPlacesProps> = ({ t, searchQuery = '' }) => {
  const navigate = useNavigate();
  const filteredPOIs = MOCK_POIS.filter(poi => 
    poi.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    poi.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-4">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6 md:mb-8 px-1">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-xl md:text-3xl text-slate-800 flex items-center gap-2 tracking-tight">
            <Star className="text-amber-500 fill-amber-500 md:w-6 md:h-6" size={20} />
            {t.trending.title}
          </h3>
        </div>

        <button className="text-amber-600 text-xs md:text-sm font-bold flex items-center hover:underline group">
          {t.trending.viewAll} 
          <ArrowRight size={14} className="ml-1 transition-transform group-hover:translate-x-1 md:w-4 md:h-4" />
        </button>
      </div>
      
      {/* Grid Layout */}
      {filteredPOIs.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-8">
          {filteredPOIs.map((poi) => (
            <div 
              key={poi.id}
              onClick={() => navigate(`/poi/${poi.id}`)}
              className="relative group cursor-pointer flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] rounded-xl md:rounded-2xl overflow-hidden shadow-sm group-hover:shadow-lg transition-all duration-300 bg-slate-200 mb-2 md:mb-4">
                <img 
                  src={poi.imageUrl} 
                  alt={poi.name}
                  className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" 
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Rating Badge */}
                <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-white/95 backdrop-blur-md px-1.5 py-0.5 md:px-2.5 md:py-1.5 rounded-lg md:rounded-xl flex items-center gap-1 shadow-lg border border-white/20 z-10">
                  <Star size={10} className="text-amber-500 fill-amber-500 md:w-3.5 md:h-3.5" />
                  <span className="text-[10px] md:text-xs font-black text-slate-800">{poi.rating}</span>
                </div>
              </div>
              
              {/* Text Info */}
              <div className="px-1 flex-grow">
                <h4 className="font-bold text-slate-900 text-sm md:text-xl truncate group-hover:text-amber-600 transition-colors mb-0.5 md:mb-1">
                  {poi.name}
                </h4>
                <p className="text-[10px] md:text-sm text-slate-500 truncate font-medium uppercase tracking-wider">
                  {poi.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="px-6 py-12 text-center text-slate-400 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
          <p className="text-lg font-medium">{t.trending.noResults} "{searchQuery}"</p>
        </div>
      )}
    </div>
  );
};

export default TrendingPlaces;
