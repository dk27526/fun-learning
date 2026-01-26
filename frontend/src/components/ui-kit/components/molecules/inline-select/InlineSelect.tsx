import { isArray, isNumber } from "lodash";
import React, { useEffect, useState } from "react";
import { View, ViewProps, ViewStyle } from "react-native";
import { ColorNameType } from "../../../configs/types";
import { parsePaddingValue } from "../../../utils/helpers";
import { RTextProps } from "../../../components/atoms";
import InlineSelectItem from "./InlineSelectItem";
import { InlineSelectItemType, InlineSelectSize, ListRenderItem } from "./types";
import { getItemValue } from "./utils";
import { useConfigInlineSelect } from "../../../components/provider";

type ItemT = InlineSelectItemType;

export interface InlineSelectProps extends Omit<ViewProps, "style"> {
  testID?: string;
  size?: InlineSelectSize;
  items: ReadonlyArray<ItemT> | null | undefined;
  renderItem?: ListRenderItem<ItemT> | null | undefined;
  keyExtractor?: ((item: ItemT, index: number) => string) | undefined;
  value?: string | string[];
  onChange?(selected: string | string[]): void;
  isMultiple?: boolean;
  /**
   * Total items can be select
   */
  maxSelectable?: number,
  /**
   * Use with isHorizontal = true, Item's width will be equal
   */
  itemSpacing?: string;
  labelProps?: RTextProps;
  unselectedBackgroundColor?: ColorNameType;
  unselectedBorderColor?: ColorNameType;
  /**
  * Wrap: item width fit content
  * Grid: item width equal and split to N column (numColumns props)
  * Stretch: item has flex 1 and in 1 row
  */
  layout?: "wrap" | "grid" | "stretch";
  /**
   * Grid layout with N columns
   */
  numColumns?: number;
  [key: string]: any;
}

const InlineSelect = (props: InlineSelectProps) => {
  const {
    testID,
    size,
    items,
    keyExtractor,
    renderItem,
    value,
    onChange,
    isMultiple,
    maxSelectable,
    unselectedBackgroundColor,
    unselectedBorderColor,
    layout = "wrap",
    itemSpacing = "3x",
    numColumns = 1,
    labelProps,
    ...reactNativeProps
  } = props;
  delete reactNativeProps.style;
  const configs = useConfigInlineSelect();
  const [selectedValues, setSelectedValues] = useState<string[]>([]);

  useEffect(() => {
    updateSelectedValue(value);
  }, [value]);

  const updateSelectedValue = (newVal: any) => {
    if (!newVal) return setSelectedValues([]);
    if (isArray(newVal)) return setSelectedValues(newVal);
    setSelectedValues([newVal]);
  };

  const gutterPx = parsePaddingValue(itemSpacing || configs?.itemSpacing) || 0;

  const calculateWrapperWidth = () => {
    if (layout === "stretch") {
      return {
        flex: 1
      };
    }
    if (layout === "grid" && numColumns) {
      return {
        width: `${100 / numColumns}%`
      };
    }
    return {};
  };

  const itemWrapperStyle = {
    paddingRight: gutterPx,
    paddingBottom: gutterPx,
    ...calculateWrapperWidth(),
  };

  const combineStyle: ViewStyle[] = [
    {
      marginRight: -gutterPx,
      marginBottom: -gutterPx,
      flexDirection: "row",
      flexWrap: layout === "stretch" ? undefined : "wrap",
    }
  ];

  const onPressItem = (item: ItemT) => {
    let newArr = [...selectedValues];
    const itemValue = getItemValue(item);
    const targetIndex = newArr.findIndex(i => i === itemValue);
    if (isMultiple) {
      if (targetIndex > -1) newArr.splice(targetIndex, 1);
      else {
        if (isNumber(maxSelectable) && newArr.length >= maxSelectable) return;
        newArr.push(itemValue);
      }
    } else {
      if (targetIndex === -1) newArr = [itemValue];
    }
    setSelectedValues(newArr);
    if (onChange) onChange(isMultiple ? newArr : newArr[0]);
  };

  return (
    <View testID={testID} style={combineStyle} {...reactNativeProps}>
      {isArray(items) &&
        items.map((item, i) => (
          <View
            style={itemWrapperStyle as any}
            key={keyExtractor ? keyExtractor(item, i) : i}
          >
            <InlineSelectItem
              size={size}
              renderItem={renderItem}
              item={item}
              unselectedBackgroundColor={unselectedBackgroundColor}
              unselectedBorderColor={unselectedBorderColor}
              onPress={() => onPressItem(item)}
              isSelected={selectedValues.some(val => val === getItemValue(item))}
              labelProps={labelProps}
            />
          </View>
        ))
      }
    </View>
  );
};

export default InlineSelect;
