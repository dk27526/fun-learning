import React from "react";
import { View, ViewProps, ViewStyle } from "react-native";
import { parsePaddingValue } from "../../utils/helpers";

export interface SpaceProps extends Omit<ViewProps, "style"> {
  size?: string;
  horizontal?: boolean;
  [key: string]: any;
}

const Space = (props: SpaceProps) => {
  const {
    size = "1x",
    horizontal,
    ...reactNativeProps
  } = props;
  delete reactNativeProps.style;

  const value = parsePaddingValue(size);

  const combineStyle: ViewStyle = horizontal ? {
    width: value,
  } : {
    height: value,
  };

  return (
    <View style={combineStyle} {...reactNativeProps} />
  );
};

export default Space;
