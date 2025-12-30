
import React from 'react';
import { POI } from '../../../types';
import { Info, Clock, User, Volume2, Play } from 'lucide-react';

interface OverviewTabProps {
  poi: POI;
}

const OverviewTab: React.FC<OverviewTabProps> = ({ poi }) => {
  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      <section>
        <h2 className="text-xl font-bold flex items-center gap-2 mb-6 text-slate-900">
          <Info size={20} />
          About this Place
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-10 gap-8">
          <div className="md:col-span-6">
            <p className="text-slate-600 leading-relaxed text-sm">
              {poi.description}
            </p>
          </div>
          <div className="md:col-span-4 grid grid-cols-2 gap-y-6">
            <StatItem icon={<Clock size={16} />} label="Avg Stay" value={poi.stats?.avgStay || "2 hours"} />
            <StatItem icon={<User size={16} />} label="Popular for" value={poi.stats?.popularFor || "3-4 people"} />
            <StatItem icon={<Volume2 size={16} />} label="Noise level" value={poi.stats?.noiseLevel || "Typically quiet"} />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-6 text-slate-900">Highlight Dishes</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {(poi.highlightDishes || []).map(dish => (
            <div key={dish.id} className="shrink-0 w-32 md:w-48 group cursor-pointer">
              <div className="aspect-square rounded-2xl overflow-hidden mb-2 bg-slate-100">
                <img src={dish.image} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt={dish.name} />
              </div>
              <h4 className="font-bold text-slate-800 text-sm truncate">{dish.name}</h4>
              <p className="text-amber-600 font-bold text-xs">{dish.price}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-6 text-slate-900">Featured Videos</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {(poi.videos || []).map(video => (
            <div key={video.id} className="shrink-0 w-64 md:w-80 relative group cursor-pointer">
              <div className="aspect-video rounded-3xl overflow-hidden bg-slate-900 mb-3">
                <img src={video.thumbnail} className="w-full h-full object-cover opacity-80 transition-transform group-hover:scale-105" alt={video.title} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                    <Play size={24} className="text-white fill-white ml-1" />
                  </div>
                </div>
              </div>
              <h4 className="font-bold text-slate-800 text-sm px-1">{video.title}</h4>
              <p className="text-[10px] text-slate-400 font-bold ml-1 uppercase">{video.duration}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const StatItem = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
  <div className="flex gap-3 items-center">
    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">{icon}</div>
    <div>
      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest leading-none mb-1">{label}</p>
      <p className="text-xs text-slate-800 font-black">{value}</p>
    </div>
  </div>
);

export default OverviewTab;
