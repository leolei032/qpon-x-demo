
/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TranslationStrings } from '../types';
import { MOCK_ARTICLES } from '../data/articles';
import { MOCK_ARTICLE_CONTENT } from '../data/articleContentMock';
import { 
  ArrowLeft, 
  Share2, 
  Bookmark, 
  MapPin, 
  Star, 
  ChevronRight, 
  Info,
  ExternalLink
} from 'lucide-react';

interface ArticleDetailProps {
  t: TranslationStrings;
}

const ArticleDetail: React.FC<ArticleDetailProps> = ({ t }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const article = MOCK_ARTICLES.find(a => a.id === id);
  
  // Use structured mock content
  const content = MOCK_ARTICLE_CONTENT;

  if (!article) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-slate-500">
        <h2 className="text-2xl font-bold mb-4">Article Not Found</h2>
        <button 
          onClick={() => navigate('/')}
          className="px-6 py-2 bg-amber-500 text-white rounded-full font-bold shadow-lg"
        >
          Go Back Home
        </button>
      </div>
    );
  }

  const onBack = () => navigate(-1);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: content.title,
          text: content.intro,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
      } catch (err) {
        console.error('Could not copy text: ', err);
      }
    }
  };

  return (
    <div className="bg-white min-h-screen animate-in fade-in duration-700 -mx-4 md:-mx-8 -mt-20">
      {/* Hero Image Section */}
      <div className="relative h-[40vh] md:h-[60vh] w-full">
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/20" />
        
        {/* Navigation Overlays */}
        <div className="absolute top-24 left-4 md:left-8 flex gap-4">
          <button 
            onClick={onBack}
            className="p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg text-slate-900 hover:bg-amber-500 hover:text-white transition-all"
          >
            <ArrowLeft size={20} />
          </button>
        </div>

        <div className="absolute top-24 right-4 md:right-8 flex gap-3">
          <button className="p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg text-slate-700 hover:text-amber-500 transition-all">
            <Bookmark size={20} />
          </button>
          <button 
            onClick={handleShare}
            className="p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg text-slate-700 hover:text-amber-500 transition-all"
          >
            <Share2 size={20} />
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Article Title & Intro */}
        <div className="pt-12 pb-16 border-b border-slate-100">
          <div className="flex items-center gap-2 mb-6">
            <span className="px-3 py-1 bg-amber-100 text-amber-700 text-[10px] font-black uppercase tracking-widest rounded-full">
              {article.tags[0]}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-8 tracking-tight">
            {content.title}
          </h1>
          
          <p className="text-slate-600 leading-relaxed text-lg md:text-xl font-medium italic border-l-4 border-amber-500 pl-6 py-2">
            {content.intro}
          </p>
        </div>

        {/* POI List (Numbered Content) */}
        <div className="py-16 space-y-24">
          {content.placesToVisit.map((poi, index) => (
            <div key={`${poi.id}-${index}`} className="group">
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
                
                {/* Content Side (Text part matching reference image) */}
                <div className="flex-grow order-2 lg:order-1">
                  
                  {/* Row 1: Ratings & Mentioned */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-3">
                    <div className="flex items-center gap-1">
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={16} 
                            className={`${i < Math.floor(poi.rating) ? 'text-amber-500 fill-amber-500' : 'text-slate-200 fill-slate-200'}`} 
                          />
                        ))}
                      </div>
                      <span className="text-sm font-black text-slate-900 ml-1">{poi.rating}</span>
                      <span className="text-xs text-slate-400 font-bold">({poi.reviewCount})</span>
                    </div>

                    <div className="flex items-center gap-1.5 border-l border-slate-200 pl-4">
                      <div className="w-4 h-4 rounded-full bg-slate-100 flex items-center justify-center">
                         <span className="text-[10px] font-bold text-blue-500">G</span>
                      </div>
                      <span className="text-sm font-black text-slate-900">{poi.googleRating}</span>
                      <span className="text-xs text-slate-400 font-bold">({poi.googleReviewCount})</span>
                    </div>

                    <div className="flex items-center gap-1 border-l border-slate-200 pl-4">
                      <span className="text-xs text-slate-400 font-bold">• Mentioned on</span>
                      <button className="text-xs font-black text-blue-600 hover:underline">{poi.listCount} lists</button>
                    </div>
                  </div>

                  {/* Row 2: Tag Badges */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {poi.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 text-[11px] font-bold rounded-md border border-slate-200/50">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Row 3: Name & Description */}
                  <h3 
                    onClick={() => navigate(`/poi/${poi.id}`)}
                    className="text-2xl md:text-3xl font-black text-slate-900 mb-3 group-hover:text-amber-600 transition-colors cursor-pointer hover:underline"
                  >
                    {poi.name}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-base mb-6">
                    {poi.description}
                  </p>

                  {/* Row 4: Featured Review (Blockquote Style) */}
                  <div className="mb-6 pl-4 border-l-2 border-slate-100 relative bg-slate-50/30 p-4 rounded-r-2xl">
                    <p className="text-slate-500 italic text-sm md:text-base leading-relaxed mb-3">
                      "{poi.featuredReview.quote}"
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} className="text-slate-400 fill-slate-400" />
                          ))}
                        </div>
                        <span className="text-xs font-black text-blue-600 italic">
                          {poi.featuredReview.author} — {poi.featuredReview.platform}
                        </span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 cursor-pointer hover:bg-slate-200 transition-colors">
                        <ChevronRight size={16} />
                      </div>
                    </div>
                  </div>

                  {/* Row 5: Contact Info */}
                  <div className="flex items-start gap-3 mb-8">
                    <Info size={18} className="text-slate-400 mt-1 shrink-0" />
                    <div className="text-xs md:text-sm text-slate-500 font-medium leading-relaxed">
                      {poi.address} • <a href={poi.website} target="_blank" className="text-blue-600 hover:underline inline-flex items-center gap-1">{poi.website.replace('https://', '')} <ExternalLink size={12} /></a> • <span className="text-slate-900 font-bold">{poi.phone}</span> • <button className="text-blue-600 hover:underline">Tips and more reviews for {poi.name}</button>
                    </div>
                  </div>

                  {/* Row 6: Map Button */}
                  <button 
                    onClick={() => navigate(`/poi/${poi.id}`)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all text-slate-700 font-black text-xs uppercase tracking-widest border border-slate-200 shadow-sm active:scale-95"
                  >
                    <MapPin size={16} className="text-slate-500" />
                    View on map
                  </button>
                </div>

                {/* Image Side */}
                <div className="w-full lg:w-96 shrink-0 order-1 lg:order-2">
                  <div 
                    onClick={() => navigate(`/poi/${poi.id}`)}
                    className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100 relative cursor-pointer"
                  >
                    <div className="absolute top-6 left-6 z-10">
                      <div className="w-10 h-10 bg-rose-500 text-white rounded-full flex items-center justify-center font-black shadow-xl shadow-rose-500/30">
                        {index + 1}
                      </div>
                    </div>
                    <img 
                      src={poi.imageUrl} 
                      alt={poi.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-3xl" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ArticleDetail;
