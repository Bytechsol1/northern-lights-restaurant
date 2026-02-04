export interface Review {
  id: number;
  author: string;
  location?: string;
  date: string;
  title: string;
  content: string;
  rating: number;
  source: string;
  imageUrl?: string;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  category: 'Appetizers' | 'Chinese' | 'Korean' | 'American' | 'Pizza' | 'Sides';
  price?: string; 
  popular?: boolean;
  imageUrl?: string;
}

export interface GalleryItem {
  id: number;
  url: string;
  caption: string;
  date: string;
  likes: number;
  category: string;
}

export interface BusinessInfo {
  phone: string;
  address: string;
  cityStateZip: string;
  hours: {
    weekdays: string;
    saturday: string;
    sunday?: string;
  };
  facebookUrl: string;
}