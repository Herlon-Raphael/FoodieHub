import { Restaurant, Review, NewReview, ApiResponse } from '../types';
import { MOCK_RESTAURANTS, MOCK_REVIEWS } from '../utils/MOCK_DATA';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class RestaurantService {
  private static reviews = [...MOCK_REVIEWS];

  static async getRestaurants(): Promise<ApiResponse<Restaurant[]>> {
    await delay(800);
    return {
      data: MOCK_RESTAURANTS,
      success: true
    };
  }

  static async getRestaurantById(id: string): Promise<ApiResponse<Restaurant | null>> {
    await delay(500);
    const restaurant = MOCK_RESTAURANTS.find(r => r.id === id);
    return {
      data: restaurant || null,
      success: !!restaurant,
      message: restaurant ? undefined : 'Restaurant not found'
    };
  }

  static async getReviewsByRestaurantId(restaurantId: string): Promise<ApiResponse<Review[]>> {
    await delay(600);
    const reviews = this.reviews.filter(r => r.restaurantId === restaurantId);
    return {
      data: reviews,
      success: true
    };
  }

  static async searchRestaurants(query: string): Promise<ApiResponse<Restaurant[]>> {
    await delay(700);
    const lowercaseQuery = query.toLowerCase();
    const filtered = MOCK_RESTAURANTS.filter(
      restaurant =>
        restaurant.name.toLowerCase().includes(lowercaseQuery) ||
        restaurant.cuisine.toLowerCase().includes(lowercaseQuery)
    );
    return {
      data: filtered,
      success: true
    };
  }

  static async addReview(newReview: NewReview): Promise<ApiResponse<Review>> {
    await delay(800);
    const review: Review = {
      id: Date.now().toString(),
      userId: 'current-user',
      createdAt: new Date().toISOString(),
      ...newReview
    };
    
    this.reviews.push(review);
    
    return {
      data: review,
      success: true,
      message: 'Review added successfully'
    };
  }

  static async getRestaurantsWithDiscount(): Promise<ApiResponse<Restaurant[]>> {
    await delay(600);
    const discountRestaurants = MOCK_RESTAURANTS.filter(r => r.hasDiscount);
    return {
      data: discountRestaurants,
      success: true
    };
  }

  static async getRestaurantsByCategory(category: string): Promise<ApiResponse<Restaurant[]>> {
    await delay(500);
    const filtered = MOCK_RESTAURANTS.filter(
      restaurant => restaurant.cuisine.toLowerCase() === category.toLowerCase()
    );
    return {
      data: filtered,
      success: true
    };
  }
}