import React, { useMemo } from 'react';
import { StyleSheet, Text } from 'react-native';
import { Box, RText } from '@/components/ui-kit';
import { Question as QuestionType } from '@/types';
import { Feather } from '@expo/vector-icons';
import TextHelper from '@/utils/TextHelper';
interface QuestionProps {
  question: QuestionType;
  onPlayAudio?: () => void;
  isSpeaking?: boolean;
  audioOnly?: boolean;
}



export const Question: React.FC<QuestionProps> = ({ question, onPlayAudio, isSpeaking, audioOnly }) => {
  const textLength = (question.text ?? '').trim().length;
  const visualLength = (question.visualPart ?? '').trim().length;

  const questionFontSize = useMemo(() => {
    // Simple length-based scaling with clamp to avoid overflow/cut-off.
    const base = question.visualPart ? 44 : 72;
    const min = question.visualPart ? 26 : 36;
    const max = question.visualPart ? 52 : 78;
    return TextHelper.calcFontSize(Math.max(0, textLength - 8), base, min, max, 1.3);
  }, [textLength, question.visualPart]);

  const questionLineHeight = Math.round(questionFontSize * 1.15);

  const visualFontSize = useMemo(() => {
    return TextHelper.calcFontSize(Math.max(0, visualLength - 2), 54, 36, 60, 3);
  }, [visualLength]);

  const visualLineHeight = Math.round(visualFontSize * 1.15);

  return (
    <Box
      backgroundColor="white"
      padding="6x"
      borderRadius="3x"
      marginBottom="4x"
      alignItems="center"
      justifyContent="center"
      width="85%"
      minHeight={140}
      borderBottomWidth={8}
      borderColor="blue100"
      shadowProps={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
      }}
    >
      {question.visualPart && (
        <Text style={[styles.visualPart, { fontSize: visualFontSize, lineHeight: visualLineHeight }]}>
          {question.visualPart}
        </Text>
      )}
      {audioOnly && onPlayAudio ? (
        <Box
          onPress={onPlayAudio}
          disablePressSound
          padding="4x"
          borderRadius="6x"
          alignItems="center"
          justifyContent="center"
          backgroundColor={isSpeaking ? 'green300' : 'blue300'}
        >
          <Feather name={isSpeaking ? 'volume-2' : 'volume'} size={36} color={isSpeaking ? 'green' : 'blue'} />
        </Box>
      ) : question.text ? (
        <Box alignItems="center" width="100%" justifyContent="center">
          <Text
            style={[
              styles.questionText,
              question.visualPart ? styles.questionTextWithVisual : styles.questionTextLarge,
              { fontSize: questionFontSize, lineHeight: questionLineHeight },
            ]}
            numberOfLines={2}
            adjustsFontSizeToFit
          >
            {question.text}
          </Text>
          {onPlayAudio && (
            <Box
              onPress={onPlayAudio}
              disablePressSound
              padding='2x'
              borderRadius='5x'
              alignItems='center'
              justifyContent='center'
              backgroundColor={isSpeaking ? 'green300' : 'blue300'}
            >
              <Feather name={isSpeaking ? "volume-2" : "volume"} size={24} color={isSpeaking ? 'green' : 'blue'} />
            </Box>
          )}
        </Box>
      ) : onPlayAudio ? (
        <Box
          onPress={onPlayAudio}
          disablePressSound
          padding="4x"
          borderRadius="6x"
          alignItems="center"
          justifyContent="center"
          backgroundColor={isSpeaking ? 'green300' : 'blue300'}
        >
          <Feather name={isSpeaking ? 'volume-2' : 'volume'} size={36} color={isSpeaking ? 'green' : 'blue'} />
        </Box>
      ) : null}
    </Box>
  );
};

const styles = StyleSheet.create({
  visualPart: {
    marginBottom: 16,
    textAlign: 'center',
    color: '#1e293b',
    fontWeight: '700',
  },
  questionText: {
    color: '#1e293b',
    letterSpacing: -1,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  questionTextWithVisual: {
    color: '#334155',
  },
  questionTextLarge: {
    color: '#4f46e5',
  },
});

