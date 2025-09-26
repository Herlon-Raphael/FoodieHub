export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  address: string;
  phone?: string;
  averageRating: number;
  totalReviews: number;
  image?: string;
  description?: string;
  hasDiscount?: boolean;
  discountText?: string;
}

export interface Review {
  id: string;
  restaurantId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface NewReview {
  restaurantId: string;
  userName: string;
  rating: number;
  comment: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export type RootStackParamList = {
  Home: undefined;
  RestaurantDetails: { restaurantId: string };
  WriteReview: { restaurantId: string };
  Search: undefined;
};

export type SortOption = 'rating' | 'reviews_high' | 'reviews_low' | 'name';

export interface FilterOptions {
  cuisine?: string;
  sortBy: SortOption;
}

export interface UserPreferences {
  favoriteCategories: string[];
  recentlyViewed: string[];
  averageRating: number;
  preferredCuisines: string[];
}

export interface AIRecommendation {
  restaurant: Restaurant;
  reason: string;
  confidence: number;
}

export interface PredefinedSearch {
  id: string;
  title: string;
  subtitle?: string;
  type: 'category' | 'recent' | 'discount';
  query?: string;
  category?: string;
  emoji: string;
}