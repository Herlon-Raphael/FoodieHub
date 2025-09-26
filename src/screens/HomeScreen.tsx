import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useRestaurantFilters, useRestaurants } from "../hooks/useRestaurants";
import { RestaurantCard } from "../components/RestaurantCard";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { ErrorMessage } from "../components/ErrorMessage";
import { DarkModeToggle } from "../components/DarkModeToggle";
import { FilterModal } from "../components/FilterModal";
import { Restaurant, AIRecommendation } from "../types";
import { useTheme } from "../contexts/ThemeContext";
import { AIRecommendationService } from "../services/aiService";
import { RestaurantService } from "../services/restaurantService";
import { CategoryService, Category } from "../services/categoryService";

interface HomeScreenProps {
  onRestaurantPress: (restaurantId: string) => void;
  onSearchPress: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onRestaurantPress,
  onSearchPress,
}) => {
  const { colors } = useTheme();
  const { restaurants, loading, error, refetch } = useRestaurants();
  const { filteredRestaurants, currentFilter, applyFilters } =
    useRestaurantFilters(restaurants);

  const [showFilters, setShowFilters] = useState(false);
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>(
    []
  );
  const [allReviews, setAllReviews] = useState<any[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [popularSearches, setPopularSearches] = useState<any[]>([]);

  useEffect(() => {
    const loadRecommendations = async () => {
      if (restaurants.length > 0) {
        const reviewPromises = restaurants.map((r) =>
          RestaurantService.getReviewsByRestaurantId(r.id)
        );
        const reviewResponses = await Promise.all(reviewPromises);
        const reviews = reviewResponses.flatMap((r) => r.data);
        setAllReviews(reviews);

        const recs = AIRecommendationService.generateRecommendations(
          restaurants,
          reviews
        );
        setRecommendations(recs);

        const availableCuisines = Array.from(
          new Set(restaurants.map((r) => r.cuisine))
        );
        const mainCategories =
          CategoryService.getMainCategories(availableCuisines);
        setCategories(mainCategories);

        const searches = CategoryService.getPopularSearches();
        setPopularSearches(searches);
      }
    };

    loadRecommendations();
  }, [restaurants]);

  const handleCategoryPress = (cuisine: string) => {
    applyFilters({ cuisine, sortBy: "rating" });
  };

  const handleRestaurantPress = (restaurantId: string) => {
    const restaurant = restaurants.find((r) => r.id === restaurantId);
    if (restaurant) {
      AIRecommendationService.updateUserPreferences(restaurantId, restaurant);
    }
    onRestaurantPress(restaurantId);
  };

  const availableCuisines = Array.from(
    new Set(restaurants.map((r) => r.cuisine))
  );

  const renderRestaurant = ({ item }: { item: Restaurant }) => (
    <RestaurantCard
      restaurant={item}
      onPress={() => handleRestaurantPress(item.id)}
    />
  );

  const renderRecommendation = ({ item }: { item: AIRecommendation }) => (
    <View
      style={[styles.recommendationCard, { backgroundColor: colors.surface }]}
    >
      <RestaurantCard
        restaurant={item.restaurant}
        onPress={() => handleRestaurantPress(item.restaurant.id)}
      />
      <View style={styles.recommendationBadge}>
        <Text style={styles.recommendationText}>🎯 {item.reason}</Text>
      </View>
    </View>
  );

  if (loading && restaurants.length === 0) {
    return <LoadingSpinner message="Carregando restaurantes..." />;
  }

  if (error && restaurants.length === 0) {
    return <ErrorMessage message={error} />;
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.surface }]}>
        <View style={styles.headerContent}>
          <Text style={[styles.greeting, { color: colors.text }]}>Olá! 👋</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Descubra os melhores restaurantes
          </Text>
        </View>
        <View style={styles.headerButtons}>
          <TouchableOpacity style={styles.searchButton} onPress={onSearchPress}>
            <Text style={styles.searchIcon}>🔍</Text>
          </TouchableOpacity>
          <DarkModeToggle />
        </View>
      </View>

      <FlatList
        data={[]}
        renderItem={() => null}
        ListHeaderComponent={() => (
          <>
            {recommendations.length > 0 && (
              <View
                style={[styles.section, { backgroundColor: colors.surface }]}
              >
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  🎯 Recomendações Mágicas
                </Text>
                <Text
                  style={[
                    styles.sectionSubtitle,
                    { color: colors.textSecondary },
                  ]}
                >
                  Baseado no seu perfil
                </Text>
                <FlatList
                  data={recommendations}
                  renderItem={renderRecommendation}
                  keyExtractor={(item) => item.restaurant.id}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalList}
                />
              </View>
            )}

            {popularSearches.length > 0 && (
              <View
                style={[styles.section, { backgroundColor: colors.surface }]}
              >
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  🔥 Pesquisas Populares
                </Text>
                <FlatList
                  data={popularSearches}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={[
                        styles.searchItem,
                        { backgroundColor: colors.background },
                      ]}
                      onPress={() =>
                        item.cuisine && handleCategoryPress(item.cuisine)
                      }
                    >
                      <Text style={styles.searchEmoji}>{item.emoji}</Text>
                      <Text style={[styles.searchText, { color: colors.text }]}>
                        {item.title}
                      </Text>
                    </TouchableOpacity>
                  )}
                  keyExtractor={(item) => item.id}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalList}
                />
              </View>
            )}

            {categories.length > 0 && (
              <View
                style={[styles.section, { backgroundColor: colors.surface }]}
              >
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Explore por categoria
                </Text>
                <FlatList
                  data={categories}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={[
                        styles.categoryItem,
                        { backgroundColor: colors.background },
                      ]}
                      onPress={() => handleCategoryPress(item.cuisine)}
                    >
                      <Text style={styles.categoryEmoji}>{item.emoji}</Text>
                      <Text
                        style={[styles.categoryText, { color: colors.text }]}
                      >
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  )}
                  keyExtractor={(item) => item.id}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalList}
                />
              </View>
            )}

            <View
              style={[
                styles.restaurantsHeader,
                { backgroundColor: colors.surface },
              ]}
            >
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Restaurantes próximos
              </Text>
              <TouchableOpacity
                style={styles.filterButton}
                onPress={() => setShowFilters(true)}
              >
                <Text style={styles.filterIcon}>⚙️</Text>
                <Text style={[styles.filterText, { color: colors.primary }]}>
                  Filtrar
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}
        ListFooterComponent={() => (
          <FlatList
            data={filteredRestaurants}
            renderItem={renderRestaurant}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.listContainer}
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={refetch}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      <FilterModal
        visible={showFilters}
        onClose={() => setShowFilters(false)}
        currentFilter={currentFilter}
        onApplyFilter={applyFilters}
        availableCuisines={availableCuisines}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerContent: {
    flex: 1,
  },
  headerButtons: {
    flexDirection: "row",
    alignItems: "center",
  },
  greeting: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
  },
  searchButton: {
    backgroundColor: "#EA1D2C",
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  searchIcon: {
    fontSize: 18,
  },
  section: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    marginBottom: 16,
  },
  horizontalList: {
    paddingLeft: 20,
  },
  recommendationCard: {
    width: 280,
    marginRight: 16,
    borderRadius: 12,
    overflow: "hidden",
  },
  recommendationBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "rgba(234, 29, 44, 0.9)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  recommendationText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
  searchItem: {
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 12,
    minWidth: 100,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchEmoji: {
    fontSize: 20,
    marginBottom: 4,
  },
  searchText: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  categoryItem: {
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 12,
    minWidth: 100,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  categoryEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  restaurantsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginTop: 8,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "rgba(234, 29, 44, 0.1)",
  },
  filterIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  filterText: {
    fontSize: 14,
    fontWeight: "600",
  },
  listContainer: {
    paddingBottom: 20,
  },
});
