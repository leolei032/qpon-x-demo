
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TranslationStrings } from '../types';

interface CategoryGridProps {
  t: TranslationStrings;
}

const CategoryGrid: React.FC<CategoryGridProps> = ({ t }) => {
  const navigate = useNavigate();
  
  const categories = [
    {
      id: 'restaurant',
      title: t.categories.restaurant,
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop',
      description: 'Culinary'
    },
    {
      id: 'coffee',
      title: t.categories.coffee,
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600&auto=format&fit=crop',
      description: 'Cafes'
    },
    {
      id: 'beauty',
      title: t.categories.entertainment,
      image: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=600&auto=format&fit=crop',
      description: 'Wellness'
    },
    {
      id: 'leisure',
      title: t.categories.leisure,
      image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=600&auto=format&fit=crop', // A classy bar/nightlife image
      description: 'Bar & Fun'
    }
  ];

  return (
    <div className="w-full flex justify-center mt-2">
      {/* 通过限制 max-w-4xl 来让金刚位尺寸缩小约 1/3 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 w-full max-w-4xl">
        {categories.map((cat) => (
          <div 
            key={cat.id}
            onClick={() => navigate('/list')}
            className="group relative aspect-square rounded-[1rem] md:rounded-[1.5rem] overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 active:scale-95 border border-slate-100/50"
          >
            {/* Background Image */}
            <img 
              src={cat.image} 
              alt={cat.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
            
            {/* Content Overlay */}
            <div className="absolute inset-0 p-3 md:p-5 flex flex-col justify-end">
              <h3 className="text-white font-black text-xs md:text-lg tracking-tight leading-tight">
                {cat.title}
              </h3>
              <p className="text-white/60 text-[8px] md:text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300 mt-0.5">
                {cat.description}
              </p>
            </div>

            {/* Decorative Border on Hover */}
            <div className="absolute inset-0 border-2 md:border-4 border-amber-500/0 group-hover:border-amber-500/20 rounded-[1rem] md:rounded-[1.5rem] transition-all duration-500 pointer-events-none" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryGrid;
