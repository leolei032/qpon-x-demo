
import React from 'react';
import { Link } from 'react-router-dom';
import { TranslationStrings } from '../types';
import { MOCK_ARTICLES } from '../data/articles';

interface ArticleSectionProps {
  t: TranslationStrings;
}

const ArticleSection: React.FC<ArticleSectionProps> = ({ t }) => {
  const featuredArticles = MOCK_ARTICLES.filter(a => a.id.startsWith('f'));

  return (
    <div className="space-y-8">
      <div className="px-1">
        <h2 className="text-[2rem] md:text-5xl font-black tracking-tight leading-none text-[#0F172A]">
          Discover <span className="text-[#D97706]">Taste</span>
        </h2>
        <p className="text-[#64748B] mt-2 text-base md:text-2xl font-normal max-w-2xl leading-relaxed">
          Explore the best culinary experiences Jakarta has to offer.
        </p>
      </div>
      
      {/* Horizontal Scrollable Container */}
      <div className="relative group">
        <div 
          className="flex overflow-x-auto pb-8 -mx-4 px-4 scrollbar-hide snap-x snap-mandatory gap-4 md:gap-6 no-scrollbar" 
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {featuredArticles.map(article => (
            <Link 
              key={article.id} 
              to={`/article/${article.id}`}
              className="flex-shrink-0 w-[42%] md:w-[38%] lg:w-[calc(40%-16px)] snap-start block no-underline"
            >
              <article className="relative aspect-[3/4] md:aspect-[1.5/1] lg:aspect-[1.8/1] w-full rounded-2xl md:rounded-[2.5rem] overflow-hidden group/card cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500">
                {/* Background Image */}
                <img 
                  src={article.imageUrl} 
                  alt={article.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-110"
                />
                
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-90 transition-opacity duration-300" />
                
                {/* Content Overlay */}
                <div className="absolute inset-0 p-4 md:p-8 lg:p-10 flex flex-col justify-end">
                  <div className="mb-2 md:mb-4">
                    <span className="bg-[#D97706] text-white text-[8px] md:text-xs font-black px-2 py-1 md:px-4 md:py-2 rounded-full tracking-wider shadow-lg uppercase">
                      {article.tags[0]}
                    </span>
                  </div>
                  
                  <h3 className="text-white text-sm md:text-2xl lg:text-3xl font-bold mb-1 md:mb-3 leading-tight line-clamp-2">
                    {article.title}
                  </h3>
                  
                  <p className="text-white/70 text-[10px] md:text-base font-medium line-clamp-1 opacity-0 md:opacity-100 transition-opacity">
                    {article.excerpt}
                  </p>
                </div>
              </article>
            </Link>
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

export default ArticleSection;
