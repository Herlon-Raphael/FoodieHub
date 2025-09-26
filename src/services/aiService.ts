import { Restaurant, UserPreferences, AIRecommendation, Review } from '../types';

export class AIRecommendationService {
  private static userPreferences: UserPreferences = {
    favoriteCategories: [],
    recentlyViewed: [],
    averageRating: 4.0,
    preferredCuisines: []
  };

  static updateUserPreferences(restaurantId: string, restaurant: Restaurant, rating?: number) {
    this.userPreferences.recentlyViewed = [
      restaurantId,
      ...this.userPreferences.recentlyViewed.filter(id => id !== restaurantId)
    ].slice(0, 10);

    const cuisine = restaurant.cuisine;
    const existingIndex = this.userPreferences.preferredCuisines.findIndex(c => c === cuisine);
    
    if (existingIndex === -1) {
      this.userPreferences.preferredCuisines.push(cuisine);
    }

    if (rating && rating >= 4) {
      if (!this.userPreferences.favoriteCategories.includes(cuisine)) {
        this.userPreferences.favoriteCategories.push(cuisine);
      }
    }

    if (rating) {
      this.userPreferences.averageRating = 
        (this.userPreferences.averageRating + rating) / 2;
    }
  }

  static generateRecommendations(restaurants: Restaurant[], reviews: Review[]): AIRecommendation[] {
    const recommendations: AIRecommendation[] = [];

    restaurants.forEach(restaurant => {
      let confidence = 0;
      let reasons: string[] = [];

      if (this.userPreferences.preferredCuisines.includes(restaurant.cuisine)) {
        confidence += 0.3;
        reasons.push(`Por que você gosta de ${restaurant.cuisine.toLowerCase()}`);
      }

      if (this.userPreferences.favoriteCategories.includes(restaurant.cuisine)) {
        confidence += 0.4;
        reasons.push('Baseado nas suas avaliações anteriores');
      }

      const ratingDiff = Math.abs(restaurant.averageRating - this.userPreferences.averageRating);
      if (ratingDiff <= 0.5) {
        confidence += 0.2;
        reasons.push('Avaliação compatível com seu perfil');
      }

      const recentReviews = reviews.filter(r => 
        r.restaurantId === restaurant.id && 
        new Date(r.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      );
      
      if (recentReviews.length > 0 && recentReviews.every(r => r.rating >= 4)) {
        confidence += 0.3;
        reasons.push('Avaliações recentes muito positivas');
      }

      if (restaurant.totalReviews > 100) {
        confidence += 0.1;
        reasons.push('Muito popular entre os usuários');
      }

      if (confidence >= 0.4 && reasons.length > 0) {
        recommendations.push({
          restaurant,
          reason: reasons[0], 
          confidence: Math.min(confidence, 1.0)
        });
      }
    });

    return recommendations
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 5);
  }

  static getUserPreferences(): UserPreferences {
    return this.userPreferences;
  }
}