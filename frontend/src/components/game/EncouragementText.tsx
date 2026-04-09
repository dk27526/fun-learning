import React from "react";
import { Animated, ViewStyle } from "react-native";
import { RText } from "@/components/ui-kit";

type Props = {
  visible: boolean;
  scaleAnim: Animated.Value;
  text?: string;
  containerStyle?: ViewStyle;
  textStyle?: any;
};

const EncouragementText: React.FC<Props> = ({
  visible,
  scaleAnim,
  text = "Awesome!",
  containerStyle,
  textStyle,
}) => {
  if (!visible) return null;
  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, containerStyle]}>
      <RText type="h1" fontWeight="bold" style={textStyle}>
        {text}
      </RText>
    </Animated.View>
  );
};

export default EncouragementText;


