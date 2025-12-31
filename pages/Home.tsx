
import React from 'react';
import { TranslationStrings } from '../types';
import CategoryGrid from '../components/CategoryGrid';
import TrendingPlaces from '../components/TrendingPlaces';
import BannerSection from '../components/BannerSection';
import ArticleSection from '../components/ArticleSection';
import CuratedGuides from '../components/CuratedGuides';

interface HomeProps {
  t: TranslationStrings;
  searchQuery: string;
}

const Home: React.FC<HomeProps> = ({ t, searchQuery }) => {
  return (
    <div className="space-y-12 animate-in fade-in duration-700">
            {/* 1. Categories Grid (四个金刚位) */}
      <section>
        <CategoryGrid t={t} />
      </section>
            {/* 2. Article Section (Discover Taste) - 移动到顶部 */}

      <section className="mt-4">
        <ArticleSection t={t} />
      </section>


      {/* 3. Curated Guides (精品指南) */}
      <section className="pb-8">
        <CuratedGuides t={t} />
      </section>
      {/* 4. Trending Places Section */}
      <section>
        <TrendingPlaces t={t} searchQuery={searchQuery} />
      </section>



    </div>
  );
};

export default Home;
