
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Utensils, Coffee, Ticket, Sparkles } from 'lucide-react';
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
      icon: <Utensils className="w-5 h-5 sm:w-6 sm:h-6" />,
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600'
    },
    {
      id: 'coffee',
      title: t.categories.coffee,
      icon: <Coffee className="w-5 h-5 sm:w-6 sm:h-6" />,
      bgColor: 'bg-amber-50',
      iconColor: 'text-amber-600'
    },
    {
      id: 'entertainment',
      title: t.categories.entertainment,
      icon: <Ticket className="w-5 h-5 sm:w-6 sm:h-6" />,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      id: 'leisure',
      title: t.categories.leisure,
      icon: <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />,
      bgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-600'
    }
  ];

  return (
    <div className="grid grid-cols-4 gap-2 md:gap-4 max-w-4xl mx-auto">
      {categories.map((cat) => (
        <div 
          key={cat.id}
          onClick={() => navigate('/list')}
          className="group flex flex-col items-center justify-center p-2 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-amber-200 transition-all duration-300 cursor-pointer text-center"
        >
          {/* Icon Container */}
          <div className={`${cat.bgColor} ${cat.iconColor} p-2 sm:p-3 rounded-lg sm:rounded-xl mb-1.5 sm:mb-3 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3`}>
            {cat.icon}
          </div>
          
          {/* Text */}
          <h3 className="text-[#1E293B] font-bold text-[9px] sm:text-sm tracking-tight leading-tight">
            {cat.title}
          </h3>
          
          {/* Subtle indicator */}
          <div className="mt-1.5 w-0 h-0.5 bg-amber-500 rounded-full transition-all duration-300 group-hover:w-4" />
        </div>
      ))}
    </div>
  );
};

export default CategoryGrid;
