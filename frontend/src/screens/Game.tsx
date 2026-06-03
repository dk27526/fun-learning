import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, StyleSheet, Animated, Vibration, ScrollView, Platform, useWindowDimensions, Easing } from 'react-native';
import { ScreenContainer, StarsHarvest, Question, NeonDefender } from '@/components';
import { Box, Icon, RText, Space } from '@/components/ui-kit';
import GameTopOverlay from '@/components/game/GameTopOverlay';
import EncouragementText from '@/components/game/EncouragementText';
import AnswersGrid from '@/components/game/AnswersGrid';
import { EnglishLevel, MathLevel, Question as QuestionType, VietnameseLevel } from '@/types';
// @ts-ignore
import { fetchMathQuestions } from '@/services/gemini/mathGeminiService';
import { useNavFunc } from '@/navigation/useNavFunc';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { speakEnglish, speakVietnamese, stopSpeaking } from '@/services/ReadingVoice';
import { playCorrect, playWrong, playVictory, preloadSfx, stopSfx } from '@/services/Sfx';
import vietnameseQuestions from '@/data/vietnamese-questions.json';
import englishQuestions from '@/data/english-questions.json';
import { addKidScore, getSelectedKidId, loadKids, saveKids } from '@/services/ProfilesService';
import { addGameResult } from '@/services/GameResultsService';
import { KidScoreRecord } from '@/types';

// Generic game level type - can be extended for different game types
type GameLevel = MathLevel | VietnameseLevel | EnglishLevel | string;

interface GameParams {
  level?: GameLevel;
  gameMode?: 'neon' | 'stars';
  subject?: 'Math' | 'Vietnamese' | 'English';
}

type VnQuestionItem = {
  id: string;
  word: string;
  emoji: string;
  questionText: string;
  correctAnswer: string;
  options: string[];
  pronunciation?: string;
  speakText?: string;
};

type EnQuestionItem = {
  id: string;
  word: string;
  emoji: string;
  questionText: string;
  correctAnswer: string;
  options: string[];
  speakText?: string;
};

const getVnDifficultyFromLevel = (level: GameLevel): 'easy' | 'medium' | 'hard' => {
  const key = String(level).toLowerCase();
  if (key.includes('easy')) return 'easy';
  if (key.includes('medium')) return 'medium';
  return 'hard';
};

const getEnDifficultyFromLevel = (level: GameLevel): 'easy' | 'medium' | 'hard' => {
  const key = String(level).toLowerCase();
  if (key.includes('easy')) return 'easy';
  if (key.includes('medium')) return 'medium';
  return 'hard';
};

const pickRandomItems = <T,>(arr: T[], count: number): T[] => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
};

