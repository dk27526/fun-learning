import React, { useState } from 'react';
import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { playButton } from '@/services/Sfx';
import { speakEnglish, speakVietnamese, stopSpeaking } from '@/services/ReadingVoice';
import { useCommonStore } from '@/stores/Common';

const DEFAULT_KID_ACCENT = '#6EE7D8';

type Props = {
  text: string;
  language?: 'vi' | 'en';
  /** Override accent; defaults to selected kid color from store. */
  accentColor?: string;
  style?: ViewStyle;
};

const SpeakCornerButton: React.FC<Props> = ({ text, language = 'vi', accentColor, style }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const kids = useCommonStore((state) => state.kids);
  const selectedKidId = useCommonStore((state) => state.selectedKidId);
  const safeKids = Array.isArray(kids) ? kids : [];
  const selectedKid = safeKids.find((kid) => kid.id === selectedKidId) ?? null;
  const kidAccent = accentColor ?? selectedKid?.color ?? DEFAULT_KID_ACCENT;

  const handlePress = () => {
    playButton();
    const trimmed = text.trim();
    if (!trimmed) return;

    const callbacks = {
      onStart: () => setIsSpeaking(true),
      onDone: () => setIsSpeaking(false),
      onStopped: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    };

    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    const speak = language === 'en' ? speakEnglish : speakVietnamese;
    void speak(trimmed, undefined, callbacks);
  };

  return (
    <Pressable
      onPress={handlePress}
      hitSlop={8}
      style={[
        styles.button,
        { backgroundColor: kidAccent },
        isSpeaking && styles.buttonActive,
        style,
      ]}
    >
      <Feather name={isSpeaking ? 'volume-2' : 'volume'} size={20} color="#1f2937" />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 2,
    padding: 8,
    borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },
  buttonActive: {
    opacity: 0.85,
  },
});

export default SpeakCornerButton;
