
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, MapPin, Globe, ChevronDown, Cat } from 'lucide-react';
import { Language, TranslationStrings } from '../types';

interface NavbarProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  region: string;
  onRegionChange: (region: string) => void;
  t: TranslationStrings;
  setSearchQuery: (query: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ lang, onLangChange, region, onRegionChange, t, setSearchQuery }) => {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isRegionOpen, setIsRegionOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isSearchPage = location.pathname === '/search';

  const regions = ['Jakarta', 'Bali', 'Surabaya', 'Bandung'];
  const languages: { code: Language; label: string }[] = [
    { code: 'id', label: 'Indonesian' },
    { code: 'en', label: 'English' },
    { code: 'zh', label: '中文' }
  ];

  const handleLogoClick = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchClick = () => {
    navigate('/search');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 h-16">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between gap-2 md:gap-4">
        
        {/* Logo - Present on all pages */}
        <Link 
          to="/"
          onClick={handleLogoClick}
          className="flex items-center gap-2 md:gap-3 shrink-0 group no-underline"
          title="Home"
        >
          <div className="bg-amber-100 p-1.5 md:p-2 rounded-full border border-amber-200 cat-glow transition-all group-hover:scale-105 group-hover:bg-amber-200 shadow-sm">
            <Cat size={20} className="text-amber-600 fill-amber-600 md:w-6 md:h-6" />
          </div>
          <span className="brand-font text-xl md:text-2xl text-[#1E293B] tracking-tight flex items-center">
            QPON <span className="ml-1 text-[#1E293B]">X</span>
          </span>
        </Link>

        {/* Desktop Search Box - Only visible on Home page */}
        {isHome && (
          <div 
            className="hidden md:block flex-grow max-w-xl relative mx-2 cursor-pointer"
            onClick={handleSearchClick}
          >
            <div className="relative group">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-hover:text-amber-500 transition-colors" />
              <div className="w-full pl-11 pr-4 py-2 bg-slate-100 border border-transparent rounded-full text-slate-400 text-sm flex items-center h-10 group-hover:bg-slate-200 transition-all">
                {t.search}
              </div>
            </div>
          </div>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-0.5 md:gap-3 shrink-0">
          
          {/* Mobile Search Trigger - Only visible on Home page */}
          {isHome && (
            <button 
              onClick={handleSearchClick}
              className="md:hidden p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600"
              aria-label="Search"
            >
              <Search className="w-5 h-5 text-slate-400" />
            </button>
          )}

          {/* Region & Language Switchers - Hide on search page to keep it clean, but show on others for accessibility */}
          {!isSearchPage && (
            <>
              {/* Region Switcher */}
              <div className="relative">
                <button 
                  onClick={() => {setIsRegionOpen(!isRegionOpen); setIsLangOpen(false);}}
                  className="flex items-center gap-1 px-2.5 py-2 hover:bg-slate-100 rounded-full transition-colors text-sm font-semibold text-slate-600"
                >
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span className="hidden sm:inline">{region}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-300" />
                </button>
                {isRegionOpen && (
                  <div className="absolute right-0 mt-2 w-44 bg-white border border-slate-100 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-[60]">
                    {regions.map(r => (
                      <button 
                        key={r}
                        onClick={() => {onRegionChange(r); setIsRegionOpen(false);}}
                        className={`w-full text-left px-4 py-3 text-sm hover:bg-slate-50 transition-colors ${region === r ? 'text-amber-600 font-bold bg-amber-50' : 'text-slate-600'}`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Language Switcher */}
              <div className="relative">
                <button 
                  onClick={() => {setIsLangOpen(!isLangOpen); setIsRegionOpen(false);}}
                  className="flex items-center gap-1 px-2.5 py-2 hover:bg-slate-100 rounded-full transition-colors text-sm font-semibold text-slate-600"
                >
                  <Globe className="w-4 h-4 text-slate-400" />
                  <span className="hidden sm:inline uppercase">{lang}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-300" />
                </button>
                {isLangOpen && (
                  <div className="absolute right-0 mt-2 w-44 bg-white border border-slate-100 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-[60]">
                    {languages.map(l => (
                      <button 
                        key={l.code}
                        onClick={() => {onLangChange(l.code); setIsLangOpen(false);}}
                        className={`w-full text-left px-4 py-3 text-sm hover:bg-slate-50 transition-colors ${lang === l.code ? 'text-amber-600 font-bold bg-amber-50' : 'text-slate-600'}`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
