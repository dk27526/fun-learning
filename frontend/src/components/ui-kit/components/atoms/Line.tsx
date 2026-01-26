import { useConfigColors } from "../provider";
import { COLOR_NAMES, ColorNameType, getHexColor } from "../../configs";
import React, { useMemo } from "react";
import { View, ViewProps, ViewStyle } from "react-native";

export interface LineProps extends Omit<ViewProps, "style"> {
  thickness?: number;
  length?: number | string;
  color?: ColorNameType;
  horizontal?: boolean;
  radius?: number;
  opacity?: number;
}

const Line = (props: LineProps) => {
  const {
    thickness = 1,
    horizontal,
    color,
    length,
    radius = 0,
    opacity,
    ...reactNativeProps
  } = props;
  const colors = useConfigColors();

  const combineStyle: ViewStyle[] = useMemo(() => [
    {
      backgroundColor: getHexColor(colors, color || COLOR_NAMES.borderPrimary),
      borderRadius: radius,
      ...(opacity ? { opacity } : {}),
    },
    horizontal ? {
      width: length,
      height: thickness,
    } : {
      height: length,
      width: thickness,
    }
  ], [color, colors, horizontal, thickness, length, radius, opacity]);

  return (
    <View style={combineStyle} {...reactNativeProps} />
  );
};

export default Line;
