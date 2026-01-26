import React, { useMemo } from "react";
import { Pressable, PressableProps, StyleProp, StyleSheet, ViewStyle } from "react-native";
import RText, { RTextProps } from "ui-kit/components/atoms/RText";
import { InlineSelectItemType, InlineSelectSize, ListRenderItem } from "./types";
import { getDisplayLabel, getItemValue } from "./utils";
import CornerTag from "./CornerTag";
import { ColorNameType, getHexColor } from "ui-kit/configs";
import { useConfigColors, useConfigInlineSelect } from "ui-kit/components/provider";
import { RView, Space } from "ui-kit/components/atoms";

type ItemT = InlineSelectItemType;

export interface InlineSelectItemProps extends PressableProps {
  size?: InlineSelectSize;
  item?: ItemT;
  renderItem?: ListRenderItem<ItemT> | null | undefined;
  isSelected?: boolean;
  style?: StyleProp<ViewStyle>;
  unselectedBackgroundColor?: ColorNameType;
  unselectedBorderColor?: ColorNameType;
  labelProps?: RTextProps;
  [key: string]: any;
}

const InlineSelectItem = (props: InlineSelectItemProps) => {
  const {
    size,
    item,
    renderItem,
    isSelected,
    style,
    unselectedBackgroundColor,
    unselectedBorderColor,
    labelProps,
    ...reactNativeProps
  } = props;
  const configs = useConfigInlineSelect();
  const colors = useConfigColors();
  const configSize = configs?.sizes?.[size || configs?.itemSize || "medium"];

  const borderWidth = configs?.itemBorderWidth || 0;

  const _unselectedBgColor = getHexColor(colors, unselectedBackgroundColor || configs?.unselectedBackgroundColor);
  const _unselectedBorderColor = getHexColor(colors, unselectedBorderColor || configs?.unselectedBorderColor);

  const combineStyle: StyleProp<ViewStyle> = useMemo(() => [
    styles.container,
    {
      paddingVertical: (configSize?.paddingVertical || 0) - borderWidth,
      paddingHorizontal: (configSize?.paddingHorizontal || 0) - borderWidth,
      borderRadius: configs?.itemBorderRadius,
      alignItems: configs?.itemAlign,
      backgroundColor: isSelected ? getHexColor(colors, configs?.selectedBackgroundColor) : _unselectedBgColor,
      borderColor: isSelected ? getHexColor(colors, configs?.selectedColor) : _unselectedBorderColor,
      borderWidth,
      flexGrow: 1,
    },
    style,
  ], [borderWidth, configSize, configs, isSelected, style, _unselectedBgColor, colors, _unselectedBorderColor]);

  const body = useMemo(() => {
    if (!item) return null;
    if (renderItem) return renderItem(item);

    const parts = [];
    if (item.left) {
      parts.push(item.left);
    }
    parts.push(
      <RText
        type={configSize?.labelType}
        fontWeight={"semibold"}
        color={isSelected ? configs?.selectedColor : undefined}
        {...labelProps}
      >
        {getDisplayLabel(item)}
      </RText>
    );
    if (item.right) {
      parts.push(item.right);
    }
    return (
      <RView alignItems="center" flexDirection="row" flexGrow={1}>
        {parts.map((part, i) => {
          return (
            <RView key={`inlineSelectItem${i}`} flexDirection="row">
              {i !== 0 && <Space size={configSize.iconSpacing} horizontal />}
              {part}
            </RView>
          );
        })}
      </RView>
    );
  }, [item, renderItem, configSize, labelProps, isSelected, configs]);

  // follow v1 to keep the same cucumber step definitions
  const testID = item ? (item?.testID || `${getItemValue(item)}-item`) : "";
  const selectedTestID = `${testID}-selected`;

  return (
    <Pressable
      style={combineStyle}
      testID={testID}
      {...reactNativeProps}
    >
      {body}
      {/* {isSelected &&
        <CornerTag
          testID={selectedTestID}
          color={configs?.iconColor}
          size={configSize?.cornerTagSize}
        />
      } */}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
});

export default InlineSelectItem;
