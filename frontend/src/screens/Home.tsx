import React, { useState, useEffect } from 'react';
import { StyleSheet, Animated, Pressable, ScrollView, ImageBackground } from 'react-native';
import { ScreenContainer } from '@/components';
import { Box, RText, Space, useConfigColors } from '@/components/ui-kit';
import { MathLevel, LevelConfig, VietnameseLevel } from '@/types';
import LocalStorage from '@/utils/LocalStorage';
import { useNavFunc } from '@/navigation/useNavFunc';
import { playButton } from '@/services/Sfx';

const LEVELS: LevelConfig[] = [
  {
    id: MathLevel.COUNTING,
    label: 'Level 1',
    description: 'Counting Fun! 🍎',
    subject: 'Math',
    color: '#34d399' // emerald-400
  },
  {
    id: MathLevel.ADD_10,
    label: 'Level 2',
    description: 'Adding up to 10 🖐️',
    subject: 'Math',
    color: '#60a5fa' // blue-400
  },
  {
    id: MathLevel.ADD_20,
    label: 'Level 3',
    description: 'Adding up to 20 🚀',
    subject: 'Math',
    color: '#a78bfa' // purple-400
  },
  {
    id: MathLevel.MIXED,
    label: 'Level 4',
    description: 'Plus and Minus ➕➖',
    subject: 'Math',
    color: '#fb923c' // orange-400
  },
  {
    id: VietnameseLevel.EASY,
    label: 'Level 1',
    description: 'Vietnamese - Easy ⭐️',
    subject: 'Vietnamese',
    color: '#65ea65'
  },
  {
    id: VietnameseLevel.MEDIUM,
    label: 'Level 2',
    description: 'Vietnamese - Medium ⭐️⭐️',
    subject: 'Vietnamese',
    color: '#ffc950'
  },
  {
    id: VietnameseLevel.HARD,
    label: 'Level 3',
    description: 'Vietnamese - Hard ⭐️⭐️⭐️',
    subject: 'Vietnamese',
    color: '#FF6961'
  },
];

const Home = () => {
  const { route, navigate } = useNavFunc();
  const params = route.params as { score?: number } | undefined;
  const [score, setScore] = useState<number>(params?.score || 0);
  const [bounceAnim] = useState(new Animated.Value(0));
  const colors = useConfigColors();

  // Initialize score from AsyncStorage or route params
  useEffect(() => {
    const loadScore = async () => {
      try {
        // If score comes from route params, use it; otherwise load from storage
        if (params?.score !== undefined) {
          setScore(params.score);
        } else {
          const saved = await LocalStorage.getItem('starMathScore');
          if (saved) {
            setScore(parseInt(saved, 10));
          }
        }
      } catch (error) {
        console.error('Error loading score:', error);
      }
    };
    loadScore();
  }, [params?.score]);

  // Persist score updates
  useEffect(() => {
    const saveScore = async () => {
      try {
        await LocalStorage.setItem('starMathScore', score.toString());
      } catch (error) {
        console.error('Error saving score:', error);
      }
    };
    saveScore();
  }, [score]);

  // Bounce animation for title
  useEffect(() => {
    const bounce = Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    bounce.start();
    return () => bounce.stop();
  }, [bounceAnim]);

  const translateY = bounceAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -10],
  });

  const handleLevelPress = (levelId: MathLevel | VietnameseLevel, subject: 'Math' | 'Vietnamese') => {
    playButton();
    navigate('GameModePicker', { level: levelId, subject: subject });
  };

  return (
    <>
      <ScreenContainer>
        <ImageBackground
          source={require('@/assets/png/dotBg.png')}
          resizeMode="repeat"
          style={styles.backgroundOverlay}
        />

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Box flex={1} padding="4x" style={[styles.contentContainer, { zIndex: 1 }]}>
            <Box paddingVertical="4x">

              {/* Title Section with Bounce Animation */}
              <Animated.View style={{ transform: [{ translateY }], marginBottom: 16 }}>
                <Box alignItems="center" marginBottom="6x" paddingTop="4x">
                  <Box
                    style={[
                      styles.iconContainer,
                      { backgroundColor: '#fef3c7' } // yellow-100
                    ]}
                    padding="3x"
                    marginBottom="2x"
                  >
                    <RText type="h1" style={{ color: '#f59e0b' }}>✨</RText>
                  </Box>
                  <RText type="h1" fontWeight="bold" style={[styles.title, { color: '#1e293b' }]}>
                    Fun Learning
                  </RText>
                  <Space size="1x" />
                  <RText type="l1" style={{ color: '#64748b' }} fontWeight="medium">
                    Play & Learn at the same time
                  </RText>
                </Box>
              </Animated.View>

              {/* Level Buttons */}
              <Box style={{ width: '100%' }} gap="3x">
                <RText type="h4" fontWeight="bold" color="black" style={styles.levelLabel}>
                  Math 🧮
                </RText>
                {LEVELS.filter(level => level.subject === 'Math').map((level) => (
                  <Pressable
                    key={level.id}
                    onPress={() => handleLevelPress(level.id, level.subject)}
                    style={({ pressed }) => [
                      styles.levelButton,
                      { backgroundColor: level.color },
                      pressed && styles.buttonPressed,
                    ]}
                  >
                    <RText type="l3" fontWeight="bold" color="white" style={styles.levelLabel}>
                      {level.label}
                    </RText>
                    <RText type="h4" fontWeight="bold" color="white" style={styles.levelDescription} align="center">
                      {level.description}
                    </RText>
                  </Pressable>
                ))}
                <RText type="h4" fontWeight="bold" color="black" style={styles.levelLabel}>
                  Vietnamese 🇻🇳
                </RText>
                {LEVELS.filter(level => level.subject === 'Vietnamese').map((level) => (
                  <Pressable
                    key={level.id}
                    onPress={() => handleLevelPress(level.id, level.subject)}
                    style={({ pressed }) => [
                      styles.levelButton,
                      { backgroundColor: level.color },
                      pressed && styles.buttonPressed,
                    ]}
                  >
                    <RText type="l3" fontWeight="bold" color="white" style={styles.levelLabel}>
                      {level.label}
                    </RText>
                    <RText type="h4" fontWeight="bold" color="white" style={styles.levelDescription} align="center">
                      {level.description}
                    </RText>
                  </Pressable>
                ))}
              </Box>
            </Box>
          </Box>
        </ScrollView>
      </ScreenContainer>
    </>
  );
};

const styles = StyleSheet.create({
  backgroundOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFDF5', // Force light cream background regardless of dark mode
    zIndex: 0,
  },
  contentContainer: {
    width: '100%',
  },
  scrollContent: {
    flexGrow: 1,
  },
  scoreBadgeWrapper: {
    position: 'absolute',
    top: 24,
    right: 24,
    zIndex: 100,
  },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  iconContainer: {
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    letterSpacing: -0.5,
  },
  levelButton: {
    width: '100%',
    padding: 20,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
    borderBottomWidth: 6,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
    alignItems: 'center',
  },
  buttonPressed: {
    transform: [{ scale: 0.95 }, { translateY: 2 }],
    borderBottomWidth: 0,
    shadowOffset: { width: 0, height: 2 },
  },
  levelLabel: {
    opacity: 0.9,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  levelDescription: {
    marginTop: 4,
  },
  playIconContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileButton: {
    position: 'absolute',
    top: 24,
    left: 24,
    zIndex: 100,
    padding: 12,
    backgroundColor: '#a78bfa',
    borderRadius: 12,
  },
});

export default Home;

