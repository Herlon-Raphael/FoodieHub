import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
} from 'react-native';
import { FilterOptions, SortOption } from '../types';
import { useTheme } from '../contexts/ThemeContext';

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  currentFilter: FilterOptions;
  onApplyFilter: (filter: FilterOptions) => void;
  availableCuisines: string[];
}

export const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  onClose,
  currentFilter,
  onApplyFilter,
  availableCuisines,
}) => {
  const { colors } = useTheme();
  const [selectedCuisine, setSelectedCuisine] = useState(currentFilter.cuisine || 'all');
  const [selectedSort, setSelectedSort] = useState<SortOption>(currentFilter.sortBy);

  const sortOptions = [
    { value: 'rating' as SortOption, label: 'Melhor avaliado' },
    { value: 'reviews_high' as SortOption, label: 'Mais avaliações' },
    { value: 'reviews_low' as SortOption, label: 'Menos avaliações' },
    { value: 'name' as SortOption, label: 'Nome (A-Z)' },
  ];

  const handleApply = () => {
    onApplyFilter({
      cuisine: selectedCuisine === 'all' ? undefined : selectedCuisine,
      sortBy: selectedSort,
    });
    onClose();
  };

  const handleReset = () => {
    setSelectedCuisine('all');
    setSelectedSort('rating');
    onApplyFilter({ sortBy: 'rating' });
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={onClose}>
            <Text style={[styles.cancelButton, { color: colors.textSecondary }]}>
              Cancelar
            </Text>
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.text }]}>Filtrar e Ordenar</Text>
          <TouchableOpacity onPress={handleReset}>
            <Text style={[styles.resetButton, { color: colors.primary }]}>
              Limpar
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Tipo de Cozinha
            </Text>
            <View style={styles.optionsContainer}>
              <TouchableOpacity
                style={[
                  styles.option,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                  selectedCuisine === 'all' && { 
                    backgroundColor: colors.primary, 
                    borderColor: colors.primary 
                  }
                ]}
                onPress={() => setSelectedCuisine('all')}
              >
                <Text style={[
                  styles.optionText,
                  { color: colors.text },
                  selectedCuisine === 'all' && { color: 'white' }
                ]}>
                  Todos
                </Text>
              </TouchableOpacity>
              
              {availableCuisines.map((cuisine) => (
                <TouchableOpacity
                  key={cuisine}
                  style={[
                    styles.option,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                    selectedCuisine === cuisine && { 
                      backgroundColor: colors.primary, 
                      borderColor: colors.primary 
                    }
                  ]}
                  onPress={() => setSelectedCuisine(cuisine)}
                >
                  <Text style={[
                    styles.optionText,
                    { color: colors.text },
                    selectedCuisine === cuisine && { color: 'white' }
                  ]}>
                    {cuisine}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Ordenar por
            </Text>
            <View style={styles.sortContainer}>
              {sortOptions.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.sortOption,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                    selectedSort === option.value && { 
                      backgroundColor: colors.primary, 
                      borderColor: colors.primary 
                    }
                  ]}
                  onPress={() => setSelectedSort(option.value)}
                >
                  <Text style={[
                    styles.sortOptionText,
                    { color: colors.text },
                    selectedSort === option.value && { color: 'white' }
                  ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

        <TouchableOpacity
          style={[styles.applyButton, { backgroundColor: colors.primary }]}
          onPress={handleApply}
        >
          <Text style={styles.applyButtonText}>Aplicar Filtros</Text>
        </TouchableOpacity>
      </View>
    </Modal>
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
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  cancelButton: {
    fontSize: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  resetButton: {
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
    marginBottom: 8,
  },
  optionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  sortContainer: {
    gap: 8,
  },
  sortOption: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  sortOptionText: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  applyButton: {
    marginHorizontal: 20,
    marginBottom: 20,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  applyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});