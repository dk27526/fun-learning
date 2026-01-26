import React, { ReactElement, useMemo } from "react";
import { View, ViewStyle, StyleSheet } from "react-native";
import { ColorNameType } from "../../configs";
import { useConfigBadge, useConfigColors } from "../provider";
import { RText, Space } from "../atoms";
import { getHexColor } from "../../configs";

interface Props {
  type?: "text" | "dot" | "ribbon";
  size?: "ultra-small" | "extra-small" | "small" | "medium" | "large";
  shape?: "rounded" | "circle";
  label?: string | ReactElement;
  color?: ColorNameType;
  backgroundColor?: ColorNameType;
  ribbonArrowColor?: ColorNameType;
  icon?: ReactElement;
  testID?: string;
}

const Badge = (props: Props) => {
  const {
    type = "text",
    size,
    shape = "circle",
    label,
    color,
    backgroundColor,
    ribbonArrowColor,
    icon,
    testID,
  } = props;
  const colors = useConfigColors();
  const configs: any = useConfigBadge();
  const defaultSize = type === "ribbon" ? "small" : "medium";
  const configsBySize = configs.variants[size || defaultSize];
  const ribbonConfigsBySize = configs.ribbonVariants[size || defaultSize];
  const iconVisible = !!icon && type === "text";

  const ribbonStyle: ViewStyle = useMemo(() => ({
    height: ribbonConfigsBySize?.height,
    paddingHorizontal: ribbonConfigsBySize?.paddingHorizontal,
    backgroundColor: getHexColor(colors, backgroundColor || configs.backgroundColor),
    borderRadius: configs.ribbonBorderRadius,
    borderBottomRightRadius: 0,
  }), [ribbonConfigsBySize, colors, configs, backgroundColor]);

  const badgeStyle: ViewStyle = useMemo(() => ({
    height: configsBySize?.height,
    paddingHorizontal: configsBySize?.paddingHorizontal,
    backgroundColor: getHexColor(colors, backgroundColor || configs.backgroundColor),
    paddingLeft: iconVisible ? configsBySize?.iconSpacing : configsBySize?.paddingHorizontal,
    borderRadius: shape === "circle" ? configs.circleBorderRadius : configs.roundedBorderRadius,
  }), [configsBySize, colors, configs, backgroundColor, iconVisible, shape]);

  const triangleStyle: ViewStyle = useMemo(() => ({
    borderTopColor: getHexColor(colors, ribbonArrowColor),
  }), [colors, ribbonArrowColor]);

  if (type === "dot") {
    const dotStyle = useMemo(() => ({
      backgroundColor: getHexColor(colors, backgroundColor || configs.dotBackgroundColor),
      width: configs.dotSize,
      height: configs.dotSize,
      borderRadius: configs.dotSize,
    }), [backgroundColor, colors, configs]);

    return <View style={dotStyle} />;
  }

  return (
    <View style={[styles.badge, type === "ribbon" ? ribbonStyle : badgeStyle]} testID={testID}>
      {iconVisible && (
        <>
          {icon}
          <Space size="1x" horizontal />
        </>
      )}
      <RText
        type={type === "ribbon" ? ribbonConfigsBySize?.labelType : configsBySize?.labelType}
        numberOfLines={1}
        color={color || configs.labelColor}
        fontWeight="medium"
        trimAndroidPadding
      >
        {label}
      </RText>
      {type === "ribbon" && <View style={[styles.triangle, triangleStyle]} />}
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
  },
  triangle: {
    position: "absolute",
    right: 0,
    bottom: -6,
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderRightWidth: 8,
    borderTopWidth: 6,
    borderRightColor: "transparent",
  },
});

export default Badge;
