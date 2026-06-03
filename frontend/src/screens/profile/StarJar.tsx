import React, { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View, ImageBackground, Pressable, ScrollView, useWindowDimensions } from 'react-native';
import { ScreenContainer } from '@/components';
import { Box, RText, Space } from '@/components/ui-kit';
import { Kid, StarRecord } from '@/types';
import { loadKids, saveKids } from '@/services/ProfilesService';
import MathModal from './components/MathModal';
import KidCard from './components/KidCard';
import AddStarModal from './components/AddStarModal';
import StarHistoryModal from './components/StarHistoryModal';
import { sortedStarsWithIds } from './starRecordUtils';
import { Octicons } from '@expo/vector-icons';
import { playButton } from '@/services/Sfx';
import BottomBar from '@/navigation/BottomBar';
import { useFocusEffect } from '@react-navigation/native';

const StarJar = () => {
  const kidsHydratedRef = useRef(false);
  const [kids, setKids] = useState<Kid[]>([]);
  const [mathModalVisible, setMathModalVisible] = useState(false);
  const mathActionRef = useRef<null | { type: 'addStar' | 'history'; kidId: string }>(null);
  const { width } = useWindowDimensions();
  const isWide = width >= 768;
  const [addStarState, setAddStarState] = useState<{ isOpen: boolean; kidId: string | null }>({ isOpen: false, kidId: null });
  const [historyState, setHistoryState] = useState<{ isOpen: boolean; kidId: string | null }>({ isOpen: false, kidId: null });

  useEffect(() => {
    let mounted = true;
    loadKids().then(data => {
      if (mounted) {
        kidsHydratedRef.current = true;
        setKids(Array.isArray(data) ? (data.filter(Boolean) as Kid[]) : []);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      let active = true;
      loadKids().then(data => {
        if (active) {
          kidsHydratedRef.current = true;
          setKids(Array.isArray(data) ? (data.filter(Boolean) as Kid[]) : []);
        }
      });
      return () => {
        active = false;
      };
    }, [])
  );

  useEffect(() => {
    if (!kidsHydratedRef.current) return;
    saveKids(kids);
  }, [kids]);

  // NOTE: Avoid touching kids[0] directly; storage can contain empty/invalid entries.
  const handleAddStar = (reason: string, count: number) => {
    if (!addStarState.kidId) return;
    const newStar: StarRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
      timestamp: Date.now(),
      reason,
      count,
    };
    setKids(prev => prev.map(kid => {
      if (kid.id === addStarState.kidId) {
        const list = Array.isArray(kid.stars) ? kid.stars : [];
        return { ...kid, stars: [...list, newStar] };
      }
      return kid;
    }));
  };

  const handleUpdateStarRecord = (kidId: string, starId: string, updates: Pick<StarRecord, 'reason' | 'count'>) => {
    setKids(prev => prev.map(k => {
      if (k.id !== kidId) return k;
      const normalized = sortedStarsWithIds(k.stars, kidId);
      return {
        ...k,
        stars: normalized.map(s => (s.id === starId ? { ...s, ...updates } : s)),
      };
    }));
  };

  const handleDeleteStarRecord = (kidId: string, starId: string) => {
    setKids(prev => prev.map(k => {
      if (k.id !== kidId) return k;
      const normalized = sortedStarsWithIds(k.stars, kidId);
      return { ...k, stars: normalized.filter(s => s.id !== starId) };
    }));
  };

  const openMathThen = (action: { type: 'addStar' | 'history'; kidId: string }) => {
    playButton();
    mathActionRef.current = action;
    setMathModalVisible(true);
  };

  const handleMathSuccess = () => {
    const action = mathActionRef.current;
    if (!action) return;
    mathActionRef.current = null;
    if (action.type === 'addStar') {
      setAddStarState({ isOpen: true, kidId: action.kidId });
      return;
    }
    if (action.type === 'history') {
      setHistoryState({ isOpen: true, kidId: action.kidId });
    }
  };

  const handleMathClose = () => {
    setMathModalVisible(false);
    mathActionRef.current = null;
  };

  return (
    <>
      <ScreenContainer>
        <ImageBackground
          source={require('@/assets/png/bg.png')}
          resizeMode="cover"
          style={styles.background}
        />
        <AddStarModal
          visible={addStarState.isOpen}
          onClose={() => setAddStarState({ isOpen: false, kidId: null })}
          onAdd={handleAddStar}
          kidName={kids.find(k => k.id === addStarState.kidId)?.name || ''}
        />
        <StarHistoryModal
          visible={historyState.isOpen}
          onClose={() => setHistoryState({ isOpen: false, kidId: null })}
          kid={kids.find(k => k.id === historyState.kidId) || null}
          onUpdateStarRecord={handleUpdateStarRecord}
          onDeleteStarRecord={handleDeleteStarRecord}
        />
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.contentContainer}>
            {/* Navbar */}
            <Box flexDirection="row" alignItems="center" justifyContent="space-between">
              <Pressable
                onPress={() => playButton()}
                style={styles.logoButton}
              >
                <RText type="h4" fontWeight="bold" color="black">
                  Hòm sao
                </RText>
                <RText type="h4">⭐️</RText>
              </Pressable>
            </Box>

            <Box gap="2x">
              <RText type="l1" fontWeight="bold" color="black">
                Bé hôm nay đã ngoan chưa nhỉ?
              </RText>
              <Space size="1x" />
              {kids.length === 0 ? (
                <Box alignItems="center" padding="4x" backgroundColor='white' borderWidth={2} borderColor='gray100' paddingVertical='8x'>
                  <Box padding="5x" borderRadius="10x" backgroundColor="blue200">
                    <Octicons name="person-add" size={26} color="blue" />
                  </Box>
                  <Space size="3x" />
                  <RText type="l1" color="black" fontWeight="bold">
                    Chưa có hồ sơ của bé
                  </RText>
                  <Space size="1x" />
                  <RText type="l2" color="gray">
                    Hãy hỏi phụ huynh để thêm hồ sơ của bé nhé!
                  </RText>
                  <Space size="6x" />
                </Box>
              ) : (
                <View style={[styles.cardsGrid, isWide && styles.cardsGridWide]}>
                  {kids.map(kid => (
                    <View key={kid.id} style={[styles.cardWrap, isWide && styles.cardWrapWide]}>
                      <KidCard
                        kid={kid}
                        onOpenHistory={(kidId) => openMathThen({ type: 'history', kidId })}
                        onAddStar={(kidId) => openMathThen({ type: 'addStar', kidId })}
                        onUpdateStarRecord={handleUpdateStarRecord}
                        onDeleteStarRecord={handleDeleteStarRecord}
                      />
                      <Space size="3x" />
                    </View>
                  ))}
                </View>
              )}
            </Box>
            <Space size="3x" />
          </View>
        </ScrollView>
        <BottomBar />
      </ScreenContainer>
      <MathModal
        visible={mathModalVisible}
        onClose={handleMathClose}
        onSuccess={handleMathSuccess}
      />
    </>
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
  navbar: {
    width: '100%',
  },
  logoButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  settingsButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  contentContainer: {
    flex: 1,
    padding: 16,
    gap: 16,
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    color: '#0f172a',
  },
  inputSmall: {
    flex: 1,
  },
  emptyBox: {
    // alignSelf: 'center',
    // width: '100%',
    // maxWidth: 500,
  },
  cardsGrid: {
    width: '100%',
    gap: 16,
  },
  cardsGridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardWrap: {
    width: '100%',
  },
  cardWrapWide: {
    width: '48%',
  },
  content: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
  },
  centerSection: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  openSettingsButton: {
    backgroundColor: '#6366F1', // tím xanh
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
});

export default StarJar;
