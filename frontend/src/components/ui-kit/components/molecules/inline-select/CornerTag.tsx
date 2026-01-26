import Icon from "ui-kit/components/atoms/Icon";
import { useConfigInlineSelect } from "ui-kit/components/provider";
import { ColorNameType } from "ui-kit/configs/types";
import React from "react";
import { View } from "react-native";

export interface CornerTagProps {
  color?: ColorNameType;
  width?: number;
  height?: number;
  testID?: string;
  size?: number;
}

const CornerTag = (props: CornerTagProps) => {
  const {
    color,
    size,
    testID,
  } = props;
  const configs = useConfigInlineSelect();

  return (
    <View
      style={{
        position: "absolute",
        top: - configs.itemBorderWidth,
        right: - configs.itemBorderWidth,
      }}
      testID={testID}
    >
      <Icon
        name="tick-corner"
        color={color}
        size={size}
      />
    </View>
  );
};

export default CornerTag;
