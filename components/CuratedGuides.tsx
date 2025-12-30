
import React from 'react';
import { Link } from 'react-router-dom';
import { TranslationStrings } from '../types';
import { MOCK_ARTICLES } from '../data/articles';

interface CuratedGuidesProps {
  t: TranslationStrings;
}

const CuratedGuides: React.FC<CuratedGuidesProps> = ({ t }) => {
  const guides = MOCK_ARTICLES.filter(a => a.id.startsWith('a'));

  return (
    <div className="space-y-6">
      <div className="px-1">
        <h3 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
          {t.guides.title}
        </h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {guides.map((article) => (
          <Link 
            key={article.id} 
            to={`/article/${article.id}`}
            className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex gap-4 cursor-pointer hover:shadow-md transition-all active:scale-[0.99] no-underline block"
          >
            <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-slate-100">
              <img 
                src={article.imageUrl} 
                alt={article.title} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1501183638710-841dd1904538?q=80&w=800&auto=format&fit=crop';
                }}
              />
            </div>
            <div className="flex flex-col justify-between py-1">
              <div>
                <h4 className="font-bold text-slate-900 leading-snug line-clamp-2 mb-1 text-sm md:text-base">
                  {article.title}
                </h4>
                <p className="text-xs text-slate-500 line-clamp-2">
                  {article.excerpt}
                </p>
              </div>
              <div className="flex gap-2 mt-2">
                {article.tags.slice(0, 2).map(tag => (
                  <span key={tag} className="text-[10px] uppercase font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-full border border-slate-100">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CuratedGuides;
