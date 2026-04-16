import * as Speech from 'expo-speech';
let hasVietnameseVoice: boolean | null = null;


// Remove emoji/icons and non-verbal pictographs to avoid TTS reading them
function sanitizeForSpeech(input: string): string {
  // Emojis, pictographs, dingbats, symbols, flags, ZWJ, variation selectors
  const emojiRegex =
    /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{1FA70}-\u{1FAFF}\u{1F1E6}-\u{1F1FF}\u2600-\u26FF\u2700-\u27BF\u200D\uFE0E\uFE0F]/gu;
  // Keycap sequences like 1️⃣, #️⃣, *️⃣ often include combining chars; strip leftover
  const keycapCombining = /[\u20E3]/g;
  // Remove stray variation selectors that can linger
  const variationSelectors = /[\uFE00-\uFE0F]/g;

  const withoutEmoji = input.replace(emojiRegex, '').replace(keycapCombining, '').replace(variationSelectors, '');
  // Collapse multiple spaces and trim
  return withoutEmoji.replace(/\s+/g, ' ').trim();
}

type SpeechCallbacks = {
  onStart?: () => void;
  onDone?: () => void;
  onStopped?: () => void;
  onError?: (error: any) => void;
};

export const speakVietnamese = async (
  text: string,
  options?: {
    rate?: number;
    pitch?: number;
  },
  callbacks?: SpeechCallbacks
) => {
  await Speech.stop();
  const clean = sanitizeForSpeech(text);
  if (!clean) {
    console.warn('[ReadingVoice] Text empty after sanitizing.');
    return;
  }

  if (hasVietnameseVoice === null) {
    try {
      const voices = await Speech.getAvailableVoicesAsync();
      hasVietnameseVoice = Array.isArray(voices)
        ? voices.some((v: { language?: string }) => String(v.language || '').toLowerCase().startsWith('vi'))
        : false;
      if (!hasVietnameseVoice) {
        console.warn('[ReadingVoice] Vietnamese TTS voice not found. Using default voice.');
      }
    } catch {
      hasVietnameseVoice = false;
      console.warn('[ReadingVoice] Failed to load available voices. Using default voice.');
    }
  }

  await Speech.speak(clean, {
    language: hasVietnameseVoice ? 'vi-VN' : undefined,
    rate: options?.rate ?? 0.9,
    pitch: options?.pitch ?? 1.0,
    onStart: callbacks?.onStart,
    onDone: callbacks?.onDone,
    onStopped: callbacks?.onStopped,
    onError: callbacks?.onError,
  });
};

export const stopSpeaking = () => {
  Speech.stop();
};

export const speakEnglish = async (
  text: string,
  options?: {
    rate?: number;
    pitch?: number;
  },
  callbacks?: SpeechCallbacks
) => {
  await Speech.stop();
  const clean = sanitizeForSpeech(text);
  if (!clean) {
    console.warn('[ReadingVoice] Text empty after sanitizing.');
    return;
  }

  await Speech.speak(clean, {
    language: 'en-US',
    rate: options?.rate ?? 0.9,
    pitch: options?.pitch ?? 1.0,
    onStart: callbacks?.onStart,
    onDone: callbacks?.onDone,
    onStopped: callbacks?.onStopped,
    onError: callbacks?.onError,
  });
};
