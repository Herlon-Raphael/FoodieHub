import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useSearch } from '../hooks/useRestaurants';
import { RestaurantCard } from '../components/RestaurantCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Restaurant, PredefinedSearch } from '../types';
import { useTheme } from '../contexts/ThemeContext';
import { RestaurantService } from '../services/restaurantService';

interface SearchScreenProps {
  onRestaurantPress: (restaurantId: string) => void;
  onBackPress: () => void;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({
  onRestaurantPress,
  onBackPress,
}) => {
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [discountRestaurants, setDiscountRestaurants] = useState<Restaurant[]>([]);
  const { results, loading, search } = useSearch();

  const predefinedSearches: PredefinedSearch[] = [
    {
      id: '1',
      title: 'Comida Italiana',
      subtitle: 'Pizzas e massas',
      type: 'category',
      category: 'Italiana',
      emoji: '🍕'
    },
    {
      id: '2',
      title: 'Sushi e Japonesa',
      subtitle: 'Culinária oriental',
      type: 'category',
      category: 'Japonesa',
      emoji: '🍣'
    },
    {
      id: '3',
      title: 'Hambúrgueres',
      subtitle: 'Fast food gourmet',
      type: 'category',
      category: 'Hambúrguer',
      emoji: '🍔'
    },
    {
      id: '4',
      title: 'Restaurantes com Desconto',
      subtitle: 'Promoções especiais',
      type: 'discount',
      emoji: '🏷️'
    },
    {
      id: '5',
      title: 'Comida Brasileira',
      subtitle: 'Sabores tradicionais',
      type: 'category',
      category: 'Brasileira',
      emoji: '🥘'
    },
    {
      id: '6',
      title: 'Mais Bem Avaliados',
      subtitle: 'Top avaliações',
      type: 'recent',
      query: 'melhor avaliado',
      emoji: '⭐'
    }
  ];

  useEffect(() => {
    loadDiscountRestaurants();
  }, []);

  const loadDiscountRestaurants = async () => {
    try {
      const response = await RestaurantService.getRestaurantsWithDiscount();
      if (response.success) {
        setDiscountRestaurants(response.data);
      }
    } catch (error) {
      console.log('Erro ao carregar restaurantes com desconto:', error);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      search(query.trim());
    }
  };

  const handlePredefinedSearch = async (item: PredefinedSearch) => {
    if (item.type === 'category' && item.category) {
      try {
        const response = await RestaurantService.getRestaurantsByCategory(item.category);
        if (response.success) {
          setSearchQuery(item.category);
          search(item.category); 
        }
      } catch (error) {
        console.log('Erro na busca por categoria:', error);
      }
    } else if (item.type === 'discount') {
      setSearchQuery('Restaurantes com desconto');
    } else if (item.query) {
      handleSearch(item.query);
    }
  };

  const renderRestaurant = ({ item }: { item: Restaurant }) => (
    <RestaurantCard
      restaurant={item}
      onPress={() => onRestaurantPress(item.id)}
    />
  );

  const renderEmptyState = () => {
    if (loading) {
      return <LoadingSpinner message="Buscando..." />;
    }

    if (searchQuery && results.length === 0) {
      return (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateEmoji}>🔍</Text>
          <Text style={styles.emptyStateText}>Nenhum restaurante encontrado</Text>
          <Text style={styles.emptyStateSubtext}>
            Tente buscar por um nome diferente ou tipo de cozinha
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.emptyState}>
        <Text style={styles.emptyStateEmoji}>🍽️</Text>
        <Text style={styles.emptyStateText}>Buscar restaurantes</Text>
        <Text style={styles.emptyStateSubtext}>
          Digite o nome de um restaurante ou tipo de cozinha para começar
        </Text>
      </View>
    );
  };

  const renderPredefinedSearch = ({ item }: { item: PredefinedSearch }) => (
    <TouchableOpacity
      style={[styles.predefinedItem, { backgroundColor: colors.surface }]}
      onPress={() => handlePredefinedSearch(item)}
    >
      <View style={styles.predefinedIcon}>
        <Text style={styles.predefinedEmoji}>{item.emoji}</Text>
      </View>
      <View style={styles.predefinedContent}>
        <Text style={[styles.predefinedTitle, { color: colors.text }]}>{item.title}</Text>
        {item.subtitle && (
          <Text style={[styles.predefinedSubtitle, { color: colors.textSecondary }]}>
            {item.subtitle}
          </Text>
        )}
      </View>
      <Text style={[styles.predefinedArrow, { color: colors.textSecondary }]}>→</Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
          <Text style={[styles.backButtonText, { color: colors.primary }]}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>Buscar Restaurantes</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={[styles.searchContainer, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TextInput
          style={[styles.searchInput, { backgroundColor: colors.background, color: colors.text }]}
          value={searchQuery}
          onChangeText={handleSearch}
          placeholder="Busque restaurantes ou tipo de cozinha..."
          placeholderTextColor={colors.textSecondary}
          autoFocus
          returnKeyType="search"
        />
      </View>

      {searchQuery === '' ? (
        <FlatList
          data={[]}
          renderItem={() => null}
          ListHeaderComponent={() => (
            <>
              <View style={[styles.section, { backgroundColor: colors.surface }]}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Buscas Rápidas
                </Text>
                <FlatList
                  data={predefinedSearches}
                  renderItem={renderPredefinedSearch}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                />
              </View>

              {discountRestaurants.length > 0 && (
                <View style={[styles.section, { backgroundColor: colors.surface }]}>
                  <Text style={[styles.sectionTitle, { color: colors.text }]}>
                    🏷️ Restaurantes com Desconto
                  </Text>
                  <FlatList
                    data={discountRestaurants}
                    renderItem={renderRestaurant}
                    keyExtractor={(item) => item.id}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.horizontalList}
                  />
                </View>
              )}
            </>
          )}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <FlatList
          data={results}
          renderItem={renderRestaurant}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            styles.listContainer,
            results.length === 0 && styles.emptyContainer
          ]}
          ListEmptyComponent={renderEmptyState}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  backButton: {
    paddingVertical: 8,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 60,
  },
  searchContainer: {
    padding: 16,
    borderBottomWidth: 1,
  },
  searchInput: {
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    fontSize: 16,
  },
  section: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  predefinedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 4,
    borderRadius: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  predefinedIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(234, 29, 44, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  predefinedEmoji: {
    fontSize: 18,
  },
  predefinedContent: {
    flex: 1,
  },
  predefinedTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  predefinedSubtitle: {
    fontSize: 14,
  },
  predefinedArrow: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  horizontalList: {
    paddingLeft: 16,
  },
  listContainer: {
    paddingVertical: 8,
  },
  emptyContainer: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyStateEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateSubtext: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});