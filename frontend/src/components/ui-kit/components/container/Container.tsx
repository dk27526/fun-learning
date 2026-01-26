import { useConfigColors, useConfigResponsive } from "../provider";
import { ColorNameType, getHexColor } from "../../configs";
import { useMdScreen, useSmScreen, useXlScreen } from "../../hooks/useScreen";
import React, { ReactNode, useMemo } from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import useAppDimensions from "@/hooks/useAppDimensions";
import { isNativeApp } from "../../utils";

export interface ContainerProps extends ViewProps {
  children?: ReactNode;
  testID?: string;
  backgroundColor?: ColorNameType;
  fullHeight?: boolean;
  noGutter?: boolean;
  flex?: number;
}


const Container = (props: ContainerProps) => {
  const { children, testID, backgroundColor, fullHeight, noGutter, flex, ...reactNativeProps } = props;
  delete reactNativeProps.style;

  const { contentMaxWidth } = useConfigResponsive();
  const { height: screenHeight } = useAppDimensions();
  const colors = useConfigColors();
  const isSmScreen = useSmScreen();
  const isMdScreen = useMdScreen();
  const isXlScreen = useXlScreen();

  const paddingHorizontal = useMemo(() => {
    if (isXlScreen) return 0;
    if (isMdScreen) return 40;
    if (isSmScreen) return 24;
    return 12;
  }, [isMdScreen, isSmScreen, isXlScreen]);

  const extraWidth = useMemo(() => (
    noGutter ? 0 : paddingHorizontal * 2
  ), [noGutter, paddingHorizontal]);

  const containerStyle = useMemo(() => [
    styles.container,
    {
      zIndex: isNativeApp ? undefined : "unset" as any,
      backgroundColor: backgroundColor ? getHexColor(colors, backgroundColor) : undefined,
      paddingHorizontal: noGutter ? 0 : paddingHorizontal,
    },
    fullHeight && { minHeight: screenHeight },
    isXlScreen && { maxWidth: contentMaxWidth.xl + extraWidth },
    flex ? { flex } : {},
  ], [
    isXlScreen, contentMaxWidth, colors, backgroundColor,
    screenHeight, fullHeight, noGutter, flex, extraWidth, paddingHorizontal,
  ]);

  return (
    <View
      testID={testID}
      style={containerStyle}
      {...reactNativeProps}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginHorizontal: "auto",
  },
});

export default Container;
