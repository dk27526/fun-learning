import React, { useState } from "react";
import { Pressable, View } from "react-native";
import { Box, Icon, RText } from "@/components/ui-kit";
import { playButton } from "@/services/Sfx";
import { speakVietnamese } from "@/services/ReadingVoice";
import { Feather } from '@expo/vector-icons';
import { useCommonStore } from "@/stores/Common";
import { totalJarStarsForKid } from "@/services/ProfilesService";

type GameTopOverlayProps = {
  top: number;
  score?: number;
  onBack(): void;
  starsCount?: boolean;
  /** When true with `starsCount`, show StarJar total for the selected kid instead of `score`. */
  useJarStars?: boolean;
  title?: string;
  readingVoice?: boolean;
  readingText?: string;
  backButton?: boolean;
};

const GameTopOverlay: React.FC<GameTopOverlayProps> = ({
  top,
  score,
  onBack,
  starsCount,
  useJarStars,
  title,
  readingVoice,
  readingText,
  backButton,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const kids = useCommonStore((state) => state.kids);
  const selectedKidId = useCommonStore((state) => state.selectedKidId);
  const safeKids = Array.isArray(kids) ? kids : [];
  const selectedKid = safeKids.find((kid) => kid.id === selectedKidId) ?? null;
  const kidAccent = selectedKid?.color ?? "#6EE7D8";
  const jarStars = totalJarStarsForKid(selectedKid);
  const starsToShow = useJarStars && starsCount ? jarStars : score;

  const handleBackPress = () => {
    playButton();
    onBack();
  };
  const handleReadingVoice = async () => {
    if (!readingText) return;
    setIsSpeaking(true);
    await speakVietnamese(readingText, undefined, {
      onDone: () => {
        setIsSpeaking(false);
      },
      onStopped: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  return (
    <>
      {backButton && (
        <Pressable
          onPress={handleBackPress}
          style={{ position: "absolute", left: 16, top, zIndex: 10, padding: 8, borderRadius: 20, backgroundColor: kidAccent }}
        >
          <Icon name="arrow-left" size={22} color="#1f2937" />
        </Pressable>
      )}
      {title && (
        <RText type="h4" fontWeight="bold" color="black" align="center" style={{ marginTop: top + 2 }}>
          {title}
        </RText>
      )}
      <View style={{ position: "absolute", right: 16, top, zIndex: 10, alignItems: "flex-end" }}>
        {starsCount && starsToShow != null && (
          <Box flexDirection="row" alignItems="center" gap="0x">
            <Icon name="star" size={22} color="#fbbf24" />
            <RText type="h4" fontWeight="bold" style={{ color: "#fbbf24", marginLeft: 4 }}>
              {starsToShow}
            </RText>
          </Box>
        )}
        {readingVoice && (
          <Pressable
            onPress={handleReadingVoice}
            style={{ padding: 8, borderRadius: 100, backgroundColor: isSpeaking ? "#33F55D" : kidAccent }}
          >
            <Feather name={isSpeaking ? "volume-2" : "volume"} size={22} color={isSpeaking ? "green" : "black"} />
          </Pressable>
        )}
      </View>
    </>
  );
};

export default GameTopOverlay;
