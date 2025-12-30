
export type Language = 'zh' | 'en' | 'id';

export interface TranslationStrings {
  search: string;
  region: string;
  language: string;
  trending: {
    title: string;
    viewAll: string;
    noResults: string;
  };
  categories: {
    restaurant: string;
    coffee: string;
    entertainment: string;
    leisure: string;
  };
  banners: {
    title: string;
    explore: string;
  };
  articles: {
    title: string;
    viewAll: string;
  };
  guides: {
    title: string;
  };
}

export interface Review {
  id: string;
  user: string;
  avatar: string;
  rating: number;
  date: string;
  content: string;
  likes: number;
}

export interface Dish {
  id: string;
  name: string;
  price?: string;
  description?: string;
  image: string;
}

export interface MenuCategory {
  title: string;
  items: Dish[];
}

export interface Post {
  id: string;
  imageUrl: string;
  caption: string;
  likes: number;
  comments: number;
}

export interface VideoSnippet {
  id: string;
  thumbnail: string;
  title: string;
  duration: string;
}

export interface POI {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  rating: number;
  location: string;
  description?: string;
  averagePrice?: string;
  cuisine?: string;
  address?: string;
  phone?: string;
  website?: string;
  hours?: string;
  reviewCount?: number;
  images?: string[];
  menuImages?: string[];
  tags?: string[];
  stats?: {
    avgStay: string;
    popularFor: string;
    noiseLevel: string;
  };
  highlightDishes?: Dish[];
  menu?: MenuCategory[];
  posts?: Post[];
  reviews?: Review[];
  videos?: VideoSnippet[];
}

export interface Category {
  id: string;
  title: string;
  image: string;
  count: string;
}

export interface Banner {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  tags: string[];
  content: string;
}
