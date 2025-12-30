
import React, { useState, useMemo } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Language } from './types';
import { translations } from './translations';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ArticleDetail from './pages/ArticleDetail';
import PoiDetail from './pages/PoiDetail';
import PoiList from './pages/PoiList';
import SearchPage from './pages/SearchPage';
import ScrollToTop from './components/ScrollToTop';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('id');
  const [region, setRegion] = useState('Jakarta');
  const [searchQuery, setSearchQuery] = useState('');

  const t = useMemo(() => translations[lang], [lang]);

  const handleLangChange = (newLang: Language) => {
    setLang(newLang);
  };

  const handleRegionChange = (newRegion: string) => {
    setRegion(newRegion);
  };

  return (
    <Router>
      {/* 确保在路由变化时滚动到顶部 */}
      <ScrollToTop />
      
      <div className="min-h-screen flex flex-col bg-slate-50/50">
        <Navbar 
          lang={lang} 
          onLangChange={handleLangChange} 
          region={region}
          onRegionChange={handleRegionChange}
          t={t}
          setSearchQuery={setSearchQuery}
        />
        
        <main className="flex-grow pt-20 pb-12 px-4 md:px-8 max-w-7xl mx-auto w-full">
          <Routes>
            <Route path="/" element={<Home t={t} searchQuery={searchQuery} />} />
            <Route path="/list" element={<PoiList />} />
            <Route path="/article/:id" element={<ArticleDetail t={t} />} />
            <Route path="/poi/:id" element={<PoiDetail t={t} />} />
            <Route path="/search" element={<SearchPage t={t} />} />
            {/* Fallback to Home for any undefined routes */}
            <Route path="*" element={<Home t={t} searchQuery={searchQuery} />} />
          </Routes>
        </main>

        <Footer lang={lang} t={t} />
      </div>
    </Router>
  );
};

export default App;
