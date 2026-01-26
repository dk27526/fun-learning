import React, { ReactNode, useMemo } from "react";
import { View, StyleSheet } from "react-native";

interface Props {
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
  width?: number;
  children: ReactNode;
  [key: string]: any;
}

const Absolute = ({
  children,
  top,
  right,
  bottom,
  left,
  width,
  ...reactNativeProps
}: Props) => {
  delete reactNativeProps.style;

  const containerStyle = useMemo(() => ([
    styles.container,
    (!!top || top === 0) && { top },
    (!!right || right === 0) && { right },
    (!!bottom || bottom === 0) && { bottom },
    (!!left || left === 0) && { left },
    (!!width || width === 0) && { width },
  ]), [top, right, bottom, left, width]);

  return <View style={containerStyle} {...reactNativeProps}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
  },
});


export default Absolute;
