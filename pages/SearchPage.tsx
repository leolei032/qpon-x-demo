
/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowLeft, X, History, TrendingUp, SlidersHorizontal } from 'lucide-react';
import { TranslationStrings } from '../types';
import PoiListCard from '../components/poi/PoiListCard';
import { EXTENDED_MOCK_POIS } from '../data/listMock';

interface SearchPageProps {
  t: TranslationStrings;
}

const SearchPage: React.FC<SearchPageProps> = ({ t }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [results, setResults] = useState(EXTENDED_MOCK_POIS);

  // Filter mock results based on query (Demo only)
  useEffect(() => {
    if (query.trim() === '') {
      setResults(EXTENDED_MOCK_POIS);
    } else {
      const filtered = EXTENDED_MOCK_POIS.filter(poi => 
        poi.name.toLowerCase().includes(query.toLowerCase()) || 
        poi.cuisine?.toLowerCase().includes(query.toLowerCase()) ||
        poi.location.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }
  }, [query]);

  const recentSearches = ['Plataran', 'Sushi Masa', 'Senopati Cafe', 'Indonesian Fine Dining'];
  const trendingSearches = ['Rooftop Bars', 'Henshin', 'Menteng Coffee', 'Family Steakhouses'];

  return (
    <div className="min-h-screen bg-white -mx-4 md:-mx-8 -mt-20 pt-16 animate-in fade-in duration-500">
      {/* Search Bar - This is the primary search interface for this page */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 md:px-8 py-6 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="p-3 hover:bg-slate-100 rounded-full transition-colors text-slate-500"
            aria-label="Go Back"
          >
            <ArrowLeft size={24} />
          </button>
          
          <div className="flex-grow relative group">
            <Search className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${isFocused ? 'text-amber-500' : 'text-slate-400'}`} size={20} />
            <input 
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={t.search}
              className="w-full bg-slate-50 border-2 border-slate-100 focus:border-amber-400/50 focus:bg-white rounded-[1.5rem] pl-12 pr-12 py-4 outline-none transition-all font-bold text-slate-900 shadow-inner"
            />
            {query && (
              <button 
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 hover:bg-slate-200 rounded-full transition-colors text-slate-400"
              >
                <X size={16} />
              </button>
            )}
          </div>
          
          <button className="hidden sm:flex items-center gap-2 px-6 py-4 bg-slate-900 hover:bg-slate-800 rounded-[1.5rem] transition-all font-black text-xs uppercase tracking-widest text-white shadow-xl shadow-slate-900/10 active:scale-95">
            <SlidersHorizontal size={16} />
            Filter
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 py-10">
        {query === '' ? (
          <div className="space-y-12">
            {/* Recent Searches */}
            <section>
              <div className="flex items-center gap-3 mb-6 text-slate-400">
                <History size={18} />
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em]">Recent Explorations</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {recentSearches.map((s, i) => (
                  <button 
                    key={i} 
                    onClick={() => setQuery(s)}
                    className="px-6 py-3 bg-white hover:bg-amber-50 hover:text-amber-700 border border-slate-200 rounded-2xl text-sm font-black text-slate-700 transition-all hover:border-amber-200 shadow-sm"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </section>

            {/* Trending Searches */}
            <section>
              <div className="flex items-center gap-3 mb-6 text-slate-400">
                <TrendingUp size={18} />
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em]">Trending Jakarta</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {trendingSearches.map((s, i) => (
                  <button 
                    key={i} 
                    onClick={() => setQuery(s)}
                    className="flex items-center justify-between p-5 bg-slate-50/50 border border-slate-100 rounded-[1.5rem] hover:border-amber-200 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
                  >
                    <span className="font-black text-slate-800">{s}</span>
                    <TrendingUp size={16} className="text-slate-300 group-hover:text-amber-500 transition-colors" />
                  </button>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-10">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                Found {results.length} results for <span className="text-slate-900">"{query}"</span>
              </h2>
            </div>
            
            {results.length > 0 ? (
              <div className="space-y-8">
                {results.map((poi) => (
                  <PoiListCard key={poi.id} poi={poi} />
                ))}
              </div>
            ) : (
              <div className="py-24 text-center bg-slate-50/50 rounded-[3rem] border-4 border-dashed border-slate-100">
                <div className="w-20 h-20 bg-white shadow-xl shadow-slate-200/50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search size={36} className="text-slate-200" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-3">No matches found</h3>
                <p className="text-slate-400 max-w-xs mx-auto text-sm font-medium leading-relaxed">
                  We couldn't find any places matching your criteria. Try adjusting your search or filters.
                </p>
                <button 
                  onClick={() => setQuery('')}
                  className="mt-8 px-10 py-4 bg-amber-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-amber-600/30 active:scale-95 transition-all hover:bg-amber-700"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
