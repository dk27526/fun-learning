import { useConfigColors } from "../provider";
import React from "react";
import { ActivityIndicator, StyleProp, View, ViewProps, ViewStyle } from "react-native";

export interface SpinProps extends ViewProps {
  style?: StyleProp<ViewStyle>;
  onPress?(): void;
  size?: "small" | "large";
  color?: string;
}

const Spin = (props: SpinProps) => {
  const { style, color, size, ...restProps } = props;
  const colors = useConfigColors();

  return (
    <View style={[style]} {...restProps}>
      <ActivityIndicator
        size={["small", "large"].includes(size || "") ? size : "small"}
        color={color || colors?.primaryA}
      />
    </View>
  );
};

export default Spin;