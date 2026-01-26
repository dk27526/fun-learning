import React, { useMemo } from "react";
import { Pressable, View, ViewProps, ViewStyle, StyleSheet, ImageBackground, ImageResizeMode, ImageSourcePropType } from "react-native";

import { useConfigBox, useConfigColors } from "../provider";
import { getHexColor, ColorNameType, ShadowProps } from "../../configs";
import { getPaddingInnerValue, parsePaddingValue, parseRadiusValue } from "../../utils/helpers";
import Tag, { TagProps } from "./Tag";
import { isNativeApp } from "../../utils";
import { playButton } from "@/services/Sfx";

export interface BoxProps extends Omit<ViewProps, "style"> {
  onPress?(): void;
  disablePressSound?: boolean;
  borderColor?: ColorNameType;
  borderWidth?: number;
  borderRadius?: string;
  backgroundColor?: ColorNameType;
  backgroundOpacity?: number;
  padding?: string;
  paddingVertical?: string;
  paddingHorizontal?: string;
  paddingLeft?: string;
  paddingRight?: string;
  paddingTop?: string;
  paddingBottom?: string;
  moveUp?: string;
  squareCorner?: boolean;
  squareTopLeftCorner?: boolean;
  squareTopRightCorner?: boolean;
  squareBottomLeftCorner?: boolean;
  squareBottomRightCorner?: boolean;
  hasShadow?: boolean;
  fullHeight?: boolean;
  flex?: number;
  flexDirection?: "row" | "column" | "row-reverse" | "column-reverse";
  alignItems?: "flex-start" | "center" | "flex-end" | "baseline";
  justifyContent?: "flex-start" | "center" | "space-around" | "space-between" | "flex-end";
  flexWrap?: "wrap" | "wrap-reverse";
  zIndex?: number;
  overflow?: "visible" | "hidden";
  [key: string]: any;
  tagProps?: TagProps;
  shadowProps?: ShadowProps;
  coverProps?: {
    source: ImageSourcePropType;
    resizeMode: ImageResizeMode;
  };
  borderTopWidth?: number;
  borderRightWidth?: number;
  borderBottomWidth?: number;
  borderLeftWidth?: number;
  maxWidth?: number;
  gap?: string;
  testID?: string;
}

