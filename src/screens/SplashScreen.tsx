import React, { useEffect, useMemo, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  Easing,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

interface SplashScreenProps {
  onFinish: () => void;
}

const { width, height } = Dimensions.get('window');

const FOOD_ITEMS = [
  { emoji: '🍕', startX: -50, y: height * 0.25, duration: 2200, fromLeft: true },
  { emoji: '🍔', startX: width + 50, y: height * 0.35, duration: 2000, fromLeft: false },
  { emoji: '🍜', startX: -50, y: height * 0.45, duration: 2500, fromLeft: true },
  { emoji: '🌮', startX: width + 50, y: height * 0.55, duration: 2300, fromLeft: false },
  { emoji: '🍱', startX: -50, y: height * 0.65, duration: 2100, fromLeft: true },
];

const TOTAL_DURATION = 3500; 

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const { colors } = useTheme();

  const containerOpacity = useRef(new Animated.Value(1)).current;

  const titleScale = useRef(new Animated.Value(0.3)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;

  const foodAnimations = useMemo(() => {
    return FOOD_ITEMS.map(() => ({
      progress: new Animated.Value(0), 
    }));
  }, []);

  useEffect(() => {
    const titleAnimation = Animated.parallel([
      Animated.timing(titleScale, {
        toValue: 1,
        duration: 800,
        easing: Easing.back(1),
        useNativeDriver: true,
      }),
      Animated.timing(titleOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]);

    const subtitleAnimation = Animated.timing(subtitleOpacity, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    });

    const foodItemsAnimation = Animated.stagger(
      150, 
      foodAnimations.map((anim, index) => {
        return Animated.timing(anim.progress, {
          toValue: 1,
          duration: FOOD_ITEMS[index].duration,
          easing: Easing.linear,
          useNativeDriver: true,
        });
      })
    );

    const fadeOutAnimation = Animated.timing(containerOpacity, {
      toValue: 0,
      duration: 400,
      useNativeDriver: true,
    });

    Animated.sequence([
      titleAnimation,
      subtitleAnimation,
      foodItemsAnimation,
    ]).start();
    
    const timer = setTimeout(() => {
      fadeOutAnimation.start(() => onFinish());
    }, TOTAL_DURATION);


    return () => clearTimeout(timer);
  }, []);

  return (
    <Animated.View style={[styles.container, { backgroundColor: colors.primary, opacity: containerOpacity }]}>
      {foodAnimations.map((anim, index) => {
        const { startX, y, fromLeft } = FOOD_ITEMS[index];
        const endX = fromLeft ? width + 50 : -50;

        const translateX = anim.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [startX, endX],
        });

        const rotate = anim.progress.interpolate({
          inputRange: [0, 1],
          outputRange: fromLeft ? ['0deg', '360deg'] : ['0deg', '-360deg'],
        });
        
        const opacity = anim.progress.interpolate({
            inputRange: [0, 0.1, 0.9, 1],
            outputRange: [0, 1, 1, 0],
        });

        return (
          <Animated.View
            key={index}
            style={[
              styles.foodItem,
              {
                top: y,
                opacity: opacity,
                transform: [
                  { translateX: translateX },
                  { rotate: rotate },
                ],
              },
            ]}
          >
            <Text style={styles.foodEmoji}>{FOOD_ITEMS[index].emoji}</Text>
          </Animated.View>
        );
      })}

      <View style={styles.titleContainer}>
        <Animated.View
          style={{
            transform: [{ scale: titleScale }],
            opacity: titleOpacity,
          }}
        >
          <Text style={[styles.appName, { color: colors.surface }]}>
            FoodieHub
          </Text>
          <Text style={[styles.tagline, { color: colors.surface }]}>
            🍽️ Sua mesa, sua escolha! ✨
          </Text>
        </Animated.View>
        
        <Animated.View style={{ opacity: subtitleOpacity }}>
          <Text style={[styles.subtitle, { color: colors.surface }]}>
            Descobrindo sabores incríveis...
          </Text>
        </Animated.View>
      </View>

      <View style={styles.loadingContainer}>
        <View style={styles.loadingDots}>
          <LoadingDot delay={0} color={colors.surface} />
          <LoadingDot delay={200} color={colors.surface} />
          <LoadingDot delay={400} color={colors.surface} />
        </View>
      </View>
    </Animated.View>
  );
};

const LoadingDot: React.FC<{ delay: number; color: string }> = ({ delay, color }) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.sequence([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 600,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0.3,
        duration: 600,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ]);

    const loop = Animated.loop(animation);
    const timer = setTimeout(() => loop.start(), delay);
    
    return () => {
        clearTimeout(timer);
        loop.stop();
    }
  }, []);

  return (
    <Animated.View style={[styles.dot, { backgroundColor: color, opacity }]} />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  foodItem: {
    position: 'absolute',
  },
  foodEmoji: {
    fontSize: 32,
  },
  titleContainer: {
    alignItems: 'center',
    zIndex: 10,
    backgroundColor: 'transparent',
  },
  appName: {
    fontSize: 48,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  tagline: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '500',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  loadingContainer: {
    position: 'absolute',
    bottom: 80,
    alignItems: 'center',
  },
  loadingDots: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
});