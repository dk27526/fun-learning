import React, { useEffect, useMemo, useState } from 'react';
import { Animated, ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenContainer } from '@/components';
import SpeakCornerButton from '@/components/SpeakCornerButton';
import { Box, RText } from '@/components/ui-kit';
import { EnglishLevel, MathLevel, VietnameseLevel } from '@/types';
import { useNavFunc } from '@/navigation/useNavFunc';
import { playButton } from '@/services/Sfx';
import BottomBar from '@/navigation/BottomBar';
import { bottomBarContentPadding } from '@/navigation/layoutInsets';
import GameTopOverlay from '@/components/game/GameTopOverlay';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type SubjectType = 'Math' | 'Vietnamese' | 'English';

type Params = {
  subject?: SubjectType;
};

type LevelItem = {
  id: MathLevel | VietnameseLevel | EnglishLevel;
  label: string;
  description: string;
  speakText: string;
  color: string;
};

const LEVELS_BY_SUBJECT: Record<SubjectType, LevelItem[]> = {
  Math: [
    { id: MathLevel.COUNTING, label: 'Level 1', description: 'Đếm số 🍎', speakText: 'Level 1, Đếm số', color: '#34d399' },
    { id: MathLevel.ADD_10, label: 'Level 2', description: 'Cộng tới 10 🖐️', speakText: 'Level 2, Cộng tới 10', color: '#60a5fa' },
    { id: MathLevel.ADD_20, label: 'Level 3', description: 'Cộng tới 20 🚀', speakText: 'Level 3, Cộng tới 20', color: '#a78bfa' },
  ],
  Vietnamese: [
    { id: VietnameseLevel.EASY, label: 'Level 1', description: 'Bảng chữ cái', speakText: 'Level 1, Bảng chữ cái', color: '#65ea65' },
    { id: VietnameseLevel.MEDIUM, label: 'Level 2', description: 'Từ cơ bản', speakText: 'Level 2, Từ cơ bản', color: '#ffc950' },
    { id: VietnameseLevel.HARD, label: 'Level 3', description: 'Điền từ còn thiếu', speakText: 'Level 3, Điền từ còn thiếu', color: '#FF6961' },
  ],
  English: [
    { id: EnglishLevel.EASY, label: 'Level 1', description: 'Bảng chữ cái tiếng Anh', speakText: 'Level 1, Bảng chữ cái tiếng Anh', color: '#65ea65' },
    { id: EnglishLevel.MEDIUM, label: 'Level 2', description: 'Từ tiếng Anh cơ bản', speakText: 'Level 2, Từ tiếng Anh cơ bản', color: '#ffc950' },
    { id: EnglishLevel.HARD, label: 'Level 3', description: 'Điền từ còn thiếu', speakText: 'Level 3, Điền từ còn thiếu', color: '#FF6961' },
  ],
};

const HEADER_CLEARANCE = 52;

const SelectLevels = () => {
  const { route, navigate } = useNavFunc();
  const insets = useSafeAreaInsets();
  const params = (route.params as Params | undefined) || {};
  const subject: SubjectType = params.subject || 'Math';
  const levels = LEVELS_BY_SUBJECT[subject] || [];

  const subjectName = useMemo(() => {
    switch (subject) {
      case 'Math':
        return 'Toán';
      case 'Vietnamese':
        return 'Tiếng Việt';
      case 'English':
        return 'Tiếng Anh';
      default:
        return 'Toán';
    }
  }, [subject]);

  const [bounceAnim] = useState(new Animated.Value(0));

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

  const topInset = insets.top + 8;

  return (
    <ScreenContainer withSafeView={false}>
      <ImageBackground
        source={require('@/assets/png/bg.png')}
        resizeMode="cover"
        style={styles.background}
      />
      <GameTopOverlay
        top={topInset}
        onBack={() => navigate('Home')}
        backButton
        title={subjectName}
        readingVoice
        readingText="Chọn độ khó"
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: topInset + HEADER_CLEARANCE,
            paddingBottom: bottomBarContentPadding(insets.bottom),
          },
        ]}
      >
        <Animated.View style={[styles.floatingTitle, { transform: [{ translateY }] }]}>
          <View style={styles.titleBlock}>
            <View style={styles.titleLine} />
            <Text style={styles.titleText}>CHỌN ĐỘ KHÓ</Text>
            <View style={styles.titleLine} />
          </View>
        </Animated.View>
        <Box paddingHorizontal="4x" gap="4x" style={styles.content}>
          {levels.length === 0 ? (
            <Box style={styles.emptyCard}>
              <RText type="l2" color="gray" align="center">
                Levels for {subject} are coming soon.
              </RText>
            </Box>
          ) : (
            <Box style={{ width: '100%' }} gap="8x">
              {levels.map((level) => (
                <View key={level.id} style={styles.levelButtonWrap}>
                  <Pressable
                    onPress={() => {
                      playButton();
                      navigate('GameModePicker', {
                        level: level.id,
                        subject,
                        description: level.description,
                      });
                    }}
                    style={({ pressed }) => [
                      styles.levelButton,
                      { backgroundColor: level.color },
                      pressed && styles.buttonPressed,
                    ]}
                  >
                    <RText type="l3" fontWeight="bold" color="white" style={styles.levelLabel}>
                      {level.label}
                    </RText>
                    <RText type="h4" fontWeight="bold" color="white" align="center">
                      {level.description}
                    </RText>
                  </Pressable>
                  <SpeakCornerButton
                    text={level.speakText}
                    language={subject === 'English' ? 'en' : 'vi'}
                  />
                </View>
              ))}
            </Box>
          )}
        </Box>
      </ScrollView>
      <BottomBar />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFDF5',
  },
  scrollContent: {
    flexGrow: 1,
  },
  floatingTitle: {
    alignItems: 'center',
    marginBottom: 20,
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
  content: {
    width: '100%',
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
  levelLabel: {
    opacity: 0.9,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  buttonPressed: {
    transform: [{ scale: 0.95 }, { translateY: 2 }],
    borderBottomWidth: 0,
    shadowOffset: { width: 0, height: 2 },
  },
  emptyCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
});

export default SelectLevels;
