
import React from 'react';
import { ChevronDown } from 'lucide-react';

const FilterGroup = ({ title, options, showMore = false }: { title: string, options: string[], showMore?: boolean }) => (
  <div className="py-6 border-b border-slate-100 last:border-none">
    <div className="flex items-center justify-between mb-4 group cursor-pointer">
      <h4 className="font-black text-slate-900 text-xs uppercase tracking-widest">{title}</h4>
      <ChevronDown size={14} className="text-slate-400 group-hover:text-amber-500 transition-colors" />
    </div>
    <div className="space-y-3">
      {options.map((opt, i) => (
        <label key={i} className="flex items-center gap-3 cursor-pointer group">
          <div className="relative flex items-center">
            <input 
              type="checkbox" 
              className="peer appearance-none w-5 h-5 border-2 border-slate-200 rounded-lg checked:bg-amber-500 checked:border-amber-500 transition-all cursor-pointer" 
            />
            <div className="absolute inset-0 flex items-center justify-center text-white opacity-0 peer-checked:opacity-100 pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          <span className="text-sm font-bold text-slate-600 group-hover:text-amber-600 transition-colors">{opt}</span>
        </label>
      ))}
    </div>
    {showMore && (
      <button className="mt-5 text-[10px] font-black text-amber-600 uppercase tracking-widest flex items-center gap-1 hover:text-amber-700 transition-colors border-b-2 border-amber-600/20 pb-0.5">
        Show More
      </button>
    )}
  </div>
);

const FilterSidebar = () => {
  return (
    <aside className="w-full">
      <FilterGroup title="Category" options={['Restaurant', 'Coffee & Tea', 'Dessert', 'Bakery']} showMore />
      <FilterGroup title="Meal Type" options={['Breakfast', 'Brunch', 'Lunch', 'Dinner']} />
      <FilterGroup title="Cuisine" options={['Asian', 'Indonesian', 'Japanese', 'Chinese']} showMore />
      <FilterGroup title="Dishes" options={['Chicken', 'Beef', 'Soup', 'Rice Dishes']} />
    </aside>
  );
};

export default FilterSidebar;
