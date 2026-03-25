import React, { useEffect, useState } from 'react';
import { StyleSheet, View, ImageBackground, Pressable, Animated, ScrollView, useWindowDimensions } from 'react-native';
import { ScreenContainer } from '@/components';
import { Box, RText, Space } from '@/components/ui-kit';
import { Kid, StarRecord } from '@/types';
import { clearSelectedKidId, createKid, deleteKid, getSelectedKidId, loadKids, saveKids, setSelectedKidId } from '@/services/ProfilesService';
import MathModal from './components/MathModal';
import ProfileManagerModal from './components/ProfileManagerModal';
import KidCard from './components/KidCard';
import AddStarModal from './components/AddStarModal';
import { Octicons, Ionicons } from '@expo/vector-icons';
import { playButton } from '@/services/Sfx';
import BottomBar from '@/navigation/BottomBar';

const Profiles = () => {
  const [kids, setKids] = useState<Kid[]>([]);
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('⭐️');
  const [color, setColor] = useState('#60a5fa');
  const [mathModalVisible, setMathModalVisible] = useState(false);
  const [profileManagerVisible, setProfileManagerVisible] = useState(false);
  const [settingsScale] = useState(new Animated.Value(1));
  const { width } = useWindowDimensions();
  const isWide = width >= 768;
  const [addStarState, setAddStarState] = useState<{ isOpen: boolean; kidId: string | null }>({ isOpen: false, kidId: null });
  const [pendingAction, setPendingAction] = useState<
    | { type: 'create'; payload: { name: string; avatar: string; color: string } }
    | { type: 'delete'; payload: { id: string } }
    | { type: 'settings' }
    | null
  >(null);
  const [selectedKidId, setSelectedKidIdState] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    loadKids().then(data => {
      if (mounted) setKids(Array.isArray(data) ? data : []);
    });
    getSelectedKidId().then(id => {
      if (mounted) setSelectedKidIdState(id);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    saveKids(kids);
  }, [kids]);

  const handleCreate = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setPendingAction({ type: 'create', payload: { name: trimmed, avatar, color } });
    setMathModalVisible(true);
  };

  const handleDelete = (id: string) => {
    setPendingAction({ type: 'delete', payload: { id } });
    setMathModalVisible(true);
  };

  const handleSelectKid = async (id: string) => {
    playButton();
    setSelectedKidIdState(id);
    await setSelectedKidId(id);
  };

  const handleMathSuccess = () => {
    if (!pendingAction) return;
    if (pendingAction.type === 'create') {
      setKids(prev => createKid(prev, pendingAction.payload));
      setName('');
    }
    if (pendingAction.type === 'delete') {
      setKids(prev => deleteKid(prev, pendingAction.payload.id));
      if (selectedKidId === pendingAction.payload.id) {
        setSelectedKidIdState(null);
        clearSelectedKidId();
      }
    }
    if (pendingAction.type === 'settings') {
      setProfileManagerVisible(true);
    }
    setPendingAction(null);
  };

  const handleMathClose = () => {
    setPendingAction(null);
    setMathModalVisible(false);
  };

  const handleOpenSettings = () => {
    playButton();
    setPendingAction({ type: 'settings' });
    setMathModalVisible(true);
  };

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
        return { ...kid, stars: [...kid.stars, newStar] };
      }
      return kid;
    }));
  };

  return (
    <ScreenContainer>
      <ImageBackground
        source={require('@/assets/png/bg.png')}
        resizeMode="cover"
        style={styles.background}
      />
      <MathModal
        visible={mathModalVisible}
        onClose={handleMathClose}
        onSuccess={handleMathSuccess}
      />
      <ProfileManagerModal
        visible={profileManagerVisible}
        onClose={() => setProfileManagerVisible(false)}
        kids={kids}
        onAddKid={(kid) => setKids(prev => createKid(prev, kid))}
        onDeleteKid={(id) => setKids(prev => deleteKid(prev, id))}
      />
      <AddStarModal
        visible={addStarState.isOpen}
        onClose={() => setAddStarState({ isOpen: false, kidId: null })}
        onAdd={handleAddStar}
        kidName={kids.find(k => k.id === addStarState.kidId)?.name || ''}
      />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          {/* Navbar */}
          <Box flexDirection="row" alignItems="center" justifyContent="space-between">
            <Pressable
              onPress={() => playButton()}
              style={styles.logoButton}
            >
              <RText type="h4">⭐️</RText>
              <RText type="h4" fontWeight="bold" color="black">
                StarJar
              </RText>
            </Pressable>
            <Pressable
              onPress={handleOpenSettings}
              onPressIn={() => Animated.spring(settingsScale, { toValue: 0.92, useNativeDriver: true }).start()}
              onPressOut={() => Animated.spring(settingsScale, { toValue: 1, useNativeDriver: true }).start()}
            >
              <Animated.View style={[styles.settingsButton, { transform: [{ scale: settingsScale }] }]}>
                <Ionicons name="settings-outline" size={24} color="gray" />
              </Animated.View>
            </Pressable>
          </Box>

          <Box gap="2x">
            <RText type="l1" fontWeight="bold" color="black">
              Who's being awesome?
            </RText>
            {kids.length === 0 ? (
              <Box alignItems="center" padding="4x" backgroundColor='white' borderWidth={2} borderColor='gray100' paddingVertical='8x'>
                <Box padding="5x" borderRadius="10x" backgroundColor="blue200">
                  <Octicons name="person-add" size={26} color="blue" />
                </Box>
                <Space size="3x" />
                <RText type="l1" color="black" fontWeight="bold">
                  No kid yet?
                </RText>
                <Space size="1x" />
                <RText type="l2" color="gray">
                  Ask your parent to set up a profile in settings!
                </RText>
                <Space size="6x" />
                <Pressable
                  style={({ pressed }) => [
                    styles.openSettingsButton,
                    pressed && styles.pressed,
                  ]}
                  onPress={handleOpenSettings}
                >
                  <RText type="l2" color="white" fontWeight="bold">
                    Open Settings
                  </RText>
                </Pressable>
              </Box>
            ) : (
              <View style={[styles.cardsGrid, isWide && styles.cardsGridWide]}>
                {kids.map(kid => (
                <View key={kid.id} style={[styles.cardWrap, isWide && styles.cardWrapWide]}>
                    <KidCard
                      kid={kid}
                      selected={kid.id === selectedKidId}
                      onSelectKid={handleSelectKid}
                      onAddStar={(kidId) => setAddStarState({ isOpen: true, kidId })}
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

export default Profiles;
