import React from 'react';
import { ImageBackground, Pressable, StyleSheet } from 'react-native';
import { ScreenContainer } from '@/components';
import { Box, RText, Space } from '@/components/ui-kit';
import { EnglishLevel, MathLevel, VietnameseLevel } from '@/types';
import { useNavFunc } from '@/navigation/useNavFunc';
import { playButton } from '@/services/Sfx';
import BottomBar from '@/navigation/BottomBar';
import GameTopOverlay from '@/components/game/GameTopOverlay';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type SubjectType = 'Math' | 'Vietnamese' | 'English';

type Params = {
  subject?: SubjectType;
};

const LEVELS_BY_SUBJECT: Record<SubjectType, { id: MathLevel | VietnameseLevel | EnglishLevel; label: string; description: string; color: string }[]> = {
  Math: [
    { id: MathLevel.COUNTING, label: 'Level 1', description: 'Đếm số 🍎', color: '#34d399' },
    { id: MathLevel.ADD_10, label: 'Level 2', description: 'Cộng tới 10 🖐️', color: '#60a5fa' },
    { id: MathLevel.ADD_20, label: 'Level 3', description: 'Cộng tới 20 🚀', color: '#a78bfa' },
  ],
  Vietnamese: [
    { id: VietnameseLevel.EASY, label: 'Level 1', description: 'Bảng chữ cái', color: '#65ea65' },
    { id: VietnameseLevel.MEDIUM, label: 'Level 2', description: 'Từ cơ bản', color: '#ffc950' },
    { id: VietnameseLevel.HARD, label: 'Level 3', description: 'Điền từ còn thiếu', color: '#FF6961' },
  ],
  English: [
    { id:EnglishLevel.EASY, label: 'Level 1', description: 'English - Easy ⭐️', color: '#65ea65' },
    { id: EnglishLevel.MEDIUM, label: 'Level 2', description: 'English - Medium ⭐️⭐️', color: '#ffc950' },
    { id: EnglishLevel.HARD, label: 'Level 3', description: 'English - Hard ⭐️⭐️⭐️', color: '#FF6961' },
  ],
};

const SelectLevels = () => {
  const { route, navigate } = useNavFunc();
  const insets = useSafeAreaInsets();
  const params = (route.params as Params | undefined) || {};
  const subject: SubjectType = params.subject || 'Math';
  const levels = LEVELS_BY_SUBJECT[subject] || [];

  return (
    <ScreenContainer>
      <ImageBackground
        source={require('@/assets/png/bg.png')}
        resizeMode="cover"
        style={styles.background}
      />
      <GameTopOverlay
        top={insets.top + 8}
        onBack={() => navigate('Home')}
        backButton
        title={`Chọn cấp độ`}
        readingVoice={true}
        readingText={`Chọn cấp độ`}
      />
      <Box padding="4x" gap="4x" style={styles.content}>
        <Space size="20x" />
        {levels.length === 0 ? (
          <Box style={styles.emptyCard}>
            <RText type="l2" color="gray" align="center">
              Levels for {subject} are coming soon.
            </RText>
          </Box>
        ) : (
          <Box style={{ width: '100%' }} gap="8x">
            {levels.map((level) => (
              <Pressable
                key={level.id}
                onPress={() => {
                  playButton();
                  navigate('GameModePicker', { level: level.id, subject });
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
            ))}
          </Box>
        )}
      </Box>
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
  content: {
    flex: 1,
    paddingVertical: 20,
  },
  levelsContainer: {
    alignItems: 'center',
    gap: 20,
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

