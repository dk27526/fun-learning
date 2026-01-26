import React, { useMemo } from "react";
import { ViewProps, View, ViewStyle } from "react-native";

import { BOX_SHADOW_TYPES, ColorNameType, getHexColor } from "../../configs";
import { useConfigColors, useConfigBox } from "../provider";
import { parseRadiusValue } from "../../utils/helpers";

export interface BoxShadowProps extends Omit<ViewProps, "style"> {
  type?: keyof typeof BOX_SHADOW_TYPES;
  borderRadius?: string,
  backgroundColor?: ColorNameType
  flex?: number;
}

const BoxShadow = (props: BoxShadowProps) => {
  const {
    type = "default",
    borderRadius: customBorderRadius,
    backgroundColor = "white",
    children,
    flex,
  } = props;

  const colors = useConfigColors();
  const configs = useConfigBox();

  const borderRadius = useMemo(() =>
    customBorderRadius !== undefined
      ? parseRadiusValue(customBorderRadius)
      : configs?.defaultBorderRadius,
    [configs, customBorderRadius]
  );

  const shadowStyle: ViewStyle = useMemo(() => {
    const style = BOX_SHADOW_TYPES[type] || BOX_SHADOW_TYPES["default"];
    const { shadowColor, shadowOffset, shadowOpacity, shadowRadius, elevation } = style;


    return {
      shadowColor: getHexColor(colors, shadowColor),
      shadowOffset,
      shadowOpacity,
      shadowRadius,
      elevation,
      backgroundColor: getHexColor(colors, backgroundColor),
      borderRadius,
      flex,
    };
  }, [type, colors, backgroundColor, borderRadius, flex]);

  return (
    <View style={shadowStyle}>
      {children}
    </View>
  );
};

export default BoxShadow;
