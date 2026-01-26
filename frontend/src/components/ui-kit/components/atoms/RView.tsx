import React, { forwardRef, useMemo } from "react";
import { Pressable, StyleProp, View, ViewProps, ViewStyle } from "react-native";

import { parsePaddingValue } from "../../utils/helpers";

export interface RViewProps extends Omit<ViewProps, "style"> {
  onPress?(): void;
  flexDirection?: "row" | "column" | "row-reverse" | "column-reverse";
  alignItems?: "flex-start" | "center" | "flex-end" | "baseline";
  justifyContent?: "flex-start" | "center" | "space-around" | "space-between" | "flex-end";
  flex?: number;
  flexGrow?: number;
  flexShrink?: number;
  flexWrap?: "wrap" | "wrap-reverse";
  display?: "flex" | "none";
  zIndex?: number;
  maxWidth?: number;
  gap?: string;
  // [key: string]: any;
}

const RView = forwardRef<View, RViewProps>((props, ref) => {
  const {
    children,
    onPress,
    flexDirection,
    alignItems,
    justifyContent,
    flex,
    flexGrow,
    flexShrink,
    flexWrap,
    display,
    zIndex,
    maxWidth,
    gap,
    ...restNativeProps
  } = props;
  delete restNativeProps.style;

  const combineStyle: StyleProp<ViewStyle> = useMemo(() => [
    {
      flexDirection,
      alignItems,
      justifyContent,
      flex,
      flexGrow,
      flexShrink,
      flexWrap,
      display,
      zIndex,
      maxWidth,
      gap: parsePaddingValue(gap),
    },
  ], [
    gap, alignItems, display, flex, flexDirection,
    flexGrow, flexShrink, flexWrap, justifyContent,
    zIndex, maxWidth,
  ]);

  const ViewComp = onPress ? Pressable : View;

  return (
      <ViewComp ref={ref} style={combineStyle} onPress={onPress} {...restNativeProps}>
        {children}
      </ViewComp>
  );
});

export default RView;
