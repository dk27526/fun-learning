import React, { useState } from "react";
import { Pressable, View } from "react-native";
import { Box, Icon, RText } from "@/components/ui-kit";
import { playButton } from "@/services/Sfx";
import { speakVietnamese } from "@/services/ReadingVoice";
import { Feather } from '@expo/vector-icons';

type GameTopOverlayProps = {
  top: number;
  score?: number;
  onBack(): void;
  starsCount?: boolean;
  title?: string;
  readingVoice?: boolean;
  readingText?: string;
  backButton?: boolean;
};

const GameTopOverlay: React.FC<GameTopOverlayProps> = ({ top, score, onBack, starsCount, title, readingVoice, readingText, backButton }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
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
      }
    });
  };

  return (
    <>
      {backButton && (
        <Pressable
          onPress={handleBackPress}
          style={{ position: "absolute", left: 16, top: 16, zIndex: 10, padding: 8, borderRadius: 20, backgroundColor: "#6EE7D8" }}
        >
          <Icon name="arrow-left" size={22} color="#475569" />
        </Pressable>
      )}
      {title && (
        <RText type="h4" fontWeight="bold" color="black" align="center" style={{ marginTop: 14 }}>
          {title}
        </RText>
      )}
      <View style={{ position: "absolute", right: 16, top: 16, zIndex: 10, alignItems: "flex-end" }}>
        {starsCount && (
          <Box flexDirection="row" alignItems="center" gap="0x">
            <Icon name="star" size={22} color="#fbbf24" />
            <RText type="h4" fontWeight="bold" style={{ color: "#fbbf24", marginLeft: 4 }}>
              {score}
            </RText>
          </Box>
        )}
        {readingVoice && (
          <Pressable
            onPress={handleReadingVoice}
            style={{ padding: 8, borderRadius: 100, backgroundColor: isSpeaking ? "#33F55D" : "#6EE7D8" }}
          >
            <Feather name={isSpeaking ? "volume-2" : "volume"} size={22} color={isSpeaking ? "green" : "black"} />
          </Pressable>
        )}
      </View>
    </>
  );
};

export default GameTopOverlay;


