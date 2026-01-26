import React, { useMemo } from "react";
import { Pressable, PressableProps, StyleProp, ViewStyle } from "react-native";
import CornerTag from "./CornerTag";
import { ColorNameType, getHexColor } from "ui-kit/configs";
import { useConfigColors, useConfigInlineSelect } from "ui-kit/components/provider";

export interface InlineSelectCardProps extends PressableProps {
  cornerTagSize?: number;
  isSelected?: boolean;
  selectedColor?: ColorNameType;
  unselectedBackgroundColor?: ColorNameType;
  unselectedBorderColor?: ColorNameType;
  [key: string]: any;
}

const InlineSelectCard = (props: InlineSelectCardProps) => {
  const {
    children,
    isSelected,
    testID,
    selectedColor,
    unselectedBackgroundColor,
    unselectedBorderColor,
    cornerTagSize = 28,
    ...reactNativeProps
  } = props;
  const configs = useConfigInlineSelect();
  const colors = useConfigColors();

  const _selectedColor = getHexColor(colors, selectedColor || configs?.selectedColor);
  const _unselectedBgColor = getHexColor(colors, unselectedBackgroundColor || configs?.unselectedBackgroundColor);
  const _unselectedBorderColor = getHexColor(colors, unselectedBorderColor || configs?.unselectedBorderColor);

  const combineStyle: StyleProp<ViewStyle> = useMemo(() => [
    {
      borderRadius: configs?.itemBorderRadius,
      backgroundColor: isSelected ? getHexColor(colors, configs?.selectedBackgroundColor) : _unselectedBgColor,
      borderColor: isSelected ? _selectedColor : _unselectedBorderColor,
      borderWidth: configs?.itemBorderWidth || 0,
      overflow: "hidden",
    },
  ], [configs, isSelected, colors, _unselectedBgColor, _selectedColor, _unselectedBorderColor]);

  const selectedTestID = testID ? `${testID}-selected` : undefined;

  return (
    <Pressable
      style={combineStyle}
      testID={testID}
      {...reactNativeProps}
    >
      {children}
      {/* {isSelected &&
        <CornerTag
          testID={selectedTestID}
          color={selectedColor || configs?.selectedColor}
          size={cornerTagSize}
        />
      } */}
    </Pressable>
  );
};

export default InlineSelectCard;
