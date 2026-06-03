import React, { useEffect, useRef, useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons, Octicons } from '@expo/vector-icons';
import { Box, Button, RText, Space } from '@/components/ui-kit';
import { playButton } from '@/services/Sfx';
import { deleteGameResultsByKidId } from '@/services/GameResultsService';
import {
  clearSelectedKidId,
  createKid,
  deleteKid,
  getSelectedKidId,
  loadKids,
  saveKids,
  setSelectedKidId,
} from '@/services/ProfilesService';
import { Kid } from '@/types';
import MathModal from '@/screens/profile/components/MathModal';
import CreateAccountModal from '@/screens/profile/components/CreateAccountModal';

export type MathIntent = 'add' | { deleteId: string };

type Props = {
  visible: boolean;
  onClose: () => void;
  onKidsUpdated?: (kids: Kid[], selectedKid: Kid | null) => void;
};

const ProfilePickerModal: React.FC<Props> = ({
  visible,
  onClose,
  onKidsUpdated,
}) => {
  const [kids, setKids] = useState<Kid[]>([]);
  const [selectedKid, setSelectedKid] = useState<Kid | null>(null);
  const [createAccountVisible, setCreateAccountVisible] = useState(false);
  const [mathModalVisible, setMathModalVisible] = useState(false);
  const mathIntentRef = useRef<MathIntent | null>(null);
  const kidsHydratedRef = useRef(false);

  useEffect(() => {
    if (!visible) return;
    let active = true;
    (async () => {
      const [kidsData, selectedKidId] = await Promise.all([loadKids(), getSelectedKidId()]);
      if (!active) return;
      kidsHydratedRef.current = true;
      const list = Array.isArray(kidsData) ? kidsData : [];
      setKids(list);
      setSelectedKid(list.find((k) => k.id === selectedKidId) || null);
    })();
    return () => {
      active = false;
    };
  }, [visible]);

  useEffect(() => {
    if (!kidsHydratedRef.current) return;
    saveKids(kids);
  }, [kids]);

  const handleSelectKid = async (kid: Kid) => {
    playButton();
    await setSelectedKidId(kid.id);
    setSelectedKid(kid);
    onKidsUpdated?.(kids, kid);
    onClose();
  };

  const openMathForAdd = () => {
    playButton();
    mathIntentRef.current = 'add';
    onClose();
    setMathModalVisible(true);
  };

  const handleMathSuccess = () => {
    const intent = mathIntentRef.current;
    setMathModalVisible(false);
    if (intent === 'add') {
      mathIntentRef.current = null;
      setCreateAccountVisible(true);
      return;
    }
    if (intent && typeof intent === 'object' && 'deleteId' in intent) {
      mathIntentRef.current = null;
      const id = intent.deleteId;
      kidsHydratedRef.current = true;
      setKids((prev) => {
        const next = deleteKid(prev, id);
        if (selectedKid?.id === id) {
          setSelectedKid(null);
          clearSelectedKidId();
          onKidsUpdated?.(next, null);
        }
        return next;
      });
      deleteGameResultsByKidId(id).catch(() => void 0);
    }
  };

  const handleMathClose = () => {
    setMathModalVisible(false);
    mathIntentRef.current = null;
  };

  return (
    <>
      <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
        <Pressable style={styles.modalBackdrop} onPress={onClose}>
          <Pressable style={styles.modalCard} onPress={() => {}}>
            <RText type="h4" fontWeight="bold" color="black">
              Ai đã sẵn sàng để học nào?
            </RText>
            <View style={styles.modalList}>
              {kids.length === 0 ? (
                <View style={{ alignItems: 'center' }}>
                  <Box padding="5x" borderRadius="10x" backgroundColor="blue200">
                    <Octicons name="person-add" size={26} color="blue" />
                  </Box>
                  <Space size="3x" />
                  <RText type="l2" color="black" fontWeight="bold">
                    Chưa có hồ sơ của bé
                  </RText>
                  <Space size="3x" />
                  <Button
                    title="Thêm hồ sơ"
                    titleProps={{ fontWeight: 'bold', color: 'white' }}
                    backgroundColor="blue500"
                    onPress={openMathForAdd}
                  />
                </View>
              ) : (
                kids.map((kid) => (
                  <View
                    key={kid.id}
                    style={[styles.kidItem, selectedKid?.id === kid.id && styles.kidItemSelected]}
                  >
                    <Pressable style={styles.kidItemMain} onPress={() => handleSelectKid(kid)}>
                      <View style={[styles.kidAvatar, { backgroundColor: kid.color }]}>
                        <RText type="l2">{kid.avatar}</RText>
                      </View>
                      <RText type="l2" fontWeight="bold" color="black">
                        {kid.name}
                      </RText>
                    </Pressable>
                    <Pressable
                      style={styles.kidDelete}
                      onPress={() => {
                        playButton();
                        mathIntentRef.current = { deleteId: kid.id };
                        setMathModalVisible(true);
                      }}
                      hitSlop={8}
                    >
                      <Ionicons name="trash-outline" size={22} color="#ef4444" />
                    </Pressable>
                  </View>
                ))
              )}
              {kids.length > 0 ? (
                <Button
                  title="Thêm hồ sơ"
                  titleProps={{ fontWeight: 'bold', color: 'white' }}
                  backgroundColor="blue500"
                  onPress={openMathForAdd}
                />
              ) : null}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
      <MathModal visible={mathModalVisible} onClose={handleMathClose} onSuccess={handleMathSuccess} />
      <CreateAccountModal
        visible={createAccountVisible}
        onClose={() => setCreateAccountVisible(false)}
        onSuccess={() => {}}
        onCreate={(kid) => {
          kidsHydratedRef.current = true;
          setKids((prev) => createKid(prev, kid));
        }}
      />
    </>
  );
};

const styles = StyleSheet.create({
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
    gap: 6,
    paddingVertical: 6,
    paddingLeft: 10,
    paddingRight: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  kidItemMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
  },
  kidDelete: {
    padding: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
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
});

export default ProfilePickerModal;
