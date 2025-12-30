
import React from 'react';
import { POI } from '../../../types';
import { Star, Heart } from 'lucide-react';

interface ReviewsTabProps {
  poi: POI;
}

const ReviewsTab: React.FC<ReviewsTabProps> = ({ poi }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex items-center justify-between p-6 bg-amber-50 rounded-2xl border border-amber-100 mb-8">
         <div>
           <h3 className="text-3xl font-black text-amber-900">{poi.rating} <span className="text-sm font-bold text-amber-700/60 ml-1">/ 5.0</span></h3>
           <p className="text-xs font-bold text-amber-700 uppercase tracking-widest mt-1">Based on {poi.reviewCount} reviews</p>
         </div>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {(poi.reviews || []).map(review => (
          <div key={review.id} className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <img src={review.avatar} className="w-10 h-10 rounded-full border border-slate-100" alt={review.user} />
                <div>
                  <div className="flex items-center gap-1">
                    <h4 className="font-bold text-slate-900 text-sm">{review.user}</h4>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">{review.date}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-lg">
                <Star size={12} className="text-amber-500 fill-amber-500" />
                <span className="font-black text-xs text-slate-700">{review.rating}</span>
              </div>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              {review.content}
            </p>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1.5 text-slate-400 hover:text-red-500 transition-colors text-xs font-bold">
                <Heart size={14} />
                Helpful ({review.likes})
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewsTab;
