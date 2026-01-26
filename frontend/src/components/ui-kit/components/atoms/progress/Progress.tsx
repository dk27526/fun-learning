import React, { memo, useMemo, useState } from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import { useSpring, AnimatedView } from "ui-kit/libs/react-spring";
import { RText, Space } from "ui-kit/components/atoms";
import { useConfigColors, useConfigProgress } from "ui-kit/components/provider";
import { ColorNameType, getHexColor } from "ui-kit/configs";
import { get } from "lodash";

type GradientType = {
  colors?: string[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
}

export type ProgressProps = {
  percent?: number;
  labelPosition?: "right" | "bottom" | "top";
  labelVisible?: boolean;
  backgroundColor?: ColorNameType;
  activeColor?: ColorNameType;
  testID?: string;
  backgroundOpacity?: number;
  gradient?: "purple" | "orange" | "gray" | GradientType;
};

const PURPLE_COLORS = ["#B663E9", "#F9E7FF"];
const ORANGE_COLORS = ["#FFAE80", "#FFDDCE"];
const GRAY_COLORS = ["#AAA1B4", "#F6F6F7"];

const Progress = (props: ProgressProps) => {
  const {
    percent = 0,
    labelVisible,
    labelPosition,
    backgroundColor,
    activeColor,
    testID,
    backgroundOpacity,
    gradient,
} = props;
  const colors = useConfigColors();
  const configs = useConfigProgress();
  const [topLabelWidth, setTopLabelWidth] = useState(0);

  const actualPercent = percent > 100 ? 100 : percent;

  const springProps = useSpring<any>({
    backgroundColor: gradient ? "transparent" : getHexColor(colors, activeColor || configs?.activeColor),
    width: `${actualPercent}%`,
    borderRadius: configs?.borderRadius,
    ...(backgroundOpacity ? { opacity: backgroundOpacity } : {}),
  });

  const onLayout = (e: any) => {
    const width = get(e, "nativeEvent.layout.width");
    setTopLabelWidth(width);
  };

  const topLabelRowStyle = useMemo(() => ([
    styles.topLabelRow,
    {
      width: `${actualPercent}%`,
    },
  ]), [actualPercent]) as ViewStyle;

  const topLabelStyle = useMemo(() => ([
    styles.topLabel,
    {
      borderColor: colors?.gray50,
      left: topLabelWidth / 2,
    },
  ]), [colors, topLabelWidth]);

  const minGradientColor: any = useMemo(() => {
    switch (gradient) {
      case "purple":
        return PURPLE_COLORS[0];
      case "orange":
        return ORANGE_COLORS[0];
      case "gray":
        return GRAY_COLORS[0];
      default:
        return gradient?.colors?.[0];
    }
  }, [gradient]);

  const minBarStyle = useMemo(() => ([
    styles.bar,
    {
      backgroundColor: gradient ? minGradientColor : getHexColor(colors, activeColor || configs?.activeColor),
      width: 8,
      borderRadius: configs?.borderRadius,
      ...(backgroundOpacity ? { opacity: backgroundOpacity } : {}),
    },
  ]), [activeColor, colors, configs, backgroundOpacity, gradient, minGradientColor]);

  const containerStyle = useMemo(() => ([
    styles.container,
    {
      backgroundColor: gradient
        ? configs?.gradientBackgroundColor
        : getHexColor(colors, backgroundColor || configs?.backgroundColor),
      height: configs?.height,
      borderRadius: configs?.borderRadius,
    }
  ]), [colors, configs, backgroundColor, gradient]);

  const gradientStyle = useMemo(() => ({
    height: "100%",
    borderRadius: configs?.borderRadius,
  }), [configs]);

  const gradientProps: any = useMemo(() => {
    switch (gradient) {
      case "purple":
        return {
          colors: PURPLE_COLORS,
          start: { x: 0, y: 0 },
          end: { x: 1, y: 0 },
        };
      case "orange":
        return {
          colors: ORANGE_COLORS,
          start: { x: 0, y: 0 },
          end: { x: 1, y: 0 },
        };
      case "gray":
        return {
          colors: GRAY_COLORS,
          start: { x: 0, y: 0 },
          end: { x: 1, y: 0 },
        };
      default:
        return gradient;
    }
  }, [gradient]);

  return (
    <View style={styles.fluid} testID={testID}>
      {labelPosition === "top" && (
        <>
          <View style={topLabelRowStyle}>
            <View style={topLabelStyle} onLayout={onLayout}>
              <RText type="l4" color={configs.labelColor}>{`${percent}%`}</RText>
            </View>
          </View>
          <Space size="2x" />
        </>
      )}
      <View style={styles.row}>
        <View style={containerStyle}>
          <AnimatedView style={[styles.bar, springProps] as any} />
          {percent === 0 && <View style={minBarStyle} />}
        </View>
        {(labelVisible || labelPosition === "right") && (
          <>
            <Space size="3x" horizontal />
            <RText type={configs?.labelType} color={configs.labelColor}>{`${percent}%`}</RText>
          </>
        )}
      </View>
      {labelPosition === "bottom" && (
        <>
          <Space size="2x" />
          <View style={styles.bottomLabel}>
            <RText type={configs?.labelType} color={configs.labelColor}>{`${percent}%`}</RText>
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  fluid: {
    width: "100%",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  container: {
    position: "relative",
    flex: 1,
  },
  bar: {
    position: "absolute",
    left: 0,
    top: 0,
    height: "100%",
  },
  bottomLabel: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  topLabelRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  topLabel: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 8,
  },
});

export default memo(Progress);
