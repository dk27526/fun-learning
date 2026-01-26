import { isArray, isNumber } from "lodash";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { View, ViewProps, ViewStyle } from "react-native";
import { parsePaddingValue } from "../../../utils/helpers";
import CheckBox, { CheckBoxProps } from "../../atoms/CheckBox";

export type OptionItemType = {
  value: string;
  label: string;
  testID?: string;
  disabled?: boolean;
  [key: string]: any;
};

type ItemT = OptionItemType;

export interface CheckBoxGroupProps extends Omit<ViewProps, "style"> {
  items: ReadonlyArray<ItemT> | null | undefined;
  value?: string | string[];
  onChange?(selected: string | string[]): void;
  isMultiple?: boolean;
  /**
   * Total items can be select
   */
  maxSelectable?: number,
  itemProps?: CheckBoxProps;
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

const CheckBoxGroup = (props: CheckBoxGroupProps) => {
  const {
    items,
    keyExtractor,
    value,
    onChange,
    isMultiple,
    maxSelectable,
    layout = "wrap",
    itemSpacing = "4x",
    numColumns = 1,
    itemProps,
    ...reactNativeProps
  } = props;
  delete reactNativeProps.style;

  const [selectedValues, setSelectedValues] = useState<string[]>([]);

  useEffect(() => {
    updateSelectedValue(value);
  }, [value]);

  const updateSelectedValue = (newVal: any) => {
    if (!newVal) return setSelectedValues([]);
    if (isArray(newVal)) return setSelectedValues(newVal);
    setSelectedValues([newVal]);
  };

  const gutterPx = parsePaddingValue(itemSpacing) || 0;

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

  const combineStyle: ViewStyle[] = useMemo(() => [
    {
      marginRight: -gutterPx,
      marginBottom: -gutterPx,
      flexDirection: "row",
      flexWrap: layout === "stretch" ? undefined : "wrap",
    }
  ], [gutterPx, layout]);

  const onPressItem = useCallback((item: ItemT) => {
    let newArr = [...selectedValues];
    const itemValue = item.value;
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
  }, [isMultiple, onChange, selectedValues, maxSelectable]);

  return (
    <View style={combineStyle} {...reactNativeProps}>
      {isArray(items) &&
        items.map((item, i) => (
          <View
            style={itemWrapperStyle as any}
            key={keyExtractor ? keyExtractor(item, i) : i}
          >
            <CheckBox
              {...itemProps}
              title={item.label}
              disabled={item?.disabled}
              checked={selectedValues.some(val => val === item.value)}
              onPress={() => onPressItem(item)}
            />
          </View>
        ))
      }
    </View>
  );
};

export default CheckBoxGroup;
