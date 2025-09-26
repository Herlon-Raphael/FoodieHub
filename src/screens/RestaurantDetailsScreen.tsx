import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';
import { useRestaurantDetails } from '../hooks/useRestaurants';
import { ReviewCard } from '../components/ReviewCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { formatRating, generateStars } from '../utils/helpers';

interface RestaurantDetailsScreenProps {
  restaurantId: string;
  onWriteReviewPress: (restaurantId: string) => void;
  onBackPress: () => void;
}

export const RestaurantDetailsScreen: React.FC<RestaurantDetailsScreenProps> = ({
  restaurantId,
  onWriteReviewPress,
  onBackPress,
}) => {
  const { restaurant, reviews, loading, error } = useRestaurantDetails(restaurantId);

  const handleCallPress = () => {
    if (restaurant?.phone) {
      Linking.openURL(`tel:${restaurant.phone}`);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Carregando detalhes do restaurante..." />;
  }

  if (error || !restaurant) {
    return <ErrorMessage message={error || 'Restaurante não encontrado'} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
          <Text style={styles.backButtonText}>← Voltar</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.writeReviewButton} 
          onPress={() => onWriteReviewPress(restaurant.id)}
        >
          <Text style={styles.writeReviewButtonText}>Avaliar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Image
          source={{ uri: restaurant.image || 'https://via.placeholder.com/400x250' }}
          style={styles.image}
          resizeMode="cover"
        />
        
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{restaurant.name}</Text>
          <Text style={styles.cuisine}>{restaurant.cuisine}</Text>
          
          <View style={styles.ratingContainer}>
            <Text style={styles.stars}>{generateStars(restaurant.averageRating)}</Text>
            <Text style={styles.ratingText}>
              {formatRating(restaurant.averageRating)} ({restaurant.totalReviews} avaliações)
            </Text>
          </View>
          
          <Text style={styles.description}>{restaurant.description}</Text>
          
          <View style={styles.contactInfo}>
            <Text style={styles.address}>📍 {restaurant.address}</Text>
            {restaurant.phone && (
              <TouchableOpacity onPress={handleCallPress}>
                <Text style={styles.phone}>📞 {restaurant.phone}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.reviewsSection}>
          <Text style={styles.reviewsTitle}>Avaliações ({reviews.length})</Text>
          {reviews.length === 0 ? (
            <View style={styles.noReviews}>
              <Text style={styles.noReviewsText}>Ainda não há avaliações</Text>
              <Text style={styles.noReviewsSubtext}>Seja o primeiro a avaliar!</Text>
            </View>
          ) : (
            reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    paddingVertical: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#EA1D2C',
    fontWeight: '600',
  },
  writeReviewButton: {
    backgroundColor: '#EA1D2C',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  writeReviewButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  content: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 250,
  },
  infoContainer: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 16,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  cuisine: {
    fontSize: 18,
    color: '#FF6B6B',
    fontWeight: '600',
    marginBottom: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  stars: {
    fontSize: 18,
    color: '#FFD700',
    marginRight: 8,
  },
  ratingText: {
    fontSize: 16,
    color: '#666',
  },
  description: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
    marginBottom: 20,
  },
  contactInfo: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 16,
  },
  address: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  phone: {
    fontSize: 16,
    color: '#EA1D2C',
    fontWeight: '500',
  },
  reviewsSection: {
    marginBottom: 20,
  },
  reviewsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  noReviews: {
    backgroundColor: 'white',
    padding: 40,
    alignItems: 'center',
    marginTop: 1,
  },
  noReviewsText: {
    fontSize: 18,
    color: '#666',
    fontWeight: '500',
    marginBottom: 8,
  },
  noReviewsSubtext: {
    fontSize: 14,
    color: '#999',
  },
});