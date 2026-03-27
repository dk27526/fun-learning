import React, { useState, useEffect } from 'react';
import { StyleSheet, Animated, Pressable, ScrollView, ImageBackground, View } from 'react-native';
import { ScreenContainer } from '@/components';
import { Box, Col, RText, Space, useConfigColors } from '@/components/ui-kit';
import { Kid, MathLevel, LevelConfig, VietnameseLevel } from '@/types';
import LocalStorage from '@/utils/LocalStorage';
import { useNavFunc } from '@/navigation/useNavFunc';
import { playButton } from '@/services/Sfx';
import BottomBar from '@/navigation/BottomBar';
import { getSelectedKidId, loadKids } from '@/services/ProfilesService';
import { useFocusEffect } from '@react-navigation/native';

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
  // {
  //   id: MathLevel.MIXED,
  //   label: 'Level 4',
  //   description: 'Plus and Minus ➕➖',
  //   subject: 'Math',
  //   color: '#fb923c' // orange-400
  // },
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

const SUBJECTS: LevelConfig[] = [
  {
    id: 'Math',
    label: 'Math',
    description: 'Toán',
    subject: 'Math',
    color: '#34d399' // emerald-400
  },
  {
    id: 'Vietnamese',
    label: 'Vietnamese',
    description: 'Tiếng Việt',
    subject: 'Vietnamese',
    color: '#65ea65'
  },
  // {
  //   id: MathLevel.MIXED,
  //   label: 'Level 4',
  //   description: 'Plus and Minus ➕➖',
  //   subject: 'Math',
  //   color: '#fb923c' // orange-400
  // },
  {
    id: 'English',
    label: 'English',
    description: 'Tiếng Anh',
    subject: 'English',
    color: '#65ea65'
  },
];

const Home = () => {
  const { route, navigate } = useNavFunc();
  const params = route.params as { score?: number; selectedKidId?: string; selectedKidUpdatedAt?: number } | undefined;
  const [score, setScore] = useState<number>(params?.score || 0);
  const [selectedKid, setSelectedKid] = useState<Kid | null>(null);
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

  useFocusEffect(
    React.useCallback(() => {
      const loadSelectedKid = async () => {
        try {
          const [kids, selectedKidId] = await Promise.all([loadKids(), getSelectedKidId()]);
          const kid = kids.find((item) => item.id === selectedKidId) || null;
          setSelectedKid(kid);
        } catch (error) {
          console.error('Error loading selected kid:', error);
          setSelectedKid(null);
        }
      };
      loadSelectedKid();
    }, [])
  );

  useEffect(() => {
    const loadSelectedKid = async () => {
      try {
        const [kids, selectedKidId] = await Promise.all([loadKids(), getSelectedKidId()]);
        const kid = kids.find((item) => item.id === selectedKidId) || null;
        setSelectedKid(kid);
      } catch (error) {
        setSelectedKid(null);
      }
    };
    loadSelectedKid();
  }, [params?.selectedKidId, params?.selectedKidUpdatedAt]);

  const translateY = bounceAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -10],
  });

  const handleLevelPress = (levelId: MathLevel | VietnameseLevel, subject: 'Math' | 'Vietnamese') => {
    playButton();
    navigate('GameModePicker', { level: levelId, subject: subject });
  };

  const handleSubjectPress = (subjectId: string) => {
    playButton();
    navigate('SelectLevels', { subject: subjectId });
  };

  return (
    <>
      <ScreenContainer>
        <ImageBackground
          source={require('@/assets/png/bg.png')}
          resizeMode="cover"
          style={styles.backgroundOverlay}
        />

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {selectedKid && (
            <View style={[styles.selectedKidCard, { backgroundColor: selectedKid.color }]}>
              <Box flexDirection="row" alignItems="center" justifyContent="space-between">
                <Box flexDirection="row" alignItems="center" gap="2x">
                  <Box style={[styles.selectedKidAvatar, { backgroundColor: selectedKid.color }]}>
                    <RText type="h1">{selectedKid.avatar}</RText>
                  </Box>
                  <Col>
                    <RText type="h5" fontWeight="bold" color="black">
                      Xin chào {selectedKid.name}!
                    </RText>
                    <RText type="l4" fontWeight="medium" color="black">
                      Bé đã sẵn sàng chưa nào?
                    </RText>
                  </Col>
                </Box>
                <View style={{ backgroundColor: 'white', padding: 10, borderRadius: 100 }}>
                  <RText type="l2" fontWeight="bold" color="black">
                    {selectedKid.stars.reduce((sum, s) => sum + (s.count || 0), 0)} ⭐
                  </RText>
                </View>
              </Box>
            </View>
          )}
          <Box flex={1} padding="4x" style={[styles.contentContainer, { zIndex: 1 }]}>
            <Box paddingVertical="4x">

              {/* Title Section with Bounce Animation */}
              <Animated.View style={{ transform: [{ translateY }], marginTop: 20, marginBottom: 16 }}>
                <Box alignItems="center" marginBottom="6x" paddingTop="20x">
                  <RText type="h1" fontWeight="bold" style={[styles.title, { color: '#1e293b' }]}>
                    Fun Learning
                  </RText>
                </Box>
              </Animated.View>
              <Space size="8x" />
              {/* Level Buttons */}
              <Box style={{ width: '100%' }} gap="8x">
                {SUBJECTS.map((level) => (
                  <Pressable
                    key={level.id}
                    onPress={() => handleSubjectPress(level.id)}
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
        <BottomBar />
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
  selectedKidCard: {
    // borderBottomLeftRadius: 25,
    // borderBottomRightRadius: 25,
    borderRadius: 25,
    padding: 12,
    paddingTop: 20,
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    zIndex: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  selectedKidLabel: {
    color: '#64748b',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  selectedKidAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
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

