import React, { useEffect, useState } from 'react';
import { Animated, ImageBackground, StyleSheet, View } from 'react-native';
import { ScreenContainer } from '@/components';
import { Box, RText, Space } from '@/components/ui-kit';
import { useNavFunc } from '@/navigation/useNavFunc';
import { EnglishLevel, MathLevel, VietnameseLevel } from '@/types';
import GameTopOverlay from '@/components/game/GameTopOverlay';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomBar from '@/navigation/BottomBar';

type Params = {
  level?: MathLevel | VietnameseLevel | EnglishLevel | string;
  subject?: 'Math' | 'Vietnamese' | 'English';
};

const GameModePicker = () => {
  const { route, navigate } = useNavFunc();
  const params = route.params as Params | undefined;
  const level = params?.level as MathLevel | VietnameseLevel | EnglishLevel | undefined;
  const insets = useSafeAreaInsets();

  const go = (mode: 'neon' | 'stars') => {
    navigate('Game', {
      level,
      subject: params?.subject || 'Math',
      gameMode: mode,
    });
  };

  const handleBack = () => {
    navigate('Tabs', { screen: 'Home' });
  };

  const neonThumb = require('../assets/png/neonDefenderImg2.png');
  const starsThumb = require('../assets/png/starHarvestImg2.png');

  const [bounceAnim] = useState(new Animated.Value(0));
  const [neonScale] = useState(new Animated.Value(1));
  const [starsScale] = useState(new Animated.Value(1));

  const translateY = bounceAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -10],
  });
  useEffect(() => {
    const bounce = Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(bounceAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
      ])
    );
    bounce.start();
    return () => bounce.stop();
  }, [bounceAnim]);
  return (
    <ScreenContainer>
      <ImageBackground
        source={require('@/assets/png/bg.png')}
        resizeMode="cover"
        style={styles.backgroundOverlay}
      />
      <GameTopOverlay
        top={insets.top + 8}
        onBack={handleBack}
        title={params?.subject || 'Math'}
        readingVoice={true}
        readingText="Chọn chế độ chơi"
        backButton={true}
      />
      <Animated.View style={{ transform: [{ translateY }] }}>
        <RText type="h2" fontWeight="bold" color="black" align="center" style={{ marginTop: 50 }}>
          Chọn chế độ chơi
        </RText>
      </Animated.View>
      <Box flex={1} alignItems="center" justifyContent="center" padding="5x" gap="3x">
        <Space size="2x" />
        <View style={styles.column}>
          <Animated.View style={[styles.col, { transform: [{ scale: neonScale }] }]}>
            <Box
              onPress={() => go('neon')}
              onPressIn={() => Animated.spring(neonScale, { toValue: 0.96, useNativeDriver: true }).start()}
              onPressOut={() => Animated.spring(neonScale, { toValue: 1, useNativeDriver: true }).start()}
              coverProps={{ source: neonThumb, resizeMode: 'contain' }}
              flex={1}
              fullHeight
              style={styles.cardInner}
            />
          </Animated.View>
          <Space size="4x" />
          <Animated.View style={[styles.col, { transform: [{ scale: starsScale }] }]}>
            <Box
              onPress={() => go('stars')}
              onPressIn={() => Animated.spring(starsScale, { toValue: 0.96, useNativeDriver: true }).start()}
              onPressOut={() => Animated.spring(starsScale, { toValue: 1, useNativeDriver: true }).start()}
              coverProps={{ source: starsThumb, resizeMode: 'contain' }}
              flex={1}
              fullHeight
              style={styles.cardInner}
            />
          </Animated.View>
        </View>
      </Box>
      <BottomBar />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  backgroundOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFDF5',
    zIndex: 0,
  },

  column: {
    width: '100%',
    flex: 1,
    alignItems: 'center',
  },

  col: {
    width: '100%',
    aspectRatio: 1.5,
  },

  cardInner: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
    overflow: 'hidden',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },

  cardTitle: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    color: 'white',
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
});

export default GameModePicker;


