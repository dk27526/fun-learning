import RText, { RTextProps } from "./RText";
import React, { ReactElement, useMemo } from "react";
import { Pressable, StyleSheet, View, ViewProps, Vibration } from "react-native";
import { useHover, usePressIn } from "../../hooks";
import Spin from "./Spin";
import { parsePaddingValue } from "../../utils/helpers";
import Space from "./Space";
import { ButtonSizeName, ButtonTypeName, ColorNameType, getHexColor } from "../../configs";
import { useConfigButton, useConfigColors } from "../provider";

export interface ButtonProps extends Omit<ViewProps, "style"> {
  title?: string | ReactElement;
  onPress?(): void;
  disabled?: boolean;
  loading?: boolean;
  size?: ButtonSizeName;
  type?: ButtonTypeName;
  shape?: "rounded" | "circle" | "sharp-edged";
  left?: ReactElement;
  right?: ReactElement;
  paddingHorizontal?: string;
  titleProps?: RTextProps;
  backgroundColor?: ColorNameType;
  onHoverBackgroundColor?: ColorNameType;
  borderColor?: ColorNameType;
  spinColor?: ColorNameType;
  fullWidth?: boolean;
  squareTopLeftCorner?: boolean;
  squareTopRightCorner?: boolean;
  squareBottomLeftCorner?: boolean;
  squareBottomRightCorner?: boolean;
  [key: string]: any;
}

const Button = (props: ButtonProps) => {
  const {
    style,
    title,
    disabled,
    loading,
    size = "extra-large",
    type = "primary",
    shape,
    left,
    right,
    backgroundColor,
    onHoverBackgroundColor,
    borderColor,
    spinColor,
    titleProps,
    paddingHorizontal,
    fullWidth,
    squareTopLeftCorner,
    squareTopRightCorner,
    squareBottomLeftCorner,
    squareBottomRightCorner,
    ...reactNativeProps
  } = props;
  const colors = useConfigColors();
  const configs = useConfigButton();
  const [hoverProps = {}, isHovered] = useHover();
  const [pressInProps = {}, isPressIn] = usePressIn();
  const configByType = configs?.variants?.[type];

  const styleBySize = configs?.sizes?.[size];

  const styleByType = useMemo(() => ({
    container: {
      backgroundColor: getHexColor(colors, backgroundColor || configByType?.backgroundColor),
      borderWidth: borderColor ? 1 : configByType?.borderWidth,
      borderColor: getHexColor(colors, borderColor || configByType?.borderColor),
    },
    hoverContainer: {
      backgroundColor: getHexColor(colors, onHoverBackgroundColor || backgroundColor || configByType?.onHoverBackgroundColor),
      borderWidth: borderColor ? 1 : configByType?.borderWidth,
      borderColor: getHexColor(colors, borderColor || configByType?.borderColor),
    },
    title: {
      color: getHexColor(colors, titleProps?.color || configByType?.titleColor),
    },
    titleHover: {
      color: getHexColor(colors, titleProps?.hoverColor || configByType?.hoverTitleColor),
    },
    spin: {
      color: getHexColor(colors, spinColor || configByType?.spinColor),
    },
  }), [backgroundColor, borderColor, configByType, spinColor, titleProps, colors, onHoverBackgroundColor]);

  const _paddingHorizontal = paddingHorizontal
    ? parsePaddingValue(paddingHorizontal)
    : (shape === "circle" ? 0 : (title ? styleBySize?.paddingHorizontal : styleBySize.iconPaddingHorizontal));
  const innerPadding = (_paddingHorizontal || 0) - (styleByType?.container?.borderWidth || 0);
  const linkStyle = {
    backgroundColor: "transparent",
    height: "auto",
    paddingHorizontal: 0,
  };

  const handlePress = async () => {
    if (disabled || loading) return;
    try {
      // Vibration.vibrate(5);
    } catch (e) {
      console.warn("Vibration error:", e);
    }
    if (props.onPress) props.onPress();
  };

  const borderRadiusByShape = useMemo(() => {
    switch (shape) {
      case "sharp-edged":
        return 0;
      case "circle":
      case "rounded":
        return 100;
      default:
        return configs?.borderRadius;
    }
  }, [shape, configs?.borderRadius]);

  const combineStyles = [
    styles.container,
    styleByType.container,
    ((isHovered || isPressIn) && !disabled) && styleByType.hoverContainer,
    {
      paddingHorizontal: innerPadding,
      height: styleBySize?.height,
      width: shape === "circle" ? styleBySize?.height : undefined,
      borderRadius: borderRadiusByShape,
      borderTopLeftRadius: squareTopLeftCorner ? 0 : borderRadiusByShape,
      borderTopRightRadius: squareTopRightCorner ? 0 : borderRadiusByShape,
      borderBottomLeftRadius: squareBottomLeftCorner ? 0 : borderRadiusByShape,
      borderBottomRightRadius: squareBottomRightCorner ? 0 : borderRadiusByShape,
      maxWidth: "100%",
    },
    fullWidth ? { width: "100%" } : {},
    style,
    // overide any style
    styles.default,
    loading && { opacity: configs?.loadingOpacity },
    disabled && { opacity: configs?.disableOpacity },
    type === "link" && { ...linkStyle }
  ];

  const renderParts = useMemo(() => {
    const parts = [];
    if (left) {
      parts.push(left);
    }
    if (title) {
      parts.push(
        <RText
          numberOfLines={1}
          type={styleBySize?.titleType}
          fontWeight="semibold"
          style={[
            styleByType.title,
            ((isHovered || isPressIn) && !disabled) && styleByType.titleHover,
          ]}
          {...titleProps}
        >
          {title}
        </RText>
      );
    }
    if (right) {
      parts.push(right);
    }
    if (loading) {
      parts.push(
        <Spin color={styleByType.spin.color} />
      );
    }
    return parts;
  }, [left, loading, right, styleBySize, styleByType, title, titleProps, disabled, isHovered, isPressIn]);

  return (
    <Pressable
      {...hoverProps}
      {...pressInProps}
      accessibilityRole="button"
      {...reactNativeProps}
      disabled={disabled || loading}
      style={combineStyles}
      onPress={handlePress}
    >
      {renderParts.map((part, i) => {
        return (
          <View key={`btn_part_${i}`} style={styles.row}>
            {i !== 0 && <Space size={size === "ultra-large" ? "3x" : "2x"} horizontal />}
            {part}
          </View>
        );
      })}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    maxWidth: "100%",
  },
  default: {
    opacity: 1,
  },
});

export default Button;