const Game = () => {
  const { route, navigate } = useNavFunc();
  const params = route.params as GameParams | undefined;
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const isCompactIPhoneLayout = !isLandscape && height < 760;

  const level = (params?.level || MathLevel.COUNTING) as GameLevel;
  const subject = params?.subject || 'Math';
  const [score, setScore] = useState(0);
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const insets = useSafeAreaInsets();
  const topInsetOffset = insets.top;
  const gameMode = params?.gameMode || 'stars';
  const [fireTick, setFireTick] = useState(0);
  const TOTAL_QUESTIONS = 10;

  const shakeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const encouragementScaleAnim = useRef(new Animated.Value(1)).current;
  const victoryPlayedRef = useRef(false);
  const trophyScaleAnim = useRef(new Animated.Value(1)).current;
  const trophyLoopRef = useRef<Animated.CompositeAnimation | null>(null);
  const sessionSavedRef = useRef(false);
  /** First wrong tap on this question forfeits the star even if they answer correctly later. */
  const missedStarThisQuestionRef = useRef(false);

  const onPlayAudio = useCallback((text: string) => {
    const callbacks = {
      onStart: () => setIsSpeaking(true),
      onDone: () => setIsSpeaking(false),
      onStopped: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    };

    if (subject === 'Vietnamese') {
      speakVietnamese(text, undefined, callbacks);
      return;
    }
    if (subject === 'English') {
      speakEnglish(text, undefined, callbacks);
    }
  }, [subject]);

  // Loading spinner animation
  const spinAnim = useRef(new Animated.Value(0)).current;
  const spinLoopRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    preloadSfx();
    return () => {
      stopSfx();
    };
  }, []);

  useEffect(() => {
    if (loading) {
      stopSfx();
      victoryPlayedRef.current = false;
      trophyLoopRef.current?.stop();
      trophyLoopRef.current = null;
      trophyScaleAnim.setValue(1);
    }
  }, [loading, trophyScaleAnim]);

  useEffect(() => {
    if (loading) {
      spinAnim.setValue(0);
      const loop = Animated.loop(
        Animated.timing(spinAnim, {
          toValue: 1,
          duration: 1200,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      );
      spinLoopRef.current = loop;
      loop.start();
    } else {
      spinLoopRef.current?.stop();
      spinLoopRef.current = null;
    }
    return () => {
      spinLoopRef.current?.stop();
      spinLoopRef.current = null;
    };
  }, [loading, spinAnim]);

  // Initial fetch
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      let qs: any[] = [];
      try {
        if (subject === 'Math') {
          const math = await fetchMathQuestions(level as MathLevel, 10);
          qs = Array.isArray(math) ? math : [];
        } else if (subject === 'Vietnamese') {
          const difficulty = getVnDifficultyFromLevel(level);
          const bank = (vietnameseQuestions as Record<string, VnQuestionItem[]>)[difficulty] || [];
          qs = pickRandomItems(bank, 10);
        } else if (subject === 'English') {
          const difficulty = getEnDifficultyFromLevel(level);
          const bank = (englishQuestions as Record<string, EnQuestionItem[]>)[difficulty] || [];
          qs = pickRandomItems(bank, 10);
        }
      } catch {
        qs = [];
      }
      if (mounted) {
        setQuestions(qs);
        setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, [level, subject]);

  // Bounce "Awesome!" when feedback becomes correct
  useEffect(() => {
    if (feedback === 'correct') {
      encouragementScaleAnim.setValue(0.8);
      Animated.sequence([
        Animated.spring(encouragementScaleAnim, {
          toValue: 1.2,
          useNativeDriver: true,
          friction: 4,
          tension: 120,
        }),
        Animated.spring(encouragementScaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          friction: 6,
          tension: 100,
        }),
      ]).start();
    }
  }, [feedback, encouragementScaleAnim]);

  useEffect(() => {
    if (loading) return;
    const noQuestionsLeft = !questions[currentIndex];
    if (noQuestionsLeft && !victoryPlayedRef.current) {
      victoryPlayedRef.current = true;
      playVictory();
    }
    if (!noQuestionsLeft) {
      victoryPlayedRef.current = false;
    }
  }, [currentIndex, loading, questions]);

  useEffect(() => {
    if (loading) return;
    const noQuestionsLeft = !questions[currentIndex];
    if (!noQuestionsLeft) {
      trophyLoopRef.current?.stop();
      trophyLoopRef.current = null;
      trophyScaleAnim.setValue(1);
      return;
    }
    trophyScaleAnim.setValue(1);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(trophyScaleAnim, {
          toValue: 1.2,
          duration: 350,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(trophyScaleAnim, {
          toValue: 1,
          duration: 350,
          easing: Easing.in(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );
    trophyLoopRef.current = loop;
    loop.start();
    return () => {
      trophyLoopRef.current?.stop();
      trophyLoopRef.current = null;
    };
  }, [currentIndex, loading, questions, trophyScaleAnim]);

  // Auto-play Vietnamese question audio when question changes
  useEffect(() => {
    if (subject !== 'Vietnamese' && subject !== 'English') return;
    const text = String(
      questions[currentIndex]?.speakText ??
        questions[currentIndex]?.questionText ??
        ''
    ).trim();
    if (!text) {
      setIsSpeaking(false);
      return;
    }
    onPlayAudio(text);
    return () => {
      stopSpeaking();
      setIsSpeaking(false);
    };
  }, [currentIndex, onPlayAudio, questions, subject]);

  useEffect(() => {
    missedStarThisQuestionRef.current = false;
  }, [currentIndex]);

  const handleAnswer = (answer: string | number) => {
    if (feedback !== 'none') return;

    const currentQ = questions[currentIndex];
    if (!currentQ) return;
    const isCorrect = String(answer) === String(currentQ.correctAnswer);
    if (isCorrect) {
      const earnsStar = !missedStarThisQuestionRef.current;
      setFeedback('correct');
      if (earnsStar) {
        setScore(s => s + 1);
        playCorrect();
        if (gameMode === 'neon') {
          setFireTick(t => t + 1);
        }
        if (Platform.OS === 'ios') {
          Vibration.vibrate(100);
        } else {
          Vibration.vibrate(50);
        }
      }

      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();

      setTimeout(() => {
        setFeedback('none');
        setCurrentIndex(i => i + 1);
        scaleAnim.setValue(1);
      }, 1500);
    } else {
      missedStarThisQuestionRef.current = true;
      setFeedback('wrong');
      // setScore(s => Math.max(0, s - 2));
      playWrong();

      if (Platform.OS === 'ios') {
        Vibration.vibrate([100, 50, 100]);
      } else {
        Vibration.vibrate(200);
      }

      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
      ]).start();

      setTimeout(() => {
        setFeedback('none');
        shakeAnim.setValue(0);
      }, 1000);
    }
  };

  const getDisplayQuestion = (): QuestionType => {
    const q: any = questions[currentIndex];
    if (!q) {
      return { id: 'none', text: '', correctAnswer: 0, options: [] };
    }
    if (subject === 'Vietnamese') {
      const difficulty = getVnDifficultyFromLevel(level);
      return {
        id: q.id ?? String(currentIndex),
        text: difficulty === 'easy' ? '' : (q.questionText ?? ''),
        visualPart: q.emoji ?? undefined,
        correctAnswer: 0,
        options: [],
      };
    }
    if (subject === 'English') {
      const difficulty = getEnDifficultyFromLevel(level);
      return {
        id: q.id ?? String(currentIndex),
        text: difficulty === 'easy' || difficulty === 'medium' ? '' : (q.questionText ?? ''),
        visualPart: difficulty === 'medium' ? (q.emoji ?? undefined) : undefined,
        correctAnswer: 0,
        options: [],
      };
    }
    return q as QuestionType;
  };

  const saveGameSession = useCallback(async () => {
    if (sessionSavedRef.current) return;
    const questionsPlayed = Math.min(currentIndex, TOTAL_QUESTIONS);
    if (questionsPlayed === 0 && score === 0) return;

    sessionSavedRef.current = true;
    try {
      await addGameResult({
        subject,
        gameMode,
        level: String(level),
        score,
        rightAnswers: score,
        totalQuestions: TOTAL_QUESTIONS,
        points: score * 10,
      });

      const selectedKidId = await getSelectedKidId();
      if (selectedKidId) {
        const kids = await loadKids();
        const record: KidScoreRecord = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
          timestamp: Date.now(),
          subject: subject as 'Math' | 'Vietnamese',
          level: String(level),
          gameMode,
          totalScore: score * 10,
        };
        await saveKids(addKidScore(kids, selectedKidId, record));
      }
    } catch (error) {
      sessionSavedRef.current = false;
      console.error('Failed to save game session', error);
    }
  }, [currentIndex, score, subject, gameMode, level]);

  const handleBack = () => {
    void saveGameSession();
    navigate('Tabs', { screen: 'Home' });
  };

  useEffect(() => {
    if (!loading && questions.length > 0) {
      sessionSavedRef.current = false;
    }
  }, [loading, questions.length]);

  useEffect(() => {
    if (loading) return;
    const roundComplete =
      currentIndex >= TOTAL_QUESTIONS ||
      (questions.length > 0 && currentIndex >= questions.length);
    if (roundComplete) {
      void saveGameSession();
    }
  }, [loading, currentIndex, questions.length, saveGameSession]);

  if (loading) {
    return (
      <ScreenContainer withSafeView={false}>
        <GameTopOverlay top={topInsetOffset + 8} onBack={handleBack} />
        <View style={styles.loadingContainer}>
          <Animated.View style={{ transform: [{ rotate: spinAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }] }}>
            <Icon name="star" size={64} color="#3b82f6" />
          </Animated.View>
          <RText type="h3" fontWeight="bold" style={{ color: '#3b82f6', marginTop: 16 }}>
            Loading fun questions...
          </RText>
          <Space size="3x" />
        </View>
      </ScreenContainer>
    );
  }

  const noQuestionsLeft = currentIndex >= TOTAL_QUESTIONS || !questions[currentIndex];
  if (noQuestionsLeft) {
    const getVictoryTitle = () => {
      const pct = TOTAL_QUESTIONS ? score / TOTAL_QUESTIONS : 0;
      if (pct >= 0.9) return 'Xuất sắc!';
      if (pct >= 0.7) return 'Tuyệt vời!';
      if (pct >= 0.5) return 'Rất tốt!';
      if (pct >= 0.3) return 'Cố gắng hơn nhé 💪';
      return 'Hãy cố gắng hơn nhé 💪';
    };
    return (
      <ScreenContainer>
        <View style={styles.backgroundOverlay}>
          <Box flex={1} alignItems="center" justifyContent="center" padding="4x" gap="3x">
            <Animated.Text
              style={[
                styles.trophyText,
                { transform: [{ scale: trophyScaleAnim }] },
              ]}
            >
              🏆
            </Animated.Text>
            <RText type="h3" fontWeight="bold" align="center" color="black">{getVictoryTitle()}</RText>
            <RText type="h4" align="center" color="black">Tổng điểm</RText>
            <RText type="h1" align="center" fontWeight="bold" color="blue">{score * 10}</RText>
            <Space size="2x" />
            <Box
              onPress={handleBack}
              paddingHorizontal="6x"
              paddingVertical="4x"
              borderRadius="3x"
              backgroundColor="purple300"
            >
              <RText type="h4" fontWeight="bold" color="white">Về trang chủ</RText>
            </Box>
          </Box>
        </View>
      </ScreenContainer>
    );
  }

  const shakeStyle = {
    transform: [
      { translateX: shakeAnim },
      { scale: scaleAnim },
    ] as any,
  };

  const textToSpeak =
    questions[currentIndex]?.speakText ??
    questions[currentIndex]?.questionText ??
    getDisplayQuestion().text;

  const canSpeak =
    (subject === 'Vietnamese' || subject === 'English') && Boolean(textToSpeak);

  const onSpeak = canSpeak
    ? () => onPlayAudio(textToSpeak)
    : undefined;
  const progress = subject === 'Math'
    ? 0
    : Math.min(currentIndex / TOTAL_QUESTIONS, 1);

  const vnDifficulty = subject === 'Vietnamese' ? getVnDifficultyFromLevel(level) : null;
  const vnAudioOnly = subject === 'Vietnamese' && vnDifficulty === 'easy';
  const enDifficulty = subject === 'English' ? getEnDifficultyFromLevel(level) : null;
  const enAudioOnly = subject === 'English' && enDifficulty === 'easy';

  return (
    <ScreenContainer withSafeView={false}>
      <View style={styles.backgroundOverlay} />
      <GameTopOverlay
        top={topInsetOffset + 8}
        score={score}
        starsCount
        onBack={handleBack}
        backButton
        title={subject}
      />
      {subject !== 'Math' && (
        <View style={[styles.progressWrapper, { top: topInsetOffset + 54 }]}>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
        </View>
      )}
      {isLandscape ? (
        <Box flex={1} justifyContent="center" alignItems="center" padding="2x">
          <View style={styles.landscapeRowWrapper}>
            <Box
              flexDirection="row"
              gap="3x"
              style={styles.landscapeRow}
            >
              {/* LEFT — GAME DISPLAY */}
              <Box
                flex={1}
                alignItems="center"
                justifyContent="center"
                style={{ position: 'relative' }}
              >
                <EncouragementText
                  visible={feedback === 'correct'}
                  scaleAnim={encouragementScaleAnim}
                  text="Awesome!"
                  containerStyle={styles.encouragementContainer as any}
                  textStyle={styles.encouragementText}
                />
                {/* GAME */}
                {gameMode === 'neon' ? (
                  <NeonDefender fireTick={fireTick} />
                ) : (
                  <StarsHarvest score={score} />
                )}
              </Box>

              {/* RIGHT — QUESTION + ANSWERS */}
              <Box
                flex={1}
                alignItems="center"
                justifyContent="center"
                paddingTop='3x'
                paddingRight='6x'
              >
                <Animated.View style={[styles.questionContainer, shakeStyle]}>
                  <Question
                    question={getDisplayQuestion()}
                    isSpeaking={isSpeaking}
                    onPlayAudio={onSpeak}
                    audioOnly={vnAudioOnly || enAudioOnly}
                  />

                  <Space size="4x" />
                  <View style={styles.answersGrid}>
                    <AnswersGrid
                      options={(questions[currentIndex]?.options as any[]) || []}
                      correctAnswer={(questions[currentIndex]?.correctAnswer as any) ?? ''}
                      feedback={feedback}
                      onPress={handleAnswer}
                    />
                  </View>
                </Animated.View>
              </Box>
            </Box>
          </View>
        </Box>
      ) : (
        <ScrollView
          contentContainerStyle={[
            styles.portraitScrollContent,
            isCompactIPhoneLayout ? styles.portraitScrollContentCompact : null,
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View
            style={[
              styles.portraitContent,
              {
                paddingTop: subject === 'Math' ? 8 : 30,
              },
            ]}
          >
            <View style={styles.portraitGameArea}>
              <Box alignItems="center" flexDirection="column" gap="2x">
                <EncouragementText
                  visible={feedback === 'correct'}
                  scaleAnim={encouragementScaleAnim}
                  text="Awesome!"
                  containerStyle={styles.encouragementContainer as any}
                  textStyle={styles.encouragementText}
                />
                {gameMode === 'neon' ? (
                  <NeonDefender fireTick={fireTick} />
                ) : (
                  <StarsHarvest score={score} />
                )}
              </Box>
            </View>
            <Animated.View style={[styles.questionContainer, shakeStyle, styles.portraitQuestionCard]}>
              <Question
                question={getDisplayQuestion()}
                isSpeaking={isSpeaking}
                onPlayAudio={onSpeak}
                audioOnly={vnAudioOnly || enAudioOnly}
              />
            </Animated.View>
            <Space size={isCompactIPhoneLayout ? '2x' : '4x'} />
            <View style={styles.answersGrid}>
              <AnswersGrid
                options={(questions[currentIndex]?.options as any[]) || []}
                correctAnswer={(questions[currentIndex]?.correctAnswer as any) ?? ''}
                feedback={feedback}
                onPress={handleAnswer}
              />
            </View>
          </View>
        </ScrollView>
      )}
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
    backgroundColor: '#eff6ff',
    zIndex: 0,
  },
  backButton: {
    padding: 8,
    borderRadius: 100,
    backgroundColor: '#f1f5f9',
  },
  progressWrapper: {
    position: 'absolute',
    left: 20,
    right: 20,
    zIndex: 12,
  },
  progressTrack: {
    width: '100%',
    height: 10,
    borderRadius: 999,
    backgroundColor: '#cbd5e1',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3b82f6',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  trophyText: {
    fontSize: 84,
    lineHeight: 90,
    textAlign: 'center',
  },
  questionContainer: {
    width: '98%',
    alignItems: 'center',
  },
  answersGrid: {
    width: '100%',
    paddingHorizontal: 16,
  },
  portraitContent: {
    justifyContent: 'flex-start',
  },
  portraitGameArea: {
    paddingHorizontal: 16,
  },
  portraitQuestionCard: {
    paddingHorizontal: 16,
    marginTop: 8,
    marginBottom: 2,
  },
  portraitScrollContent: {
    paddingBottom: 14,
  },
  portraitScrollContentCompact: {
    paddingBottom: 28,
  },
  encouragementContainer: {
    position: 'absolute',
    top: 24,
    width: '100%',
    alignItems: 'center',
    zIndex: 20,
  },
  encouragementText: {
    color: '#22c55e',
    fontSize: 48,
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  landscapeRowWrapper: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  landscapeRow: {
    width: '100%',
    maxWidth: 1100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  awesomeOverlay: {
    position: 'absolute',
    top: 0,
    alignSelf: 'center',
    zIndex: 20,
    pointerEvents: 'none',
  },

});

export default Game;
