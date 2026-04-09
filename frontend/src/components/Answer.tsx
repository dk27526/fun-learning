import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { RText } from '@/components/ui-kit';

interface AnswerProps {
  value: string | number;
  isCorrect: boolean;
  isWrong: boolean;
  onPress: (value: string | number) => void;
  disabled: boolean;
  containerStyle?: any;
  textStyle?: any;
}

export const Answer: React.FC<AnswerProps> = ({
  value,
  isCorrect,
  isWrong,
  onPress,
  disabled,
  containerStyle,
  textStyle,
}) => {

  return (
    <Pressable
      onPress={() => onPress(value)}
      disabled={disabled}
      style={[
        styles.answerButton,
        containerStyle,
        isCorrect && styles.answerButtonCorrect,
        isWrong && styles.answerButtonWrong,
      ]}
    >
      <RText
        type="h2"
        fontWeight="bold"
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.8}
        ellipsizeMode="tail"
        style={[
          styles.answerText,
          textStyle,
          isCorrect && styles.answerTextCorrect,
          isWrong && styles.answerTextWrong,
        ]}
      >
        {value}
      </RText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  answerButton: {
    flex: 1,
    minWidth: '30%',
    height: 80,
    backgroundColor: 'white',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 6,
    borderBottomColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  answerButtonCorrect: {
    backgroundColor: '#4ade80',
    borderBottomColor: '#16a34a',
    borderBottomWidth: 0,
    transform: [{ scale: 1.05 }],
  },
  answerButtonWrong: {
    opacity: 0.4,
  },
  answerText: {
    color: '#1e293b',
  },
  answerTextString: {
    fontSize: 24,
    lineHeight: 28,
  },
  answerTextCorrect: {
    color: 'white',
  },
  answerTextWrong: {
    color: '#64748b',
  },
});

