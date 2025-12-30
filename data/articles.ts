
import { Article } from '../types';

export const MOCK_ARTICLES: Article[] = [
  // 5 Featured Articles (IDs starting with 'f') for ArticleSection (Discover Taste)
  { 
    id: 'f1', 
    title: "Jakarta's 10 Essential Dining Gems", 
    excerpt: 'The ultimate culinary map for those looking for the absolute best Jakarta has to offer.', 
    imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=1200', 
    tags: ["RESTAURANT"], 
    content: '' 
  },
  { 
    id: 'f2', 
    title: "Top 10 Hidden Cafes in Menteng", 
    excerpt: 'Discover the most intimate and aromatic specialty coffee spots in Central Jakarta.', 
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1200', 
    tags: ["COFFEE"], 
    content: '' 
  },
  { 
    id: 'f3', 
    title: "10 Rooftop Bars for the Perfect Date", 
    excerpt: 'Romantic sky-high dining locations with 360-degree city views.', 
    imageUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200', 
    tags: ["NIGHTLIFE"], 
    content: '' 
  },
  { 
    id: 'f4', 
    title: "Senopati's Best Weekend Brunch Guides", 
    excerpt: 'A curated list of the most social and delicious brunch spots in South Jakarta.', 
    imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200', 
    tags: ["LIFESTYLE"], 
    content: '' 
  },
  { 
    id: 'f5', 
    title: "The Ultimate Seafood Guide in Jakarta", 
    excerpt: 'From fresh market stalls to premium dining, find the best ocean catch.', 
    imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1200', 
    tags: ["RESTAURANT"], 
    content: '' 
  },
  // 10 Regular Articles (IDs starting with 'a')
  { id: 'a1', title: "Street Food Survival Guide", excerpt: "How to eat like a local without getting the 'Bali Belly'.", imageUrl: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=800', tags: ['GUIDE'], content: '' },
  { id: 'a2', title: "Best Family-Friendly Steakhouses", excerpt: "Spacious and premium grills that kids and adults will love.", imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=800', tags: ['FAMILY'], content: '' },
  { id: 'a3', title: "Immigration Rules for Foodies", excerpt: "Visa options for long-term culinary exploration.", imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800', tags: ['LEGAL'], content: '' },
  { id: 'a4', title: "Canggu's Plant-Based Revolution", excerpt: "The best vegan and vegetarian cafes in Bali.", imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800', tags: ['HEALTH'], content: '' },
  { id: 'a5', title: "Coworking in Coffee Shops", excerpt: "Where the WiFi is as strong as the espresso.", imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800', tags: ['WORK'], content: '' },
  { id: 'a6', title: "Colonial History on a Plate", excerpt: "Historical restaurants that shaped Jakarta.", imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800', tags: ['HISTORY'], content: '' },
  { id: 'a7', title: "Jogja's Gudeg Guide", excerpt: "Where to find the most authentic sweet jackfruit stew.", imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800', tags: ['ART'], content: '' },
  { id: 'a8', title: "Beach Club Dining in Lombok", excerpt: "Elevated coastal cuisine away from the crowds.", imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800', tags: ['SPORT'], content: '' },
  { id: 'a9', title: "Detox Dining in Ubud", excerpt: "Heal your body with raw food and herbal elixirs.", imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800', tags: ['HEALTH'], content: '' },
  { id: 'a10', title: "Fashionable Spots for High Tea", excerpt: "The most chic afternoon tea locations in the city.", imageUrl: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=800', tags: ['FASHION'], content: '' }
];
