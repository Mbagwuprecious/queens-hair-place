export interface HairProduct {
  id: string;
  name: string;
  category: string; // Bone Straight, Deep Wave, Curly, Bob Wig, etc.
  texture: string; // Straight, Deep Wave, Water Wave, Jerry Curly, Body Wave
  length: number; // in inches, e.g., 12, 14, 18, 24, 30
  density: string; // "150%", "180%", "250%", "300%"
  color: string; // "Natural Black", "Piano Highlight", "Honey Blonde", "Burgundy"
  price: number; // in NGN or USD (we'll display in NGN ₦)
  rating: number;
  reviewsCount: number;
  image: string;
  additionalImages?: string[];
  description: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  isLuxury?: boolean;
  availability: "In Stock" | "Low Stock" | "Out of Stock";
}

export interface HairCategory {
  id: string;
  name: string;
  image: string;
  itemCount: number;
}

export interface Testimonial {
  id: string;
  name: string;
  photo: string;
  rating: number;
  review: string;
  location: string;
  hairStyle: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  likes: string;
  comments: string;
  caption: string;
}

export interface CartItem {
  product: HairProduct;
  quantity: number;
  selectedLength: number;
  selectedColor: string;
  selectedDensity: string;
}

export interface FilterState {
  wigType: string[]; // e.g., "Frontal Wig", "Closure Wig", "Bundles"
  texture: string[]; // e.g., "Straight", "Deep Wave", "Curly"
  length: number[]; // e.g., 12 to 30
  density: string[]; // e.g., "180%", "250%"
  color: string[]; // e.g., "Natural Black", "Honey Blonde"
  priceRange: [number, number];
  availability: string[];
}
