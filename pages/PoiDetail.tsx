
/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TranslationStrings } from '../types';
import { MOCK_POIS } from '../data/pois';
import { ChevronRight } from 'lucide-react';

// Modular components
import PoiHeader from '../components/poi/PoiHeader';
import PoiGallery from '../components/poi/PoiGallery';
import OverviewTab from '../components/poi/tabs/OverviewTab';
import MenuTab from '../components/poi/tabs/MenuTab';
import PostsTab from '../components/poi/tabs/PostsTab';
import ReviewsTab from '../components/poi/tabs/ReviewsTab';
import NearbyTab from '../components/poi/tabs/NearbyTab';

interface PoiDetailProps {
  t: TranslationStrings;
}

const PoiDetail: React.FC<PoiDetailProps> = ({ t }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const poi = MOCK_POIS.find(p => p.id === id);
  const [activeTab, setActiveTab] = useState('Overview');

  if (!poi) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-slate-500">
      <h2 className="text-2xl font-bold mb-4">Place Not Found</h2>
      <button onClick={() => navigate('/')} className="px-6 py-2 bg-amber-500 text-white rounded-full">Back home</button>
    </div>
  );

  const tabs = ['Overview', 'Menu', 'Post', 'Reviews', 'Nearby'];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Overview':
        return <OverviewTab poi={poi} />;
      case 'Menu':
        return <MenuTab poi={poi} />;
      case 'Post':
        return <PostsTab poi={poi} />;
      case 'Reviews':
        return <ReviewsTab poi={poi} />;
      case 'Nearby':
        return <NearbyTab currentPoi={poi} onPoiChange={setActiveTab} />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white min-h-screen -mx-4 md:-mx-8">
      {/* Breadcrumbs */}
      <div className="px-4 md:px-8 py-4 text-xs text-slate-400 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
        <span className="hover:text-amber-500 cursor-pointer" onClick={() => navigate('/')}>Home</span>
        <ChevronRight size={14} />
        <span className="hover:text-amber-500 cursor-pointer">Jakarta</span>
        <ChevronRight size={14} />
        <span className="hover:text-amber-500 cursor-pointer">{poi.location}</span>
        <ChevronRight size={14} />
        <span className="text-slate-800 font-black">{poi.name}</span>
      </div>

      {/* Hero Header Section */}
      <PoiHeader poi={poi} setActiveTab={setActiveTab} />

      {/* Gallery Grid */}
      <PoiGallery poi={poi} />

      {/* Tabs Navigation */}
      <div className="px-4 md:px-8 border-b border-slate-100 mb-8 sticky top-16 bg-white/95 backdrop-blur-md z-40">
        <div className="flex gap-8 overflow-x-auto scrollbar-hide">
          {tabs.map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-5 font-black text-sm whitespace-nowrap relative transition-colors ${activeTab === tab ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
            >
              {tab}
              {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-amber-500 rounded-full" />}
            </button>
          ))}
        </div>
      </div>

      {/* Main Tab Content */}
      <div className="px-4 md:px-8 pb-32 max-w-7xl mx-auto">
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default PoiDetail;
