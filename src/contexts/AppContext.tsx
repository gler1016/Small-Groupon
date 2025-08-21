import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppContextType, Deal, Review, CartItem } from '../types';
import { useAuth } from './AuthContext';

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

// Mock data
const initialDeals: Deal[] = [
  {
    id: '1',
    title: 'Spa Day Package at Luxury Resort',
    description: 'Relax and rejuvenate with our complete spa package including massage, facial, and access to all facilities.',
    originalPrice: 200,
    discountPrice: 89,
    discountPercentage: 55,
    category: 'Health & Beauty',
    vendor: 'Luxury Day Spa',
    vendorId: 'vendor1',
    location: 'New York, NY',
    zipCode: '10001',
    images: ['https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg'],
    rating: 4.8,
    reviewCount: 324,
    expiryDate: '2025-03-31',
    terms: ['Valid for 6 months', 'Cannot be combined with other offers', 'Advance booking required'],
    purchased: false,
    featured: true,
  },
  {
    id: '2',
    title: 'Italian Dinner for Two',
    description: 'Authentic Italian cuisine with wine pairing in the heart of downtown.',
    originalPrice: 120,
    discountPrice: 49,
    discountPercentage: 59,
    category: 'Food & Dining',
    vendor: 'Bella Vista Restaurant',
    vendorId: 'vendor2',
    location: 'New York, NY',
    zipCode: '10002',
    images: ['https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg'],
    rating: 4.6,
    reviewCount: 156,
    expiryDate: '2025-04-15',
    terms: ['Valid dinner hours only', 'Reservation required', 'Cannot be used on holidays'],
    purchased: false,
    featured: true,
  },
  {
    id: '3',
    title: 'Adventure Park Day Pass',
    description: 'Full day access to zip lines, rock climbing, and adventure courses.',
    originalPrice: 85,
    discountPrice: 39,
    discountPercentage: 54,
    category: 'Activities',
    vendor: 'Adventure Zone',
    vendorId: 'vendor3',
    location: 'Brooklyn, NY',
    zipCode: '11201',
    images: ['https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg'],
    rating: 4.7,
    reviewCount: 89,
    expiryDate: '2025-05-01',
    terms: ['Weather dependent', 'Age restrictions apply', 'Waiver required'],
    purchased: false,
    featured: false,
  },
];

const initialReviews: Review[] = [
  {
    id: '1',
    dealId: '1',
    userId: 'user1',
    userName: 'Sarah Johnson',
    rating: 5,
    comment: 'Amazing experience! The spa was incredibly relaxing and the staff was professional.',
    date: '2024-12-10',
  },
  {
    id: '2',
    dealId: '2',
    userId: 'user2',
    userName: 'Mike Chen',
    rating: 4,
    comment: 'Great food and atmosphere. Perfect for a date night!',
    date: '2024-12-08',
  },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [deals, setDeals] = useState<Deal[]>(initialDeals);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentLocation, setCurrentLocation] = useState('10001');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [distance, setDistance] = useState(25);
  
  const { user, updateUser } = useAuth();

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }

    const savedDeals = localStorage.getItem('deals');
    if (savedDeals) {
      setDeals(JSON.parse(savedDeals));
    }

    const savedReviews = localStorage.getItem('reviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('deals', JSON.stringify(deals));
  }, [deals]);

  useEffect(() => {
    localStorage.setItem('reviews', JSON.stringify(reviews));
  }, [reviews]);

  const addToCart = (dealId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.dealId === dealId);
      if (existing) {
        return prev.map(item => 
          item.dealId === dealId 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { dealId, quantity: 1 }];
    });
  };

  const removeFromCart = (dealId: string) => {
    setCart(prev => prev.filter(item => item.dealId !== dealId));
  };

  const toggleFavorite = (dealId: string) => {
    if (!user) return;
    
    const favorites = user.favorites.includes(dealId)
      ? user.favorites.filter(id => id !== dealId)
      : [...user.favorites, dealId];
    
    updateUser({ favorites });
  };

  const setLocation = (location: string) => {
    setCurrentLocation(location);
    if (user) {
      updateUser({ zipCode: location });
    }
  };

  const addReview = (review: Omit<Review, 'id'>) => {
    const newReview: Review = {
      ...review,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };
    setReviews(prev => [...prev, newReview]);
  };

  const purchaseDeals = (dealIds: string[]) => {
    if (!user) return;
    
    const newPurchasedDeals = [...user.purchasedDeals, ...dealIds];
    updateUser({ purchasedDeals: newPurchasedDeals });
    setCart([]);
  };

  const createDeal = (dealData: Omit<Deal, 'id'>) => {
    const newDeal: Deal = {
      ...dealData,
      id: Date.now().toString(),
    };
    setDeals(prev => [...prev, newDeal]);
  };

  const updateDeal = (dealId: string, updates: Partial<Deal>) => {
    setDeals(prev => prev.map(deal => 
      deal.id === dealId ? { ...deal, ...updates } : deal
    ));
  };

  const deleteDeal = (dealId: string) => {
    setDeals(prev => prev.filter(deal => deal.id !== dealId));
  };

  return (
    <AppContext.Provider value={{
      deals,
      reviews,
      cart,
      currentLocation,
      searchQuery,
      selectedCategory,
      priceRange,
      distance,
      addToCart,
      removeFromCart,
      toggleFavorite,
      setLocation,
      setSearchQuery: setSearchQuery,
      setSelectedCategory,
      setPriceRange,
      setDistance,
      addReview,
      purchaseDeals,
      createDeal,
      updateDeal,
      deleteDeal,
    }}>
      {children}
    </AppContext.Provider>
  );
};