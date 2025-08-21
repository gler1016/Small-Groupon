export interface Deal {
  id: string;
  title: string;
  description: string;
  originalPrice: number;
  discountPrice: number;
  discountPercentage: number;
  category: string;
  vendor: string;
  vendorId: string;
  location: string;
  zipCode: string;
  images: string[];
  rating: number;
  reviewCount: number;
  expiryDate: string;
  terms: string[];
  purchased: boolean;
  featured: boolean;
  distance?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'vendor' | 'admin';
  avatar?: string;
  zipCode?: string;
  purchasedDeals: string[];
  favorites: string[];
  joinDate: string;
}

export interface Review {
  id: string;
  dealId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem {
  dealId: string;
  quantity: number;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

export interface AppContextType {
  deals: Deal[];
  reviews: Review[];
  cart: CartItem[];
  currentLocation: string;
  searchQuery: string;
  selectedCategory: string;
  priceRange: [number, number];
  distance: number;
  addToCart: (dealId: string) => void;
  removeFromCart: (dealId: string) => void;
  toggleFavorite: (dealId: string) => void;
  setLocation: (location: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  setPriceRange: (range: [number, number]) => void;
  setDistance: (distance: number) => void;
  addReview: (review: Omit<Review, 'id'>) => void;
  purchaseDeals: (dealIds: string[]) => void;
  createDeal: (deal: Omit<Deal, 'id'>) => void;
  updateDeal: (dealId: string, updates: Partial<Deal>) => void;
  deleteDeal: (dealId: string) => void;
}