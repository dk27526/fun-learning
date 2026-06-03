import React, { useCallback, useState } from 'react';
import { ImageBackground, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { ScreenContainer } from '@/components';
import { Box, Col, RText, Space } from '@/components/ui-kit';
import { GameResult } from '@/types';
import { removeOrphanGameResults } from '@/services/GameResultsService';
import { loadKids } from '@/services/ProfilesService';
import BottomBar from '@/navigation/BottomBar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { bottomBarContentPadding } from '@/navigation/layoutInsets';
import GameTopOverlay from '@/components/game/GameTopOverlay';
import { useNavFunc } from '@/navigation/useNavFunc';

const formatDate = (timestamp: number) => {
  try {
    return new Date(timestamp).toLocaleString();
  } catch {
    return '';
  }
};

const Results = () => {
  const insets = useSafeAreaInsets();
  const { navigate } = useNavFunc();
  const [results, setResults] = useState<GameResult[]>([]);
  const [kidColors, setKidColors] = useState<Record<string, string>>({});
  const [expandedByKid, setExpandedByKid] = useState<Record<string, boolean>>({});

  const refresh = useCallback(async () => {
    const [list, kids] = await Promise.all([removeOrphanGameResults(), loadKids()]);
    const colors = (Array.isArray(kids) ? kids : []).reduce<Record<string, string>>((acc, kid) => {
      acc[kid.id] = kid.color || '#ffffff';
      return acc;
    }, {});
    setResults(Array.isArray(list) ? list : []);
    setKidColors(colors);
  }, []);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );

  const groupedByKid = results.reduce<Record<string, { kidName: string; items: GameResult[] }>>((acc, item) => {
    if (!acc[item.kidId]) {
      acc[item.kidId] = { kidName: item.kidName, items: [] };
    }
    acc[item.kidId].items.push(item);
    return acc;
  }, {});

  const getColor = (score: number, total: number) => {
    if (!total) return 'gray';
    const ratio = score / total;
    if (ratio >= 0.8) {
      return 'green';
    } else if (ratio >= 0.6) {
      return 'yellow';
    } else {
      return 'red';
    }
  };
  return (
    <ScreenContainer withSafeView={false}>
      <ImageBackground
        source={require('@/assets/png/dotBg.png')}
        resizeMode="repeat"
        style={styles.background}
      />
      <GameTopOverlay
        top={insets.top + 8}
        onBack={() => navigate('Tabs', { screen: 'Home' })}
        backButton
        title="Kết quả"
      />
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingBottom: bottomBarContentPadding(insets.bottom),
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Box padding="4x" gap="4x" style={{ paddingTop: 8 }}>
          <Box>
            <RText type="l3" color="gray">
              Lịch sử chơi của bé
            </RText>
          </Box>

          {results.length === 0 ? (
            <Box style={styles.emptyBox}>
              <RText type="l2" color="gray" align="center">
                Bé chưa hoàn thành bài học nào. Hoàn thành bài học để xem lịch sử chơi.
              </RText>
            </Box>
          ) : (
            Object.entries(groupedByKid).map(([kidId, group]) => {
              const sortedItems = [...group.items].sort((a, b) => b.timestamp - a.timestamp);
              const isExpanded = !!expandedByKid[kidId];
              const visibleItems = isExpanded ? sortedItems : sortedItems.slice(0, 3);
              const hasMoreThanThree = sortedItems.length > 3;

              return (
                <View
                  key={kidId}
                  style={[
                    styles.kidSection,
                    { backgroundColor: kidColors[kidId] || '#ffffff' },
                  ]}
                >
                  <RText type="h5" fontWeight="bold" color="black">
                    {group.kidName}
                  </RText>
                  <Space size="2x" />
                  <ScrollView
                    style={styles.kidResultsList}
                    contentContainerStyle={styles.kidResultsListContent}
                    showsVerticalScrollIndicator={true}
                    nestedScrollEnabled
                  >
                    {visibleItems.map(result => {
                      const scoreValue = result.score;
                      const total = result.totalQuestions;
                      return (
                      <View key={result.id} style={styles.resultRow}>
                        <Col>
                          <RText type="l3" fontWeight="bold" color="black">
                            {result.subject}
                          </RText>
                          <RText type="l4" color="gray">
                            {result.level}
                          </RText>
                        </Col>
                        <Col alignItems="flex-end">
                          <RText type="l3" color={getColor(scoreValue, total)} fontWeight="bold">
                            {scoreValue}/{total}
                          </RText>
                          <RText type="l4" color="gray">
                            {formatDate(result.timestamp)}
                          </RText>
                        </Col>
                      </View>
                      );
                    })}
                  </ScrollView>
                  {hasMoreThanThree ? (
                    <Pressable
                      onPress={() =>
                        setExpandedByKid((prev) => ({
                          ...prev,
                          [kidId]: !isExpanded,
                        }))
                      }
                      style={styles.showMoreButton}
                    >
                      <RText type="l4" fontWeight="bold" color="blue">
                        {isExpanded ? 'Rút gọn' : `Hiển thị thêm (${sortedItems.length - 3})`}
                      </RText>
                    </Pressable>
                  ) : null}
                </View>
              );
            })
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
  emptyBox: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 14,
    padding: 20,
  },
  kidSection: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  kidResultsList: {
    maxHeight: 380,
  },
  kidResultsListContent: {
    paddingBottom: 2,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    padding: 10,
    borderRadius: 16,
    backgroundColor: 'white',
    borderTopColor: '#f1f5f9',
    marginTop: 10,
    gap: 2,
  },
  showMoreButton: {
    alignSelf: 'center',
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.65)',
  },
});

export default Results;
