import React from "react";
import { View, ViewStyle } from "react-native";

import Svgs from "../../assets/svgs";
import { isUndefined, omitBy } from "lodash";
import { ColorNameType, getHexColor } from "../../configs";
import { useConfigColors } from "../provider";

export interface IconProps {
  style?: ViewStyle;
  name: string;
  size?: number;
  color?: ColorNameType | string;
  width?: number;
  height?: number;
}

const Icon = (props: IconProps) => {
  const { color, style, size, name, width, height } = props;
  const colors = useConfigColors();
  const colorByName = (() => {
    if (typeof color === "string") {
      // Allow raw css-like color strings (hex/rgb/hsl) to pass through
      if (/^#|^rgb\(|^hsl\(/.test(color) || color === "transparent") return color;
      return getHexColor(colors, color as ColorNameType);
    }
    return getHexColor(colors, color as ColorNameType);
  })();
  const SvgComp = Svgs[name] ? Svgs[name] : View;
  const icWidth = width || size;
  const icHeight = height || size;

  if (SvgComp) return (
    <View style={style}>
      <SvgComp
        {...omitBy({
          color: colorByName,
          fill: colorByName,
          stroke: colorByName,
          width: icWidth,
          height: icHeight,
        }, isUndefined)}
      />
    </View>
  );
  return (
    <View style={[style, { backgroundColor: color, width: icWidth, height: icHeight }]} />
  );
};

export default Icon;
