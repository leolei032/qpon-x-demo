
import React from 'react';
import { POI } from '../../types';
import { Star, MapPin, Clock, Phone, Globe, Plus, Navigation, BookOpen, Bookmark, Utensils, MessageSquare } from 'lucide-react';

interface PoiHeaderProps {
  poi: POI;
  setActiveTab: (tab: string) => void;
}

const PoiHeader: React.FC<PoiHeaderProps> = ({ poi, setActiveTab }) => {
  return (
    <div className="px-4 md:px-8 pb-6">
      <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-2 leading-tight">{poi.name}</h1>
      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-6 font-bold">
        <span className="text-slate-900">{poi.category}</span>
        <span>•</span>
        <span>{poi.averagePrice || 'Rp 250K-500K'}</span>
        <span>•</span>
        <div className="flex items-center gap-1.5 text-slate-900">
          <Star size={16} className="text-amber-500 fill-amber-500" />
          <span>{poi.rating}</span>
          <span className="text-slate-400 font-medium">({poi.reviewCount})</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {(poi.tags || []).map(tag => (
          <span key={tag} className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-black text-slate-500 uppercase tracking-tight border border-slate-200">
            {tag}
          </span>
        ))}
      </div>

      <div className="space-y-3 mb-8 bg-slate-50/50 p-6 rounded-2xl border border-slate-100">
        <div className="flex items-start gap-3 text-sm">
          <MapPin size={18} className="text-slate-400 mt-0.5 shrink-0" />
          <span className="text-slate-800 font-bold">{poi.address}</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Clock size={18} className="text-emerald-500 shrink-0" />
          <span className="text-emerald-600 font-black">Open Now</span>
          <span className="text-slate-500 font-bold">{poi.hours || '07:00 - 22:00'}</span>
        </div>
        <div className="flex gap-4 pt-2">
          <a href={`tel:${poi.phone}`} className="flex items-center gap-2 text-xs font-black text-slate-700 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm hover:bg-slate-50 transition-colors">
            <Phone size={14} className="text-amber-500" /> {poi.phone}
          </a>
          <a href={poi.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-black text-slate-700 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm hover:bg-slate-50 transition-colors">
            <Globe size={14} className="text-amber-500" /> Website
          </a>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <ActionButton icon={<Navigation size={18} />} label="Directions" />
        <ActionButton icon={<BookOpen size={18} />} label="Book Table" />
        <ActionButton icon={<Bookmark size={18} />} label="Save" />
        <ActionButton icon={<Utensils size={18} />} label="Menu" onClick={() => setActiveTab('Menu')} />
        <ActionButton icon={<MessageSquare size={18} />} label="WhatsApp" />
      </div>
    </div>
  );
};

const ActionButton = ({ icon, label, highlight = false, onClick }: { icon: React.ReactNode, label: string, highlight?: boolean, onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className={`shrink-0 flex items-center gap-2 px-6 py-3 rounded-2xl border text-sm font-black transition-all active:scale-95 ${highlight ? 'bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-900/20' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}
  >
    {icon}
    {label}
  </button>
);

export default PoiHeader;
