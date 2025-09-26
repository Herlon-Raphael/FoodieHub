import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider } from './src/contexts/ThemeContext';
import { SplashScreen } from './src/screens/SplashScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { RestaurantDetailsScreen } from './src/screens/RestaurantDetailsScreen';
import { WriteReviewScreen } from './src/screens/WriteReviewScreen';
import { SearchScreen } from './src/screens/SearchScreen';

type Screen = 'Home' | 'RestaurantDetails' | 'WriteReview' | 'Search';

interface NavigationState {
  currentScreen: Screen;
  restaurantId?: string;
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [navigation, setNavigation] = useState<NavigationState>({
    currentScreen: 'Home'
  });

  const navigateToRestaurantDetails = (restaurantId: string) => {
    setNavigation({
      currentScreen: 'RestaurantDetails',
      restaurantId
    });
  };

  const navigateToWriteReview = (restaurantId: string) => {
    setNavigation({
      currentScreen: 'WriteReview',
      restaurantId
    });
  };

  const navigateToSearch = () => {
    setNavigation({
      currentScreen: 'Search'
    });
  };

  const navigateHome = () => {
    setNavigation({
      currentScreen: 'Home'
    });
  };

  const navigateBack = () => {
    if (navigation.currentScreen === 'WriteReview') {
      setNavigation({
        currentScreen: 'RestaurantDetails',
        restaurantId: navigation.restaurantId
      });
    } else {
      navigateHome();
    }
  };

  const handleReviewSubmitted = () => {
    if (navigation.restaurantId) {
      setNavigation({
        currentScreen: 'RestaurantDetails',
        restaurantId: navigation.restaurantId
      });
    } else {
      navigateHome();
    }
  };

  const renderCurrentScreen = () => {
    switch (navigation.currentScreen) {
      case 'Home':
        return (
          <HomeScreen
            onRestaurantPress={navigateToRestaurantDetails}
            onSearchPress={navigateToSearch}
          />
        );
      
      case 'RestaurantDetails':
        return navigation.restaurantId ? (
          <RestaurantDetailsScreen
            restaurantId={navigation.restaurantId}
            onWriteReviewPress={navigateToWriteReview}
            onBackPress={navigateHome}
          />
        ) : null;
      
      case 'WriteReview':
        return navigation.restaurantId ? (
          <WriteReviewScreen
            restaurantId={navigation.restaurantId}
            onBackPress={navigateBack}
            onReviewSubmitted={handleReviewSubmitted}
          />
        ) : null;
      
      case 'Search':
        return (
          <SearchScreen
            onRestaurantPress={navigateToRestaurantDetails}
            onBackPress={navigateHome}
          />
        );
      
      default:
        return (
          <HomeScreen
            onRestaurantPress={navigateToRestaurantDetails}
            onSearchPress={navigateToSearch}
          />
        );
    }
  };

  if (showSplash) {
    return (
      <SafeAreaProvider>
        <ThemeProvider>
          <SplashScreen onFinish={() => setShowSplash(false)} />
          <StatusBar style="light" />
        </ThemeProvider>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <SafeAreaView style={styles.container}>
          {renderCurrentScreen()}
          <StatusBar style="auto" />
        </SafeAreaView>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
});
