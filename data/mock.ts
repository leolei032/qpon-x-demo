
import { POI, Article } from '../types';

// Common details to be shared across all POIs to ensure every detail page is rich
const COMMON_POI_DETAILS = {
  averagePrice: 'Rp 150k - 450k',
  address: 'SCBD District 8, Senayan, Kebayoran Baru, South Jakarta City, Jakarta 12190',
  phone: '+62 21 2358 6996',
  website: 'https://www.qpon-x.com',
  hours: '08:00 - 22:00',
  cuisine: 'Modern Fusion',
  tags: ['Top Rated', 'Free Wi-Fi', 'Outdoor Seating', 'Family Friendly'],
  stats: {
    avgStay: '2 hours',
    popularFor: 'Lunch & Dinner',
    noiseLevel: 'Lively'
  },
  description: 'Experience the pinnacle of Indonesian hospitality and culinary excellence. Our venue offers a unique blend of traditional flavors and modern presentation, set in a sophisticated atmosphere perfect for any occasion.',
  highlightDishes: [
    { id: 'd1', name: 'Signature Platter', price: 'Rp 85.000', image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=400' },
    { id: 'd2', name: 'Specialty Brew', price: 'Rp 45.000', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=400' },
    { id: 'd3', name: 'Chef\'s Dessert', price: 'Rp 65.000', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=400' },
    { id: 'd4', name: 'Gourmet Main', price: 'Rp 145.000', image: 'https://images.unsplash.com/photo-1546241072-48010ad28c2c?q=80&w=400' }
  ],
  menu: [
    {
      title: 'Chef\'s Selection',
      items: [
        { id: 'm1', name: 'Wagyu Beef Burger', price: 'Rp 185.000', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400', description: 'Premium wagyu beef with truffle mayo and home-made buns.' },
        { id: 'm2', name: 'Seafood Risotto', price: 'Rp 210.000', image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=400', description: 'Fresh seafood from the bay with aromatic arborio rice.' }
      ]
    },
    {
      title: 'Drinks & Spirits',
      items: [
        { id: 'm3', name: 'Signature Cocktail', price: 'Rp 120.000', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=400', description: 'Award winning blend of local spices and premium spirits.' }
      ]
    }
  ],
  reviews: [
    { id: 'r1', user: 'Alex Johnson', avatar: 'https://i.pravatar.cc/150?u=alex', rating: 5, date: '1 day ago', content: 'Absolutely phenomenal experience. The attention to detail is unmatched in Jakarta.', likes: 15 },
    { id: 'r2', user: 'Putri Wijaya', avatar: 'https://i.pravatar.cc/150?u=putri', rating: 4, date: '3 days ago', content: 'Great atmosphere, perfect for weekend brunch. Highly recommend the coffee!', likes: 8 },
    { id: 'r3', user: 'David Chen', avatar: 'https://i.pravatar.cc/150?u=david', rating: 5, date: '1 week ago', content: 'One of the best places I have visited this year. The wagyu burger is a must-try.', likes: 21 }
  ],
  videos: [
    { id: 'v1', thumbnail: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400', title: 'Atmosphere Tour', duration: '01:30' }
  ],
  images: [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800',
    'https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=600',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600',
    'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=600'
  ]
};

export const MOCK_POIS: POI[] = [
  { id: '1', name: 'Alice by Tom Aikens', category: 'Restaurant', imageUrl: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?q=80&w=800', rating: 4.9, reviewCount: 1248, location: 'Senopati', ...COMMON_POI_DETAILS },
  { id: '2', name: 'Plataran Menteng', category: 'Indonesian Fine Dining', imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800', rating: 4.9, reviewCount: 1205, location: 'Menteng', ...COMMON_POI_DETAILS },
  { id: '3', name: 'Giyanti Coffee', category: 'Specialty Coffee', imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800', rating: 4.9, reviewCount: 842, location: 'Menteng', ...COMMON_POI_DETAILS },
  { id: '4', name: 'Henshin', category: 'Nikkei Cuisine', imageUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800', rating: 4.7, reviewCount: 450, location: 'Kuningan', ...COMMON_POI_DETAILS },
  { id: '5', name: 'Union Brasserie', category: 'Casual Dining', imageUrl: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=800', rating: 4.6, reviewCount: 2300, location: 'Senayan', ...COMMON_POI_DETAILS },
  { id: '6', name: 'Cafe Batavia', category: 'Heritage Dining', imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800', rating: 4.5, reviewCount: 3100, location: 'Old Town', ...COMMON_POI_DETAILS },
  { id: '7', name: 'SKYE Bar', category: 'Rooftop Bar', imageUrl: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?q=80&w=800', rating: 4.8, reviewCount: 1560, location: 'Central Jakarta', ...COMMON_POI_DETAILS },
  { id: '8', name: 'Bandar Djakarta', category: 'Seafood', imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800', rating: 4.5, reviewCount: 5200, location: 'Ancol', ...COMMON_POI_DETAILS },
  { id: '9', name: 'Pagi Sore', category: 'Padang Cuisine', imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800', rating: 4.9, reviewCount: 890, location: 'Cipete', ...COMMON_POI_DETAILS },
  { id: '10', name: 'The Garden', category: 'Garden Dining', imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800', rating: 4.6, reviewCount: 720, location: 'PIK', ...COMMON_POI_DETAILS },
  { id: '11', name: 'Bake-a-Boo', category: 'Bakery', imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800', rating: 4.7, reviewCount: 340, location: 'Senopati', ...COMMON_POI_DETAILS },
  { id: '12', name: 'Kopi Manyar', category: 'Artisan Coffee', imageUrl: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=800', rating: 4.5, reviewCount: 312, location: 'Bintaro', ...COMMON_POI_DETAILS },
  { id: '13', name: 'Social House', category: 'International', imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800', rating: 4.6, reviewCount: 1800, location: 'Grand Indonesia', ...COMMON_POI_DETAILS },
  { id: '14', name: 'Sushi Masa', category: 'Japanese', imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800', rating: 4.8, reviewCount: 920, location: 'Pluit', ...COMMON_POI_DETAILS },
  { id: '15', name: 'Bebek Bengil', category: 'Balinese', imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800', rating: 4.5, reviewCount: 640, location: 'Ubud', ...COMMON_POI_DETAILS },
  { id: '16', name: 'Cork & Screw', category: 'Wine Bar', imageUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800', rating: 4.7, reviewCount: 1100, location: 'SCBD', ...COMMON_POI_DETAILS }
];

export const MOCK_ARTICLES: Article[] = [
  // 5 Featured Articles (IDs starting with 'f') for ArticleSection (Discover Taste)
  { 
    id: 'f1', 
    title: "Jakarta's 10 Essential Dining Gems", 
    excerpt: 'The ultimate culinary map for those looking for the absolute best Jakarta has to offer.', 
    imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=1200', 
    tags: ["EDITOR'S PICK"], 
    content: '' 
  },
  { 
    id: 'f2', 
    title: "Best Coffee Roasters in Menteng", 
    excerpt: 'Where to find the most aromatic beans and artisan brews in central Jakarta.', 
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1200', 
    tags: ["COFFEE"], 
    content: '' 
  },
  { 
    id: 'f3', 
    title: "Rooftop Bars with the Best Sunset Views", 
    excerpt: 'Experience Jakarta from above with these stunning rooftop locations.', 
    imageUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200', 
    tags: ["NIGHTLIFE"], 
    content: '' 
  },
  { 
    id: 'f4', 
    title: "Weekend Brunch Spots in Senopati", 
    excerpt: 'Top-rated cafes and restaurants for your perfect Sunday morning.', 
    imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200', 
    tags: ["LIFESTYLE"], 
    content: '' 
  },
  { 
    id: 'f5', 
    title: "Hidden Gems of Old Town Jakarta", 
    excerpt: 'Historical cafes and heritage sites you shouldn\'t miss.', 
    imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1200', 
    tags: ["HERITAGE"], 
    content: '' 
  },
  // 10 Regular Articles (IDs starting with 'a') for CuratedGuides (Panduan Terpilih)
  { id: 'a1', title: "Digital Travel Guide 2024", excerpt: "Survival tips for first-time visitors in Indonesia.", imageUrl: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=800', tags: ['GUIDE'], content: '' },
  { id: 'a2', title: "Top Family Spots", excerpt: "Quiet and elegant culinary gems for family dinners.", imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=800', tags: ['FAMILY'], content: '' },
  { id: 'a3', title: "Visa Regulations 2024", excerpt: "Latest immigration laws for expats and tourists.", imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800', tags: ['LEGAL'], content: '' },
  { id: 'a4', title: "Bali Nomad Community", excerpt: "Meetups and hubs in Canggu and Ubud.", imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800', tags: ['COMMUNITY'], content: '' },
  { id: 'a5', title: "Working Remotely in Jakarta", excerpt: "Best co-working spaces in the capital city.", imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800', tags: ['WORK'], content: '' },
  { id: 'a6', title: "Indonesian Heritage Sites", excerpt: "A journey through historical landmarks.", imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800', tags: ['HISTORY'], content: '' },
  { id: 'a7', title: "Art Scene in Yogyakarta", excerpt: "Galleries and local artists you must visit.", imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800', tags: ['ART'], content: '' },
  { id: 'a8', title: "Surfing in Lombok", excerpt: "Beginner to pro wave guides in south Lombok.", imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800', tags: ['SPORT'], content: '' },
  { id: 'a9', title: "Wellness Retreats in Ubud", excerpt: "Detox and recharge your soul in the jungle.", imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800', tags: ['HEALTH'], content: '' },
  { id: 'a10', title: "Fashion Designers of Jakarta", excerpt: "Local brands making global waves.", imageUrl: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=800', tags: ['FASHION'], content: '' }
];
