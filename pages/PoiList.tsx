
/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React, { useState, useEffect } from 'react';
import FilterSidebar from '../components/poi/FilterSidebar';
import PoiListCard from '../components/poi/PoiListCard';
import { EXTENDED_MOCK_POIS } from '../data/listMock';
import { ChevronDown, Info, SlidersHorizontal, X, Check } from 'lucide-react';

const PoiList = () => {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Prevent body scroll when filter drawer is open
  useEffect(() => {
    if (isMobileFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileFilterOpen]);

  return (
    <div className="animate-in fade-in duration-700 max-w-7xl mx-auto py-6">
      {/* Breadcrumbs */}
      <nav className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
        <span className="hover:text-amber-500 cursor-pointer">ASIA</span>
        <span className="text-slate-200">/</span>
        <span className="hover:text-amber-500 cursor-pointer">INDONESIA</span>
        <span className="text-slate-200">/</span>
        <span className="hover:text-amber-500 cursor-pointer">JAKARTA</span>
        <span className="text-slate-200">/</span>
        <span className="text-slate-900">FOOD & DINING</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left Sidebar (Desktop only) */}
        <div className="hidden lg:block w-72 shrink-0">
          <div className="sticky top-24 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-2">
              <h2 className="font-black text-sm text-slate-900 uppercase tracking-widest">Filters</h2>
              <SlidersHorizontal size={16} className="text-slate-300" />
            </div>
            <FilterSidebar />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-grow">
          {/* List Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-6 bg-slate-900 text-white p-6 md:p-8 rounded-[2.5rem] shadow-xl shadow-slate-900/20 overflow-hidden relative">
            <div className="relative z-10">
              <h1 className="text-2xl md:text-3xl font-black tracking-tight mb-1">
                Top Picks in Jakarta
              </h1>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
                Showing {EXTENDED_MOCK_POIS.length.toLocaleString()} curated results
              </p>
            </div>
            <div className="flex items-center gap-4 md:gap-6 text-sm relative z-10">
              {/* Mobile Filter Trigger */}
              <button 
                onClick={() => setIsMobileFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl transition-all font-black text-xs uppercase tracking-widest"
              >
                <SlidersHorizontal size={14} />
                Filter
              </button>

              <div className="flex items-center gap-2">
                <span className="text-slate-400 font-bold text-xs uppercase tracking-widest hidden xs:inline">Sort:</span>
                <button className="flex items-center gap-2 font-black text-amber-500 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl transition-all">
                  Recommended <ChevronDown size={14} />
                </button>
              </div>
              <Info size={18} className="text-slate-500 cursor-help hover:text-white transition-colors" />
            </div>
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full -mr-20 -mt-20 blur-3xl" />
          </div>

          {/* Results List */}
          <div className="space-y-8">
            {EXTENDED_MOCK_POIS.map((poi) => (
              <PoiListCard key={poi.id} poi={poi} />
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-16 flex justify-center py-10 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <button className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm bg-amber-600 text-white shadow-lg shadow-amber-600/30">1</button>
              <button className="w-10 h-10 md:w-12 md:h-12 rounded-2xl border border-slate-100 flex items-center justify-center font-black text-sm text-slate-500 hover:bg-white hover:shadow-md transition-all">2</button>
              <button className="w-10 h-10 md:w-12 md:h-12 rounded-2xl border border-slate-100 flex items-center justify-center font-black text-sm text-slate-500 hover:bg-white hover:shadow-md transition-all">3</button>
              <span className="px-2 md:px-4 text-slate-300 font-black">...</span>
              <button className="w-10 h-10 md:w-12 md:h-12 rounded-2xl border border-slate-100 flex items-center justify-center font-black text-sm text-slate-500 hover:bg-white hover:shadow-md transition-all">50</button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-white lg:hidden animate-in slide-in-from-bottom-full duration-300">
          <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-900 text-white">
            <div className="flex items-center gap-3">
              <SlidersHorizontal size={20} className="text-amber-500" />
              <h2 className="font-black text-sm uppercase tracking-widest">Filter Results</h2>
            </div>
            <button 
              onClick={() => setIsMobileFilterOpen(false)}
              className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="flex-grow overflow-y-auto p-6 scrollbar-hide">
            <FilterSidebar />
          </div>

          <div className="p-4 border-t border-slate-100 bg-slate-50 flex gap-3">
            <button 
              onClick={() => setIsMobileFilterOpen(false)}
              className="flex-1 py-4 border-2 border-slate-200 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-500 hover:bg-slate-100 transition-all active:scale-95"
            >
              Cancel
            </button>
            <button 
              onClick={() => setIsMobileFilterOpen(false)}
              className="flex-2 flex-[2] py-4 bg-amber-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-amber-600/20 hover:bg-amber-700 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <Check size={16} />
              Confirm Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PoiList;
