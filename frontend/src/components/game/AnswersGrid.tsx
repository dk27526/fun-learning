import React from "react";
import { Box } from "@/components/ui-kit";
import { Answer } from "@/components";

const OPTION_COLORS = ["#4DFFC1", "#4DA6FF", "#914DFF", "#D93C3C"];

type Props = {
  options: Array<string | number>;
  correctAnswer: string | number;
  feedback: "none" | "correct" | "wrong";
  onPress(value: string | number): void;
};

const AnswersGrid: React.FC<Props> = ({ options, correctAnswer, feedback, onPress }) => {
  const count = options.length;
  // 4 options: 2 columns (about 48% each)
  // 3 options: 3 columns (about 31% each)
  const itemStyle = count === 4
    ? { flex: 0, width: '48%' }
    : { flex: 0, width: '31%' };

  return (
    <Box flexDirection="row" flexWrap="wrap" gap="2x">
      {options.map((opt, i) => {
        const isCorrect = feedback === "correct" && opt === correctAnswer;
        const isWrong = feedback === "wrong" && opt !== correctAnswer;
        const optionColor = OPTION_COLORS[i % OPTION_COLORS.length];
        return (
          <Answer
            key={i}
            value={opt}
            onPress={onPress}
            isCorrect={isCorrect}
            isWrong={isWrong}
            disabled={feedback === "correct"}
            containerStyle={{
              ...itemStyle,
              backgroundColor: optionColor,
              borderBottomColor: optionColor,
            }}
            textStyle={{ color: "#ffffff" }}
          />
        );
      })}
    </Box>
  );
};

export default AnswersGrid;