const Box = (props: BoxProps) => {
  const {
    children,
    onPress,
    disablePressSound,
    borderColor,
    borderWidth,
    borderRadius: customBorderRadius,
    backgroundColor,
    backgroundOpacity,
    padding,
    paddingVertical,
    paddingHorizontal,
    paddingLeft,
    paddingRight,
    paddingTop,
    paddingBottom,
    moveUp,
    squareCorner,
    squareTopLeftCorner,
    squareTopRightCorner,
    squareBottomLeftCorner,
    squareBottomRightCorner,
    hasShadow,
    fullHeight,
    flex,
    flexDirection,
    alignItems,
    justifyContent,
    flexWrap,
    zIndex,
    overflow = "visible",
    tagProps,
    shadowProps,
    coverProps,
    borderTopWidth,
    borderRightWidth,
    borderBottomWidth,
    borderLeftWidth,
    maxWidth,
    gap,
    marginBottom,
    marginRight,
    testID,
    ...reactNativeProps
  } = props;
  delete reactNativeProps.style;
  const colors = useConfigColors();
  const configs = useConfigBox();
  const ViewComp = onPress ? Pressable : View;
  const handlePress = useMemo(() => {
    if (!onPress) return undefined;
    return () => {
      if (!disablePressSound) {
        playButton();
      }
      onPress();
    };
  }, [disablePressSound, onPress]);

  const borderRadius = useMemo(() =>
    customBorderRadius !== undefined
      ? parseRadiusValue(customBorderRadius)
      : configs?.defaultBorderRadius,
    [configs, customBorderRadius]
  );
  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const borderRadiusStyle = useMemo(() => squareCorner ? {
    borderRadius: 0,
  } : {
    borderRadius: borderRadius,
    borderTopLeftRadius: squareTopLeftCorner ? 0 : borderRadius,
    borderTopRightRadius: squareTopRightCorner ? 0 : borderRadius,
    borderBottomLeftRadius: squareBottomLeftCorner ? 0 : borderRadius,
    borderBottomRightRadius: squareBottomRightCorner ? 0 : borderRadius,
  }, [
    borderRadius, squareBottomLeftCorner, squareBottomRightCorner,
    squareCorner, squareTopLeftCorner, squareTopRightCorner
  ]);

  const shadowStyle: ViewStyle = useMemo(() => {
    if (shadowProps) return shadowProps;

    if (!hasShadow) return {};

    const { shadowOffset, shadowRadius, shadowColor, shadowOpacity, elevation } = configs;

    return {
      shadowOffset,
      shadowRadius,
      shadowColor,
      shadowOpacity,
      elevation,
    };
  }, [configs, hasShadow, shadowProps]);

  const combineStyle: ViewStyle[] = useMemo(() => {
    let _borderWidth = borderWidth || 0;
    // if has borderColor, auto set default borderWidth = 1
    if (borderColor && !_borderWidth) _borderWidth = 1;

    return [{
      borderColor: getHexColor(colors, borderColor) || colors?.borderPrimary,
      borderWidth: _borderWidth,
      backgroundColor: backgroundColor
        ? hexToRgba(getHexColor(colors, backgroundColor), backgroundOpacity ?? 1)
        : undefined,
      padding: getPaddingInnerValue(padding, _borderWidth),
      paddingVertical: getPaddingInnerValue(paddingVertical, _borderWidth),
      paddingHorizontal: getPaddingInnerValue(paddingHorizontal, _borderWidth),
      paddingLeft: getPaddingInnerValue(paddingLeft, _borderWidth),
      paddingRight: getPaddingInnerValue(paddingRight, _borderWidth),
      paddingTop: getPaddingInnerValue(paddingTop, _borderWidth),
      paddingBottom: getPaddingInnerValue(paddingBottom, _borderWidth),
      marginTop: moveUp ? -Number(parsePaddingValue(moveUp)) : undefined,
      height: fullHeight ? "100%" : undefined,
      zIndex: zIndex || (isNativeApp ? undefined : "unset" as any),
      flex,
      flexDirection,
      alignItems,
      justifyContent,
      flexWrap,
      overflow,
      borderTopWidth,
      borderRightWidth,
      borderBottomWidth,
      borderLeftWidth,
      maxWidth,
      gap: parsePaddingValue(gap),
      marginBottom,
      marginRight,
    },
      borderRadiusStyle,
      shadowStyle,
    ];
  }, [
    gap, borderWidth, backgroundColor, borderColor, borderRadiusStyle,
    colors, flex, fullHeight, moveUp, padding, paddingBottom,
    paddingHorizontal, paddingLeft, paddingRight, paddingTop,
    paddingVertical, shadowStyle, coverProps, flexDirection, alignItems,
    justifyContent, flexWrap, zIndex, overflow, maxWidth,
    borderTopWidth, borderRightWidth, borderBottomWidth, borderLeftWidth,
    marginBottom, marginRight,
  ]);

  const tagBoxStyle: ViewStyle[] = useMemo(() => [styles.tagBox, {
    borderTopRightRadius: borderRadius,
    borderBottomLeftRadius: borderRadius,
  }], [borderRadius]);

  const boxContent = useMemo(() => (
    <ViewComp
      style={combineStyle}
      testID={testID}
      {...reactNativeProps}
      {...(handlePress ? { onPress: handlePress } : {})}
    >
      {children}
      {!!tagProps && (
        <View style={tagBoxStyle}>
          <Tag {...tagProps} />
        </View>
      )}
    </ViewComp>
  ), [children, tagBoxStyle, tagProps, combineStyle, reactNativeProps, ViewComp]);

  const coverImageBackgroundStyle = useMemo(() => ([
    styles.cover,
    borderRadiusStyle,
    {
      width: "100%",
      flex: 1,
      ...(fullHeight ? { height: "100%" } : {}),
    }
  ]), [borderRadiusStyle, fullHeight]) as any;

  return (
    <>
      {coverProps ? (
        <ImageBackground
          source={coverProps.source}
          resizeMode={coverProps.resizeMode || "cover"}
          style={coverImageBackgroundStyle}
        >
          {boxContent}
        </ImageBackground>
      ) : (
        <>{boxContent}</>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  tagBox: {
    position: "absolute",
    right: 0,
    top: 0,
    overflow: "hidden"
  },
  cover: {
    overflow: "hidden",
  },
});

export default Box;
