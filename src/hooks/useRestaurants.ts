import { useState, useEffect } from 'react';
import { Restaurant, Review, FilterOptions } from '../types';
import { RestaurantService } from '../services/restaurantService';

export const useRestaurants = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await RestaurantService.getRestaurants();
      if (response.success) {
        setRestaurants(response.data);
      } else {
        setError(response.message || 'Failed to fetch restaurants');
      }
    } catch (err) {
      setError('Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  return { restaurants, loading, error, refetch: fetchRestaurants };
};

export const useRestaurantDetails = (restaurantId: string) => {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRestaurantDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [restaurantResponse, reviewsResponse] = await Promise.all([
        RestaurantService.getRestaurantById(restaurantId),
        RestaurantService.getReviewsByRestaurantId(restaurantId)
      ]);

      if (restaurantResponse.success && restaurantResponse.data) {
        setRestaurant(restaurantResponse.data);
      } else {
        setError('Restaurant not found');
      }

      if (reviewsResponse.success) {
        setReviews(reviewsResponse.data);
      }
    } catch (err) {
      setError('Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurantDetails();
  }, [restaurantId]);

  return { restaurant, reviews, loading, error, refetch: fetchRestaurantDetails };
};

export const useSearch = () => {
  const [results, setResults] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = async (query: string) => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await RestaurantService.searchRestaurants(query);
      if (response.success) {
        setResults(response.data);
      } else {
        setError(response.message || 'Search failed');
      }
    } catch (err) {
      setError('Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, error, search };
};

export const useRestaurantFilters = (restaurants: Restaurant[]) => {
  const [filteredRestaurants, setFilteredRestaurants] = useState<Restaurant[]>(restaurants);
  const [currentFilter, setCurrentFilter] = useState<FilterOptions>({ sortBy: 'rating' });

  const applyFilters = (filters: FilterOptions) => {
    let filtered = [...restaurants];

    if (filters.cuisine && filters.cuisine !== 'all') {
      filtered = filtered.filter(restaurant => 
        restaurant.cuisine.toLowerCase() === filters.cuisine?.toLowerCase()
      );
    }

    switch (filters.sortBy) {
      case 'rating':
        filtered.sort((a, b) => b.averageRating - a.averageRating);
        break;
      case 'reviews_high':
        filtered.sort((a, b) => b.totalReviews - a.totalReviews);
        break;
      case 'reviews_low':
        filtered.sort((a, b) => a.totalReviews - b.totalReviews);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    setFilteredRestaurants(filtered);
    setCurrentFilter(filters);
  };

  useEffect(() => {
    applyFilters(currentFilter);
  }, [restaurants]);

  return {
    filteredRestaurants,
    currentFilter,
    applyFilters,
  };
};