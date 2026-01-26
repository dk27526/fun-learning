import React, { ReactNode, useMemo } from "react";
import { useConfigColors } from "../provider";
import { StyleSheet, View, ViewProps } from "react-native";
import useAppDimensions from "@/hooks/useAppDimensions";
import { isNativeApp } from "../../utils";
import { ColorNameType, getHexColor } from "../../configs";

export interface ContainerCompactProps extends ViewProps {
  children?: ReactNode;
  testID?: string;
  backgroundColor?: ColorNameType;
  fullHeight?: boolean;
  noGutter?: boolean;
  flex?: number;
}

const PADDING_HORIZONTAL = 12;
const CONTENT_MAX_WIDTH = 540;

const ContainerCompact = (props: ContainerCompactProps) => {
  const { children, testID, fullHeight, backgroundColor, noGutter = true, flex, ...reactNativeProps } = props;
  delete reactNativeProps.style;

  const { height: screenHeight } = useAppDimensions();
  const colors = useConfigColors();

  const containerStyle = useMemo(() => {
    const extraWidth = noGutter ? 0 : PADDING_HORIZONTAL * 2;
    return [
      styles.container,
      {
        zIndex: isNativeApp ? undefined : "unset" as any,
        backgroundColor: backgroundColor ? getHexColor(colors, backgroundColor) : undefined,
        paddingHorizontal: noGutter ? 0 : PADDING_HORIZONTAL,
        maxWidth: CONTENT_MAX_WIDTH + extraWidth
      },
      fullHeight && { minHeight: screenHeight },
      flex ? { flex } : {},
    ];
  }, [screenHeight, fullHeight, noGutter, flex, backgroundColor, colors]);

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

export default ContainerCompact;
