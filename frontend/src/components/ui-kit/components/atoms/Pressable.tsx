import React from "react";
import { Pressable, PressableProps, StyleProp } from "react-native";

import { useHover } from "ui-kit/hooks";
import { useConfigColors } from "ui-kit/components/provider";

interface IPressable extends PressableProps {
  style?: StyleProp<any>;
  hoverEffect?: boolean;
}

const PressableComponent = ({ children, style, hoverEffect, ...props }: IPressable) => {
  const [hoverProps = {}, isHovered] = useHover();
  const colors = useConfigColors();

  const pressableStyles = [
    isHovered && hoverEffect && {
      backgroundColor: colors?.gray50
    },
    style
  ];

  return (
    <Pressable
      {...hoverProps}
      {...props}
      style={pressableStyles}
    >
      {children}
    </Pressable>
  );
};

export default PressableComponent;
