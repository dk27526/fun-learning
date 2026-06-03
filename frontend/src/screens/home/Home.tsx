import React, { useState, useEffect } from 'react';
import { StyleSheet, Animated, Pressable, ScrollView, ImageBackground, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenContainer } from '@/components';
import SpeakCornerButton from '@/components/SpeakCornerButton';
import { Box, RText, Space } from '@/components/ui-kit';
import { Kid, LevelConfig } from '@/types';
import LocalStorage from '@/utils/LocalStorage';
import { useNavFunc } from '@/navigation/useNavFunc';
import { playButton } from '@/services/Sfx';
import BottomBar from '@/navigation/BottomBar';
import { BOTTOM_BAR_SCROLL_PADDING } from '@/navigation/layoutInsets';
import { getSelectedKidId, loadKids } from '@/services/ProfilesService';
import { useFocusEffect } from '@react-navigation/native';
import HomeSelectedKidCard from '@/screens/home/components/SelectedKidCard';
import ProfilePickerModal from '@/navigation/ProfilePickerModal';

type SubjectCard = LevelConfig & { speakText: string; speakLanguage: 'vi' | 'en' };

const SUBJECTS: SubjectCard[] = [
  {
    id: 'Math',
    label: 'Math',
    description: 'Toán 🧮',
    speakText: 'Toán',
    speakLanguage: 'vi',
    subject: 'Math',
    color: '#34d399',
  },
  {
    id: 'Vietnamese',
    label: 'Vietnamese',
    description: 'Tiếng Việt 🇻🇳',
    speakText: 'Tiếng Việt',
    speakLanguage: 'vi',
    subject: 'Vietnamese',
    color: '#FF6961',
  },
  {
    id: 'English',
    label: 'English',
    description: 'Tiếng Anh 🇬🇧',
    speakText: 'Tiếng Anh',
    speakLanguage: 'vi',
    subject: 'English',
    color: '#60a5fa',
  },
];

const KID_CARD_SCROLL_OFFSET = 80;

const Home = () => {
  const insets = useSafeAreaInsets();
  const { route, navigate } = useNavFunc();
  const params = route.params as { score?: number; selectedKidId?: string; selectedKidUpdatedAt?: number } | undefined;
  const [score, setScore] = useState<number>(params?.score || 0);
  const [selectedKid, setSelectedKid] = useState<Kid | null>(null);
  const [bounceAnim] = useState(new Animated.Value(0));
  const [profilePickerVisible, setProfilePickerVisible] = useState(false);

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

  const handleSubjectPress = (subjectId: string) => {
    playButton();
    navigate('SelectLevels', { subject: subjectId });
  };

  return (
    <>
      <ScreenContainer withSafeView={false}>
        <ImageBackground
          source={require('@/assets/png/bg.png')}
          resizeMode="cover"
          style={styles.backgroundOverlay}
        />

        <HomeSelectedKidCard
          kid={selectedKid}
          onPress={() => {
            playButton();
            setProfilePickerVisible(true);
          }}
        />
        <ProfilePickerModal
          visible={profilePickerVisible}
          onClose={() => setProfilePickerVisible(false)}
          onKidsUpdated={(_kids, kid) => setSelectedKid(kid)}
        />

        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: insets.bottom + BOTTOM_BAR_SCROLL_PADDING },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View
            style={[
              styles.scrollInner,
              { paddingTop: insets.top + KID_CARD_SCROLL_OFFSET },
            ]}
          >
            <Box paddingVertical="4x" style={[styles.contentContainer, { zIndex: 1 }]}>
              {/* Title Section with Bounce Animation */}
              <Animated.View style={{ transform: [{ translateY }], marginBottom: 10, marginTop: 20 }}>
                <Box alignItems="center" marginBottom="6x" paddingTop="4x">
                  <View style={styles.titleBlock}>
                    <View style={styles.titleLine} />
                    <Text style={styles.titleText}>FUN LEARNING</Text>
                    <View style={styles.titleLine} />
                  </View>
                </Box>
              </Animated.View>
              <Space size="7x" />
              {/* Level Buttons */}
              <Box style={{ width: '100%' }} gap="8x">
                {SUBJECTS.map((subjectCard) => (
                  <View key={subjectCard.id} style={styles.levelButtonWrap}>
                    <Pressable
                      onPress={() => handleSubjectPress(subjectCard.id)}
                      style={({ pressed }) => [
                        styles.levelButton,
                        { backgroundColor: subjectCard.color },
                        pressed && styles.buttonPressed,
                      ]}
                    >
                      <RText type="l3" fontWeight="bold" color="white" style={styles.levelLabel}>
                        {subjectCard.label}
                      </RText>
                      <RText type="h4" fontWeight="bold" color="white" style={styles.levelDescription} align="center">
                        {subjectCard.description}
                      </RText>
                    </Pressable>
                    <SpeakCornerButton
                      text={subjectCard.speakText}
                      language={subjectCard.speakLanguage}
                      accentColor={selectedKid?.color}
                    />
                  </View>
                ))}
              </Box>
            </Box>
          </View>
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
  scrollInner: {
    flex: 1,
    paddingHorizontal: 16,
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
  titleBlock: {
    alignSelf: 'center',
    alignItems: 'stretch',
  },
  titleLine: {
    height: 2,
    backgroundColor: '#2c3142',
    borderRadius: 1,
  },
  titleText: {
    fontSize: 30,
    fontWeight: 'bold',
    fontFamily: 'Coiny-Regular',
    color: '#2c3142',
    textAlign: 'center',
    paddingVertical: 3,
    letterSpacing: 0.5,
  },
  levelButtonWrap: {
    width: '100%',
    position: 'relative',
  },
  levelButton: {
    width: '100%',
    padding: 20,
    paddingTop: 16,
    paddingRight: 52,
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

