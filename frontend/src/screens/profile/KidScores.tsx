import React from 'react';
import { ImageBackground, ScrollView, StyleSheet, View } from 'react-native';
import { ScreenContainer } from '@/components';
import { Box, RText, Space } from '@/components/ui-kit';
import { useNavFunc } from '@/navigation/useNavFunc';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import GameTopOverlay from '@/components/game/GameTopOverlay';
import { getSelectedKidId, loadKids } from '@/services/ProfilesService';
import { Kid, KidScoreRecord } from '@/types';

const KidScores = () => {
  const { navigate } = useNavFunc();
  const insets = useSafeAreaInsets();
  const [kid, setKid] = React.useState<Kid | null>(null);

  useFocusEffect(
    React.useCallback(() => {
      let active = true;
      const load = async () => {
        const [kids, selectedKidId] = await Promise.all([loadKids(), getSelectedKidId()]);
        const selected = kids.find((k) => k.id === selectedKidId) || null;
        if (active) setKid(selected);
      };
      load().catch(() => {
        if (active) setKid(null);
      });
      return () => {
        active = false;
      };
    }, [])
  );

  const scores: KidScoreRecord[] = Array.isArray(kid?.scores) ? kid!.scores! : [];
  const total = scores.reduce((sum, r) => sum + (r.totalScore || 0), 0);

  return (
    <ScreenContainer>
      <ImageBackground
        source={require('@/assets/png/bg.png')}
        resizeMode="cover"
        style={styles.background}
      />
      <GameTopOverlay
        top={insets.top}
        onBack={() => navigate('Home')}
        backButton
        title="Bảng thành tích"
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Box padding="4x" gap="3x">
          {!kid ? (
            <Box
              backgroundColor="white"
              borderRadius="4x"
              padding="4x"
              borderWidth={1}
              borderColor="borderPrimary"
            >
              <RText type="l2" color="gray" align="center">
                Select a kid first.
              </RText>
            </Box>
          ) : (
            <Box
              backgroundColor="white"
              borderRadius="4x"
              padding="4x"
              borderWidth={1}
              borderColor="borderPrimary"
            >
              <Box flexDirection="row" alignItems="center" justifyContent="space-between">
                <Box flexDirection="row" alignItems="center" gap="2x">
                  <View style={[styles.avatar, { backgroundColor: kid.color }]}>
                    <RText type="h4">{kid.avatar}</RText>
                  </View>
                  <Box>
                    <RText type="h4" fontWeight="bold" color="black">
                      {kid.name}
                    </RText>
                    <RText type="l3" color="gray">
                      {scores.length} bài học đã hoàn thành
                    </RText>
                  </Box>
                </Box>
                <Box alignItems="flex-end">
                  <RText type="l3" color="gray">Tổng điểm</RText>
                  <RText type="h3" fontWeight="bold" color="black">
                    {total}
                  </RText>
                </Box>
              </Box>
            </Box>
          )}

            {!kid ? null : scores.length === 0 ? (
              <Box
                backgroundColor="white"
                borderRadius="4x"
                padding="4x"
                borderWidth={1}
                borderColor="borderPrimary"
              >
                <RText type="l2" color="gray" align="center">
                  Chưa có thành tích nào. Hãy học một bài nhé!
                </RText>
              </Box>
            ) : (
              <Box gap="2x">
                {scores.map((s) => (
                  <Box
                    key={s.id}
                    backgroundColor="white"
                    borderColor="borderPrimary"
                    borderWidth={1}
                    borderRadius="4x"
                    padding="4x"
                  >
                    <Box flexDirection="row" alignItems="center" justifyContent="space-between">
                      <Box>
                        <RText type="l2" fontWeight="bold" color="black">
                          {s.subject} • {s.gameMode}
                        </RText>
                        <RText type="l3" color="gray">
                          {s.level}
                        </RText>
                      </Box>
                      <Box alignItems="flex-end">
                        <RText type="h4" fontWeight="bold" color="black">
                          {s.totalScore}
                        </RText>
                        <RText type="l4" color="gray">
                          {new Date(s.timestamp).toLocaleDateString()}
                        </RText>
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
            <Space size="10x" />
        </Box>
      </ScrollView>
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
  scroll: {
    paddingTop: 16,
    paddingBottom: 24,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default KidScores;

