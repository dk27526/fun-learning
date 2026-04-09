import React, { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, TextInput, View, ScrollView } from 'react-native';
import { RText, Space } from '@/components/ui-kit';
import { Entypo, Ionicons } from '@expo/vector-icons';
import { playButton } from '@/services/Sfx';

type Props = {
  visible: boolean;
  onClose: () => void;
  onAdd: (reason: string, count: number) => void;
  kidName: string;
  /** When opening for edit, pre-select preset or custom reason and count. */
  initialReason?: string;
  initialCount?: number;
  variant?: 'add' | 'edit';
};

const PRESET_REASONS = [
  'Cleaned Room 🧹',
  'Homework 📚',
  'Chores 🧺',
  'Sharing 🤝',
  'Ate Veggies 🥦',
  'Brushed Teeth 🦷',
  'Polite 😊',
  'Listening 👂',
];

const AddStarModal: React.FC<Props> = ({
  visible,
  onClose,
  onAdd,
  kidName,
  initialReason,
  initialCount,
  variant = 'add',
}) => {
  const [reason, setReason] = useState('');
  const [customReason, setCustomReason] = useState('');
  const [count, setCount] = useState(1);

  const maxCount = variant === 'edit' ? 99 : 10;

  useEffect(() => {
    if (!visible) return;
    if (initialReason !== undefined || initialCount !== undefined) {
      const raw = (initialReason ?? '').trim();
      const presetHit = PRESET_REASONS.find((p) => p === raw);
      if (presetHit) {
        setReason(presetHit);
        setCustomReason('');
      } else if (raw) {
        setReason('');
        setCustomReason(raw);
      } else {
        setReason('');
        setCustomReason('');
      }
      const n = initialCount ?? 1;
      setCount(Math.min(maxCount, Math.max(1, Math.floor(Number(n)) || 1)));
    } else {
      setReason('');
      setCustomReason('');
      setCount(1);
    }
  }, [visible, initialReason, initialCount, maxCount]);

  const handleAdd = () => {
    const finalReason = customReason.trim() || reason || 'Good job!';
    onAdd(finalReason, count);
    onClose();
  };

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={() => void 0}>
          <View style={styles.header}>
            <Pressable onPress={() => { playButton(); onClose(); }} style={styles.closeIcon}>
              <Entypo name="cross" size={22} color="#451a03" />
            </Pressable>
            <View style={styles.trophyBadge}>
              <Ionicons name="trophy" size={32} color="#eab308" />
            </View>
            <RText type="h6" fontWeight="bold" align="center" style={styles.headerText}>
              Great Job, {kidName}!
            </RText>
          </View>

          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            <View style={styles.counterSection}>
              <RText type="l3" fontWeight="bold" color="gray" style={styles.sectionLabel}>
                {variant === 'edit' ? 'Number of stars' : 'Stars to Add'}
              </RText>
              <View style={styles.counterRow}>
                <Pressable
                  onPress={() => { playButton(); setCount(Math.max(1, count - 1)); }}
                  style={({ pressed }) => [
                    styles.counterButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <RText type="h4" fontWeight="bold" color="gray">-</RText>
                </Pressable>
                <View style={styles.counterValue}>
                  <RText type="h2" fontWeight="bold" color="blue">
                    {count}
                  </RText>
                </View>
                <Pressable
                  onPress={() => { playButton(); setCount(Math.min(maxCount, count + 1)); }}
                  style={({ pressed }) => [
                    styles.counterButton,
                    styles.counterButtonPrimary,
                    pressed && styles.pressed,
                  ]}
                >
                  <RText type="h4" fontWeight="bold" color="white">+</RText>
                </Pressable>
              </View>
            </View>

            <Space size="4x" />

            <View style={styles.reasonSection}>
              <RText type="l3" fontWeight="bold" color="gray" style={styles.sectionLabel}>
                What for?
              </RText>
              <View style={styles.reasonGrid}>
                {PRESET_REASONS.map(r => {
                  const isSelected = reason === r && !customReason;
                  return (
                    <Pressable
                      key={r}
                      onPress={() => { playButton(); setReason(r); setCustomReason(''); }}
                      style={[
                        styles.reasonButton,
                        isSelected && styles.reasonButtonActive,
                      ]}
                    >
                      <RText type="l3" style={isSelected ? styles.reasonTextActive : styles.reasonText}>
                        {r}
                      </RText>
                    </Pressable>
                  );
                })}
              </View>
              <TextInput
                value={customReason}
                onChangeText={setCustomReason}
                placeholder="✨ Something else..."
                placeholderTextColor="#94a3b8"
                style={styles.customInput}
              />
            </View>

            <Space size="4x" />

            <Pressable
              onPress={() => { playButton(); handleAdd(); }}
              style={({ pressed }) => [
                styles.addButton,
                pressed && styles.pressed,
              ]}
            >
              <RText type="h6" fontWeight="bold" color="white">
                {variant === 'edit' ? 'Save changes ⭐️' : 'Add Stars! ⭐️'}
              </RText>
            </Pressable>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: 'white',
    borderRadius: 24,
    overflow: 'hidden',
  },
  header: {
    backgroundColor: '#facc15',
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 32,
    alignItems: 'center',
  },
  headerText: {
    color: '#451a03',
  },
  trophyBadge: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 999,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  closeIcon: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 999,
    padding: 6,
  },
  content: {
    padding: 16,
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  counterSection: {
    alignItems: 'center',
  },
  sectionLabel: {
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: '#f8fafc',
    padding: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  counterButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterButtonPrimary: {
    backgroundColor: '#6366f1',
    borderColor: '#4338ca',
    shadowColor: '#4338ca',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 3,
  },
  counterValue: {
    minWidth: 60,
    alignItems: 'center',
  },
  reasonSection: {
    alignItems: 'center',
  },
  reasonGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  reasonButton: {
    width: '48%',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 12,
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reasonButtonActive: {
    backgroundColor: '#e0e7ff',
    borderColor: '#6366f1',
  },
  reasonText: {
    color: '#475569',
  },
  reasonTextActive: {
    color: '#4338ca',
  },
  customInput: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    textAlign: 'center',
    color: '#0f172a',
  },
  addButton: {
    backgroundColor: '#f59e0b',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#b45309',
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#b45309',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
});

export default AddStarModal;
