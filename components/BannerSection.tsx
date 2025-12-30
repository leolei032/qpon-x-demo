
import React from 'react';
import { TranslationStrings } from '../types';

interface BannerSectionProps {
  t: TranslationStrings;
}

const BannerSection: React.FC<BannerSectionProps> = ({ t }) => {
  // Using the requested mock data format
  const MOCK_BANNERS = [
    {
      id: 'a1',
      title: 'Digital Travel Guide 2024',
      excerpt: 'Complete Indonesia Survival Guide for first-time visitors.',
      imageUrl: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200&auto=format&fit=crop',
      tags: ['Guide', 'Travel'],
      content: 'dddd'
    },
    {
      id: 'a2',
      title: 'Top 20 Jakarta Spots to Impress Your In-Laws',
      excerpt: 'Make the perfect impression with these elegant, quiet, and highly-rated culinary gems.',
      imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=1200',
      tags: ['Family', 'Fine Dining'],
      content: 'dddd'
    },
    {
      id: 'a3',
      title: 'Official Visa Files & Regulations',
      excerpt: 'Stay updated with the latest immigration laws and official application forms.',
      imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop',
      tags: ['Legal', 'Visa'],
      content: 'dddd'
    },
    {
      id: 'a4',
      title: 'Bali Nomad Community Meetups',
      excerpt: 'Join the most vibrant community of digital nomads in Canggu and Ubud.',
      imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1200',
      tags: ['Community', 'Bali'],
      content: 'dddd'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="px-1">
        <h2 className="text-2xl md:text-3xl font-bold text-[#1E293B]">{t.banners.title}</h2>
      </div>

      {/* Horizontal Scrollable Container */}
      <div className="relative group">
        <div className="flex overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide snap-x snap-mandatory gap-4 md:gap-6 no-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {MOCK_BANNERS.map((banner) => (
            <div 
              key={banner.id}
              className="flex-shrink-0 w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] snap-start"
            >
              <div 
                className="group relative h-64 md:h-80 w-full rounded-2xl overflow-hidden cursor-pointer shadow-lg active:scale-[0.98] transition-all"
              >
                <img 
                  src={banner.imageUrl} 
                  alt={banner.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <span className="inline-block px-3 py-1 bg-amber-500 text-white text-[10px] md:text-xs font-bold rounded-full mb-3 shadow-md uppercase tracking-wider">
                    {banner.tags[0] || "EDITOR'S PICK"}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-white leading-tight mb-1 drop-shadow-md">
                    {banner.title}
                  </h3>
                  <p className="text-slate-200 text-xs md:text-sm line-clamp-1 opacity-90">{banner.excerpt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default BannerSection;
