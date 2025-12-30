
export interface ArticlePoiItem {
  id: string;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  googleRating: number;
  googleReviewCount: number;
  listCount: number;
  tags: string[];
  featuredReview: {
    quote: string;
    author: string;
    platform: string;
    rating: number;
  };
  address: string;
  phone: string;
  website: string;
}

export interface ArticleContent {
  id: string;
  title: string;
  intro: string;
  placesToVisit: ArticlePoiItem[];
}

export const MOCK_ARTICLE_CONTENT: ArticleContent = {
  id: 'f1',
  title: "Top 10 Authentic Indonesian Restaurant Recommendations",
  intro: "Jakarta's culinary landscape is as diverse as the archipelago itself. From high-end fine dining to historical heritage sites, the capital offers flavors that satisfy every palate. In this guide, we explore 10 essential spots that define the modern Jakarta dining experience.",
  placesToVisit: [
    {
      id: '1',
      name: "Plataran Dharmawangsa",
      category: "Indonesian Fine Dining",
      description: "Set in a traditional Javanese compound, this restaurant offers an elite dining experience. The menu features elevated Indonesian classics like Dendeng Batokok and various Satay specialties, all served in an atmosphere of old-world royalty. About 80% of their ingredients are flown directly from sustainable local farms across the archipelago twice a week.",
      imageUrl: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800",
      rating: 4.8,
      reviewCount: 1205,
      googleRating: 4.9,
      googleReviewCount: 850,
      listCount: 15,
      tags: ["Indonesian Fine Dining", "Heritage Architecture", "Luxury Ambience"],
      featuredReview: {
        quote: "The atmosphere here is breathtaking. It feels like dining in a royal palace with food that matches the grandeur. Perfect for hosting international guests.",
        author: "Siska W",
        platform: "Google review",
        rating: 5
      },
      address: "Jl. Dharmawangsa Raya No.6, Jakarta 12160",
      phone: "+62 21 2700 770",
      website: "https://www.plataran.com/plataran-dharmawangsa"
    },
    {
      id: '2',
      name: "Bunga Rampai",
      category: "Indonesian Heritage",
      description: "Housed in a beautifully restored colonial building in Menteng, Bunga Rampai serves authentic recipes from across the Indonesian provinces. Each room has a unique theme, reflecting the elegance and diversity of the early 20th century.",
      imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800",
      rating: 4.9,
      reviewCount: 1205,
      googleRating: 4.7,
      googleReviewCount: 3200,
      listCount: 14,
      tags: ["Heritage Dining", "Traditional Indonesian", "Menteng Landmark"],
      featuredReview: {
        quote: "The presentation of Indonesian cuisine here is art. A must-visit for anyone wanting to taste the archipelago's best in a grand setting.",
        author: "Budi P",
        platform: "Tripadvisor",
        rating: 5
      },
      address: "Jl. Teuku Cik Ditiro No.35, Menteng, Jakarta 10310",
      phone: "+62 21 3192 6224",
      website: "https://www.pakis-culinary.com"
    },
    {
      id: '3',
      name: "Nusantara by Locavore",
      category: "Indonesian Contemporary",
      description: "A spin-off from the famous Bali-based Locavore. Nusantara focuses on celebrating the vast biodiversity of Indonesian ingredients, bringing forgotten traditional recipes into a contemporary fine-dining light with experimental techniques.",
      imageUrl: "https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=800",
      rating: 4.9,
      reviewCount: 890,
      googleRating: 4.8,
      googleReviewCount: 1100,
      listCount: 15,
      tags: ["Contemporary Indonesian", "Sustainably Sourced", "Unique Flavors"],
      featuredReview: {
        quote: "An educational and delicious journey through Indonesia's many islands. Every dish tells a story of a specific region.",
        author: "Thomas L",
        platform: "Tripadvisor",
        rating: 5
      },
      address: "Jl. Dewisita No.10, Ubud (Jakarta Pop-up)",
      phone: "+62 821-4681-3777",
      website: "https://www.locavore.co.id/nusantara"
    },
    {
      id: '4',
      name: "Henshin",
      category: "Nikkei Cuisine",
      description: "Located on the top floors of The Westin Jakarta, Henshin is the highest dining point in the city. It specializes in Nikkei cuisine—a fusion of Japanese and Peruvian flavors—accompanied by breathtaking 360-degree skyline views.",
      imageUrl: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800",
      rating: 4.7,
      reviewCount: 450,
      googleRating: 4.9,
      googleReviewCount: 1200,
      listCount: 12,
      tags: ["Nikkei Cuisine", "Rooftop Dining", "Panoramic Views"],
      featuredReview: {
        quote: "The view is absolutely unmatched. Combining Peruvian and Japanese flavors creates something truly unique in Jakarta's skyline.",
        author: "Sarah J",
        platform: "Tripadvisor",
        rating: 5
      },
      address: "Level 67-69, The Westin Jakarta, Jl. H.R. Rasuna Said Kav. C-22, Jakarta 12940",
      phone: "+62 21 2788 7768",
      website: "https://www.henshinjakarta.com"
    },
    {
      id: '5',
      name: "Union Brasserie",
      category: "Modern Bistro",
      description: "Famous for its Red Velvet cake and lively atmosphere. Union is where Jakarta's socialites gather for brunch. The menu is a creative blend of Western bistro favorites with subtle local twists.",
      imageUrl: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=800",
      rating: 4.6,
      reviewCount: 2300,
      googleRating: 4.7,
      googleReviewCount: 8900,
      listCount: 18,
      tags: ["Modern Bistro", "Signature Cakes", "Trendy Crowd"],
      featuredReview: {
        quote: "Best Red Velvet cake in the world, period. The ambiance is always buzzing and energetic.",
        author: "Jenny K",
        platform: "Google review",
        rating: 5
      },
      address: "Plaza Senayan, Ground Floor, Jakarta 10270",
      phone: "+62 21 5790 5861",
      website: "https://www.unionjkt.com"
    },
    {
      id: '6',
      name: "Cafe Batavia",
      category: "Heritage Restaurant",
      description: "A legendary landmark in Old Town Jakarta (Kota Tua). This 19th-century building overlooks Fatahillah Square and serves a mix of Dutch-Indonesian heritage dishes. The interior remains frozen in time with vintage photographs.",
      imageUrl: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800",
      rating: 4.5,
      reviewCount: 3100,
      googleRating: 4.6,
      googleReviewCount: 15400,
      listCount: 25,
      tags: ["Heritage Building", "Old Town Jakarta", "Dutch-Indonesian Fusion"],
      featuredReview: {
        quote: "Dining here feels like traveling back in time. The Dutch colonial architecture is perfectly preserved.",
        author: "Marco D",
        platform: "Google review",
        rating: 4
      },
      address: "Jl. Pintu Besar Utara No.14, Kota Tua, Jakarta 11110",
      phone: "+62 21 691 5531",
      website: "https://www.cafebatavia.com"
    },
    {
      id: '7',
      name: "SKYE Bar & Restaurant",
      category: "International Fusion",
      description: "Perched atop the Menara BCA, SKYE offers a 'resort in the sky' vibe. The menu is globally inspired with a focus on fresh, seasonal ingredients and signature cocktails that are perfect for sunset watching.",
      imageUrl: "https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?q=80&w=800",
      rating: 4.8,
      reviewCount: 1560,
      googleRating: 4.6,
      googleReviewCount: 12400,
      listCount: 20,
      tags: ["Skyline Views", "Sunset Cocktails", "Lounge Atmosphere"],
      featuredReview: {
        quote: "Iconic Jakarta spot. Watching the city light up from here with a drink in hand is a core memory.",
        author: "Alicia G",
        platform: "Google review",
        rating: 5
      },
      address: "Menara BCA Level 56, Jl. M.H. Thamrin No. 1, Jakarta 10310",
      phone: "+62 21 2358 6996",
      website: "https://www.ismaya.com/eat-drink/skye"
    },
    {
      id: '8',
      name: "Pantja",
      category: "Cocktail Bar & Grill",
      description: "A trendy spot in Senopati focusing on fire-grilled dishes and world-class mixology. The aesthetic is industrial-chic, and the energy is high, making it a favorite for the city's modern crowd.",
      imageUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800",
      rating: 4.7,
      reviewCount: 380,
      googleRating: 4.7,
      googleReviewCount: 950,
      listCount: 9,
      tags: ["Fire Grill", "Craft Cocktails", "Senopati Nightlife"],
      featuredReview: {
        quote: "The open kitchen is fantastic to watch. Their craft cocktails are easily some of the best in the city.",
        author: "Ray M",
        platform: "Google review",
        rating: 5
      },
      address: "Jl. Senopati No.37, Jakarta 12190",
      phone: "+62 21 521 3130",
      website: "https://www.pantja.id"
    },
    {
      id: '14',
      name: "Sushi Masa",
      category: "Japanese",
      description: "Widely regarded as the best sushi in town. Located in the North Jakarta port area, it flies in fresh fish directly from Toyosu Market multiple times a week. The Omakase experience here is second to none.",
      imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800",
      rating: 4.8,
      reviewCount: 920,
      googleRating: 4.8,
      googleReviewCount: 2100,
      listCount: 10,
      tags: ["Authentic Sushi", "Premium Omakase", "Imported Seafood"],
      featuredReview: {
        quote: "Freshest seafood you can get in Indonesia. It is worth the trip to the port area every single time.",
        author: "Hiro S",
        platform: "Google review",
        rating: 5
      },
      address: "Jl. Tuna Raya No. 5, Penjaringan, Jakarta 14440",
      phone: "+62 21 2926 3561",
      website: "https://www.sushimasa.co.id"
    },
    {
      id: '10',
      name: "August",
      category: "Modern European",
      description: "One of Jakarta's newest fine-dining stars. August offers an intimate chef-driven menu that emphasizes technique and storytelling. It was recently awarded a spot on Asia's 50 Best Restaurants list.",
      imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800",
      rating: 4.9,
      reviewCount: 410,
      googleRating: 4.9,
      googleReviewCount: 320,
      listCount: 7,
      tags: ["Chef's Table", "Award Winning", "Modern European"],
      featuredReview: {
        quote: "Innovative, thoughtful, and absolutely delicious. Hans and the team are redefining fine dining in Jakarta.",
        author: "Kevin H",
        platform: "Google review",
        rating: 5
      },
      address: "Sequis Center, Ground Floor, Jakarta 12190",
      phone: "+62 812-1054-191",
      website: "https://www.augustjakarta.com"
    }
  ]
};
