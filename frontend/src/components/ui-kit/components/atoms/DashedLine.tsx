import { useConfigColors } from "../provider";
import { COLOR_NAMES, getHexColor, ColorNameType } from "../../configs";
import React, { useCallback, useMemo, useState } from "react";
import { View, StyleSheet, ViewStyle } from "react-native";

export interface DashedLineProps {
  isHorizontal?: boolean;
  gap?: number;
  length?: number;
  thickness?: number;
  color?: ColorNameType;
  dashStyle?: ViewStyle;
  style?: ViewStyle;
  lineLength?: number;
}

const DashedLine: React.FC<DashedLineProps> = ({
  isHorizontal = true,
  gap = 1,
  length = 5,
  thickness = 1,
  color = COLOR_NAMES.black,
  dashStyle,
  style,
  ...props
}) => {
  const colors = useConfigColors();
  const [lineLength, setLineLength] = useState(props.lineLength || 0);
  const numOfDashes = Math.floor(lineLength / (gap * 2 + length));
  const bonusDashSize = lineLength - numOfDashes * (gap * 2 + length) - gap;

  const tempColorByName = color && !!colors?.[color] ? getHexColor(colors, color) : color;

  const dashStyles = useMemo(() => [
    {
      width: isHorizontal ? length : thickness,
      height: isHorizontal ? thickness : length,
      marginHorizontal: isHorizontal ? gap : 0,
      marginVertical: isHorizontal ? 0 : gap,
      backgroundColor: tempColorByName,
    },
    dashStyle,
  ], [isHorizontal, length, thickness, gap, tempColorByName, dashStyle]);

  const bonusDashStyle = useMemo(() => [
    {
      width: isHorizontal ? bonusDashSize : thickness,
      height: isHorizontal ? thickness : bonusDashSize,
      marginLeft: isHorizontal ? gap : 0,
      marginTop: isHorizontal ? 0 : gap,
      backgroundColor: tempColorByName,
    },
    dashStyle,
  ], [isHorizontal, bonusDashSize, thickness, gap, tempColorByName, dashStyle]);

  const handleLayout = useCallback((event: any) => {
    const { width, height } = event.nativeEvent.layout;
    setLineLength(isHorizontal ? width : height);
  }, [isHorizontal]);

  const containerStyle = useMemo(() => [
    isHorizontal ? styles.row : styles.column,
    props.lineLength ? {
      width: isHorizontal ? props.lineLength : thickness,
      height: isHorizontal ? thickness : props.lineLength,
    } : {},
    style,
  ], [isHorizontal, props.lineLength, style, thickness]);

  return (
    <View
      onLayout={handleLayout}
      style={containerStyle}
    >
      {[...Array(numOfDashes)].map((_, i) => {
        return <View key={i} style={dashStyles} />;
      })}
      {bonusDashSize > 0 && <View style={bonusDashStyle} />}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
  },
  column: {
    flexDirection: "column",
  },
});

export default DashedLine;
