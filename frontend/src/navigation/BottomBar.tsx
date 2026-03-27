import React from 'react';
import { SvgChild, SvgHome2, SvgStar } from '@/assets/svg';
import SCREENS from '@/screens/info';
import { useConfigColors } from '@/components';
import { useTranslation } from '@/i18n/context';
import { Animated, Modal, Pressable, StyleSheet, View } from 'react-native';
import { Home, StarJar } from '@/screens';
import { playButton } from '@/services/Sfx';
import { useNavFunc } from './useNavFunc';
import { clearSelectedKidId, createKid, deleteKid, getSelectedKidId, loadKids, saveKids, setSelectedKidId } from '@/services/ProfilesService';
import { Kid } from '@/types';
import { Box, Button, RText, Space } from '@/components/ui-kit';
import { useFocusEffect } from '@react-navigation/native';
import ProfileManagerModal from '@/screens/profile/components/ProfileManagerModal';
import MathModal from '@/screens/profile/components/MathModal';
import { Octicons } from '@expo/vector-icons';


const BottomTabNavigation = () => {
  const colors = useConfigColors();
  const { t } = useTranslation();
  const { navigate } = useNavFunc();
  const [selectedKid, setSelectedKid] = React.useState<Kid | null>(null);
  const [kids, setKids] = React.useState<Kid[]>([]);
  const [childPickerVisible, setChildPickerVisible] = React.useState(false);
  const [profileManagerVisible, setProfileManagerVisible] = React.useState(false);
  const [mathModalVisible, setMathModalVisible] = React.useState(false);

  const tabs = [
    { icon: SvgChild, screen: SCREENS.StarJar, component: StarJar, name: 'child' },
    { icon: SvgHome2, screen: SCREENS.Home, component: Home, name: 'home' },
    { icon: SvgStar, screen: SCREENS.StarJar, component: StarJar, name: 'star-jar' },
  ];
  const scales = React.useRef(tabs.map(() => new Animated.Value(1))).current;

  useFocusEffect(
    React.useCallback(() => {
      const loadSelectedKid = async () => {
        const [kidsData, selectedKidId] = await Promise.all([loadKids(), getSelectedKidId()]);
        setKids(kidsData);
        setSelectedKid(kidsData.find(k => k.id === selectedKidId) || null);
      };
      loadSelectedKid();
    }, [])
  );

  React.useEffect(() => {
    saveKids(kids);
  }, [kids]);

  const handleSelectKid = async (kid: Kid) => {
    playButton();
    await setSelectedKidId(kid.id);
    setSelectedKid(kid);
    setChildPickerVisible(false);
    navigate('Tabs', {
      screen: SCREENS.Home.name,
      params: { selectedKidId: kid.id, selectedKidUpdatedAt: Date.now() },
    });
  };

  return (
    <>
      <View style={[styles.bar, { backgroundColor: selectedKid ? selectedKid?.color : '#6EE7D8' }]}>
        {tabs.map((tab, index) => {
          return (
            <Pressable
              onPress={() => {
                playButton();
                if (tab.name === 'child') {
                  setChildPickerVisible(true);
                  return;
                }
                navigate('Tabs', { screen: tab.screen.name });
              }}
              onPressIn={() => Animated.spring(scales[index], { toValue: 0.9, useNativeDriver: true }).start()}
              onPressOut={() => Animated.spring(scales[index], { toValue: 1, useNativeDriver: true }).start()}
              key={tab.name}
              style={styles.tab}
            >
              <Animated.View style={{ transform: [{ scale: scales[index] }] }}>
                <tab.icon width={42} height={42} fill="white" />
              </Animated.View>
            </Pressable>
          )
        })}
      </View>
      <Modal
        visible={childPickerVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setChildPickerVisible(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setChildPickerVisible(false)}>
          <Pressable style={styles.modalCard} onPress={() => { }}>
            <RText type="h4" fontWeight="bold" color="black">Select Child</RText>
            <View style={styles.modalList}>
              {kids.length === 0 ? (
                <View style={{alignItems: 'center'}}>
                  <Box padding="5x" borderRadius="10x" backgroundColor="blue200">
                    <Octicons name="person-add" size={26} color="blue" />
                  </Box>
                  <Space size="3x" />
                  <RText type="l2" color="black" fontWeight="bold">No child profile yet</RText>
                </View>
              ) : kids.map(kid => (
                <Pressable
                  key={kid.id}
                  style={[
                    styles.kidItem,
                    selectedKid?.id === kid.id && styles.kidItemSelected,
                  ]}
                  onPress={() => handleSelectKid(kid)}
                >
                  <View style={[styles.kidAvatar, { backgroundColor: kid.color }]}>
                    <RText type="l2">{kid.avatar}</RText>
                  </View>
                  <RText type="l2" fontWeight="bold" color="black">{kid.name}</RText>
                </Pressable>
              ))}
              <Button
                title='Manage children'
                titleProps={{
                  fontWeight: 'bold',
                  color: 'white',
                }}
                backgroundColor='blue500'
                onPress={() => {
                  playButton();
                  setChildPickerVisible(false);
                  setMathModalVisible(true);
                }}
              />
            </View>
          </Pressable>
        </Pressable>
      </Modal>
      <MathModal
        visible={mathModalVisible}
        onClose={() => setMathModalVisible(false)}
        onSuccess={() => {
          setMathModalVisible(false);
          setProfileManagerVisible(true);
        }}
      />
      <ProfileManagerModal
        visible={profileManagerVisible}
        onClose={() => setProfileManagerVisible(false)}
        kids={kids}
        onAddKid={(kid) => setKids(prev => createKid(prev, kid))}
        onDeleteKid={(id) => {
          setKids(prev => deleteKid(prev, id));
          if (selectedKid?.id === id) {
            setSelectedKid(null);
            clearSelectedKidId();
          }
        }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    right: 20,
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 35,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  modalCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  modalList: {
    gap: 10,
  },
  kidItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  kidItemSelected: {
    borderColor: '#10b981',
    borderWidth: 2,
  },
  kidAvatar: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    padding: 6,
    borderRadius: 12,
  },
  iconWrapActive: {
    borderWidth: 2,
    borderColor: '#85d6ff',
    backgroundColor: '#ddf2fe',
    zIndex: 0,
  },
});

export default BottomTabNavigation
