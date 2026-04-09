import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Modal, Pressable, StyleSheet, ScrollView, View } from 'react-native';
import { RText, Space } from '@/components/ui-kit';
import { Entypo, Feather } from '@expo/vector-icons';
import { playButton } from '@/services/Sfx';
import type { Kid, StarRecord } from '@/types';
import AddStarModal from './AddStarModal';
import MathModal from './MathModal';
import { MathIntent } from '@/navigation/BottomBar';

type Props = {
  visible: boolean;
  onClose: () => void;
  kid: Kid | null;
  onUpdateStarRecord?: (kidId: string, starId: string, updates: Pick<StarRecord, 'reason' | 'count'>) => void;
  onDeleteStarRecord?: (kidId: string, starId: string) => void;
};

const formatWhen = (ts: number) => {
  try {
    return new Date(ts).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return '';
  }
};

const StarHistoryModal: React.FC<Props> = ({
  visible,
  onClose,
  kid,
  onUpdateStarRecord,
  onDeleteStarRecord,
}) => {
  const [editingStarId, setEditingStarId] = useState<string | null>(null);

  useEffect(() => {
    if (!visible) setEditingStarId(null);
  }, [visible]);

  const rows = useMemo(() => {
    const list = kid?.stars ? [...kid.stars] : [];
    list.sort((a, b) => b.timestamp - a.timestamp);
    return list;
  }, [kid]);

  const editingRecord =
    editingStarId && kid
      ? (Array.isArray(kid.stars) ? kid.stars : []).find((s) => s.id === editingStarId)
      : undefined;

  const total = rows.reduce((s, r) => s + (r.count || 0), 0);
  const headerTint = kid?.color || '#bfdbfe';

  const confirmDelete = (r: StarRecord) => {
    if (!kid || !onDeleteStarRecord) return;
    playButton();
    Alert.alert(
      'Remove this star?',
      r.reason || 'This entry will be removed from history.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            onDeleteStarRecord(kid.id, r.id);
            if (editingStarId === r.id) setEditingStarId(null);
          },
        },
      ],
    );
  };

  const closeEditModal = () => setEditingStarId(null);

  const handleEditSave = (reason: string, count: number) => {
    if (!kid || !editingStarId || !onUpdateStarRecord) return;
    onUpdateStarRecord(kid.id, editingStarId, { reason, count });
  };

  return (
    <>
      <AddStarModal
        visible={!!editingStarId && !!editingRecord}
        onClose={closeEditModal}
        onAdd={handleEditSave}
        kidName={kid?.name ?? ''}
        variant="edit"
        initialReason={editingRecord?.reason}
        initialCount={editingRecord?.count}
      />
      <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
        <Pressable style={styles.backdrop} onPress={onClose}>
          <Pressable style={styles.card} onPress={() => void 0}>
            <View style={[styles.header, { backgroundColor: headerTint }]}>
              <Pressable onPress={() => { playButton(); onClose(); }} style={styles.closeIcon}>
                <Entypo name="cross" size={22} color="#451a03" />
              </Pressable>
              <RText type="h5" fontWeight="bold" align="center" color="black" numberOfLines={1}>
                {kid?.name ? `${kid.name}'s stars` : 'Star history'}
              </RText>
              <RText type="l3" color="gray" align="center">
                {total} total {total === 1 ? 'star' : 'stars'}
              </RText>
            </View>

            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
            >
              {rows.length === 0 ? (
                <View style={styles.empty}>
                  <RText type="l2" color="gray" align="center">
                    No stars yet. Tap “Add Star” on the card to celebrate something awesome!
                  </RText>
                </View>
              ) : (
                rows.map((r: StarRecord) => (
                  <View key={r.id} style={styles.row}>
                    <View style={styles.rowTop}>
                      <RText type="l2" fontWeight="bold" color="black" style={styles.reason}>
                        {r.reason || 'Star'}
                      </RText>
                      <View style={styles.rowActions}>
                        <View style={styles.countPill}>
                          <RText type="l2" fontWeight="bold" style={styles.countText}>
                            +{r.count ?? 1}
                          </RText>
                          <RText type="l3">⭐️</RText>
                        </View>
                        {onUpdateStarRecord ? (
                          <Pressable
                            hitSlop={6}
                            style={styles.iconBtn}
                            onPress={() => {
                              playButton();
                              setEditingStarId(r.id);
                            }}
                          >
                            <Feather name="edit-2" size={18} color="#2563eb" />
                          </Pressable>
                        ) : null}
                        {onDeleteStarRecord ? (
                          <Pressable
                            hitSlop={6}
                            style={styles.iconBtn}
                            onPress={() => confirmDelete(r)}
                          >
                            <Feather name="trash-2" size={18} color="#dc2626" />
                          </Pressable>
                        ) : null}
                      </View>
                    </View>
                    <RText type="l3" color="gray">
                      {formatWhen(r.timestamp)}
                    </RText>
                  </View>
                ))
              )}
              <Space size="2x" />
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    maxHeight: '78%',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#e7e2d6',
    overflow: 'hidden',
    backgroundColor: '#ffffff',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 44,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1ede4',
  },
  closeIcon: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 2,
    borderRadius: 100,
    padding: 6,
    backgroundColor: 'white',
  },
  scroll: {
    maxHeight: 420,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
    backgroundColor: 'white',
  },
  empty: {
    paddingVertical: 24,
    paddingHorizontal: 8,
  },
  row: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 10,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e8e4dc',
  },
  rowTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 6,
  },
  rowActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 0,
  },
  iconBtn: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: '#f1f5f9',
  },
  reason: {
    flex: 1,
  },
  countPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#fef3c7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  countText: {
    color: '#b45309',
  },
});

export default StarHistoryModal;
