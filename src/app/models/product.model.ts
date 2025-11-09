export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  stock: number;
  rating: number;
  reviews: number;
  badge?: 'promo' | 'best-seller' | 'new';
  discount?: number;
  features: string[];
}

export interface Category {
  id: string;
  name: string;
  count: number;
  icon: string;
}