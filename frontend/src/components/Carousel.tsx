import { Icon } from '@/components/ui-kit';
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  Dimensions,
  StyleSheet,
  Platform,
  PanResponder,
} from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const CARD_WIDTH = 600;
const CARD_HEIGHT = 380;
const SPACING = 200;

const movies = [
  {
    id: 1,
    title: "Eternals",
    description: "In 6050 BC, ten Eternals—Ajak, Sersi, Ikaris, Kingo, Sprite, Phastos, Makkari, Druig, Gilgamesh...",
    image: "https://carousel-slider.uiinitiative.com/images/thor-ragnarok.jpg"
  },
  {
    id: 2,
    title: "Guardians Of The Galaxy",
    description: "A group of intergalactic criminals must pull together to stop a fanatical warrior with plans to purge the universe.",
    image: "https://carousel-slider.uiinitiative.com/images/suicide-squad.jpg"
  },
  {
    id: 3,
    title: "Justice League",
    description: "Determined to ensure Superman's ultimate sacrifice was not in vain, Bruce Wayne aligns forces with Diana Prince with plans to recruit a team...",
    image: "https://carousel-slider.uiinitiative.com/images/justice-league.jpg"
  },
  {
    id: 4,
    title: "Spider-Man: Far From Home",
    description: "Following the events of Avengers: Endgame (2019), Spider-Man must step up to take on new threats in a world that has changed forever.",
    image: "https://carousel-slider.uiinitiative.com/images/dr-strange.jpg"
  },
  {
    id: 5,
    title: "Black Panther",
    description: "T'Challa, heir to the hidden but advanced kingdom of Wakanda, must step forward to lead his people into a new future.",
    image: "https://carousel-slider.uiinitiative.com/images/thor-ragnarok.jpg"
  },
  {
    id: 6,
    title: "Doctor Strange",
    description: "A former neurosurgeon embarks on a journey of healing only to be drawn into the world of the mystic arts.",
    image: "https://carousel-slider.uiinitiative.com/images/guardians-of-the-galaxy.jpg"
  }
];

const LoopedCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(movies.length);
  const animatedValue = useRef(new Animated.Value(movies.length)).current;
  const autoPlayRef = useRef(null);
  const extendedMovies = [...movies, ...movies, ...movies];
  const offset = movies.length;


  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, [currentIndex]);

  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlayRef.current = setTimeout(() => {
      handleNext();
    }, 4000);
  };

  const stopAutoPlay = () => {
    if (autoPlayRef.current) {
      clearTimeout(autoPlayRef.current);
    }
  };

  const animateToIndex = (index) => {
    Animated.spring(animatedValue, {
      toValue: index,
      useNativeDriver: true,
      friction: 8,
      tension: 40,
    }).start();
  };

  const handleNext = () => {
    let nextIndex = currentIndex + 1;
    if (nextIndex >= offset + movies.length) {
      nextIndex = offset;
      animatedValue.setValue(nextIndex - 1);
    }
    setCurrentIndex(nextIndex);
    animateToIndex(nextIndex);
  };

  const handlePrev = () => {
    let prevIndex = currentIndex - 1;
    if (prevIndex < offset) {
      prevIndex = offset + movies.length - 1;
      animatedValue.setValue(prevIndex + 1);
    }
    setCurrentIndex(prevIndex);
    animateToIndex(prevIndex);
  };


  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (_, gesture) => {
      animatedValue.setValue(currentIndex - gesture.dx / 300);
    },
    onPanResponderRelease: (_, gesture) => {
      const step = Math.round(gesture.dx / 300);
  
      if (step !== 0) {
        let targetIndex = currentIndex - step;
        if (targetIndex >= offset + movies.length) {
          targetIndex = offset + (targetIndex - (offset + movies.length)) % movies.length;
          animatedValue.setValue(targetIndex - 1); 
        } else if (targetIndex < offset) {
          targetIndex = offset + ((targetIndex - offset + movies.length) % movies.length);
          animatedValue.setValue(targetIndex + 1);
        }
  
        setCurrentIndex(targetIndex);
        animateToIndex(targetIndex);
      } else {
        animateToIndex(currentIndex);
      }
    },
  })


  const handleDotPress = (index) => {
    const targetIndex = offset + index;
    setCurrentIndex(targetIndex);
    animateToIndex(targetIndex);
    stopAutoPlay();
    startAutoPlay();
  };

  const getDotIndex = () => {
    return currentIndex % movies.length;
  };


  const renderCard = (movie, index) => {
    const inputRange = [index - 3, index - 2, index - 1, index, index + 1, index + 2, index + 3];

    const scale = animatedValue.interpolate({
      inputRange,
      outputRange: [0, 0.55, 0.7, 1, 0.7, 0.55, 0],
      extrapolate: 'clamp',
    });

    const translateX = animatedValue.interpolate({
      inputRange,
      outputRange: [SPACING * 3, SPACING * 2, SPACING, 0, -SPACING, -SPACING * 2, -SPACING * 3],
      extrapolate: 'clamp',
    });

    const opacity = animatedValue.interpolate({
      inputRange,
      outputRange: [0.1, 0.8, 0.9, 1, 0.9, 0.8, 0.1],
      extrapolate: 'clamp',
    });
    const distance = Math.abs(currentIndex - index);

    let zIndexValue;
    if (distance === 0) {
      zIndexValue = 999;
    } else if (distance === 1) {
      zIndexValue = 998;
    } else {
      zIndexValue = 997;
    }

    return (
      <Animated.View
        key={`${movie.id}-${index}`}
        style={[
          styles.cardContainer,
          {
            transform: [
              { translateX },
              { scale },
              { perspective: 1000 },
            ],
            opacity,
            zIndex: zIndexValue,
  
          },
        ]}
      >
        <View style={styles.card}>
          <Image
            source={{ uri: movie.image }}
            style={styles.cardImage}
            resizeMode="cover"
          />
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle} numberOfLines={2}>
              {movie.title}
            </Text>
            <Text style={styles.cardDescription} numberOfLines={3}>
              {movie.description}
            </Text>
          </View>
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Carousel */}
      <View style={styles.carouselContainer} {...panResponder.panHandlers}>
        {extendedMovies.map((movie, index) => renderCard(movie, index))}
      </View>

      {/* Navigation Buttons */}
      <TouchableOpacity
        style={[styles.navButton, styles.navButtonLeft]}
        onPress={handlePrev}
        activeOpacity={0.7}
      >
        <Icon name='chevron-left' color='white' size={30} />
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.navButton, styles.navButtonRight]}
        onPress={handleNext}
        activeOpacity={0.7}
      >
        <Icon name='chevron-right' color='white' size={30} />
      </TouchableOpacity>

      {/* Dots Indicator */}
      <View style={styles.dotsContainer}>
        {movies.map((_, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handleDotPress(index)}
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.dot,
                getDotIndex() === index ? styles.dotActive : styles.dotInactive,
              ]}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  carouselContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent:'center',
    overflow: 'hidden',
  },
  cardContainer: {
    position: 'absolute',
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#1e293b',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#d1d5db',
    lineHeight: 20,
  },
  navButton: {
    position: 'absolute',
    top: '50%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navButtonLeft: {
    left: 20,
    marginTop: -25,
  },
  navButtonRight: {
    right: 20,
    marginTop: -25,
  },
  navButtonText: {
    fontSize: 40,
    color: '#ffffff',
    fontWeight: '300',
  },
  dotsContainer: {
    position: 'absolute',
    bottom: 40,
    flexDirection: 'row',
    alignSelf: 'center',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    width: 8,
    backgroundColor: '#ffffff',
  },
  dotInactive: {
    width: 8,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
});

export default LoopedCarousel;