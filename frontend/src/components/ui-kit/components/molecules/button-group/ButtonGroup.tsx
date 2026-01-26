import React, { useCallback, useEffect, useMemo, useState, ReactElement, forwardRef, useImperativeHandle } from "react";
import { View, ViewProps, ViewStyle, StyleSheet } from "react-native";
import cls from "classnames";
import Button from "../../atoms/Button";
import { COLORS } from "../../../configs";
import { useHover } from "../../../hooks";
import { ButtonSizeName } from "../../../configs";

type OptionItemType = {
  label?: string;
  disabled?: boolean;
  icon?: ReactElement;
  [key: string]: any;
};

export interface ButtonGroupProps extends Omit<ViewProps, "style"> {
  items: ReadonlyArray<OptionItemType> | null | undefined;
  layout?: "wrap" | "stretch";
  size?: "medium" | "small" | "extra-small",
  initIndex?: number;
  testID?: string;
  onChange?: (index: number) => void;
  onPressButton?: (index: number) => void;
  disableSelection?: boolean;
  [key: string]: any;
}

const ButtonGroup = forwardRef((props: ButtonGroupProps, ref) => {
  const {
    items,
    layout = "wrap",
    size = "medium",
    initIndex,
    onPressButton,
    onChange,
    testID,
    keyExtractor,
    ...restProps
  } = props;
  const [selectedIndex, setSelectedIndex] = useState<number>(initIndex ?? 0);

  useImperativeHandle(ref, () => ({
    changeButton,
  }));

  const onPressItem = useCallback((index: number) => {
    if (selectedIndex === index) return;

    if (onPressButton) {
      onPressButton(index);
    } else {
      setSelectedIndex(index);
    }

    onChange && onChange(index);
  }, [selectedIndex, onPressButton, onChange]);

  const changeButton = useCallback((index: number): void => {
    setSelectedIndex(index);
  }, []);

  const containerStyle: ViewStyle = useMemo(() => ({
    alignItems: layout === "stretch" ? "stretch": "flex-start",
  }), [layout]);

  return (
    <View style={containerStyle} testID={testID} {...restProps}>
      <View style={styles.itemWrapper}>
        {items?.map((item, i) => (
          <ButtomItem
            testID={cls("button-group-item", testID)}
            item={item}
            index={i}
            layout={layout}
            size={size}
            selectedIndex={selectedIndex}
            onPressItem={onPressItem}
            key={keyExtractor ? keyExtractor(item, i) : i}
            {...props}
          />
        ))}
      </View>
    </View>
  );
});

type ButtonItemType = {
  item: OptionItemType;
  index: number;
  selectedIndex: number;
  layout: string;
  size: ButtonSizeName;
  disableSelection?: boolean;
  onPressItem: (index: number) => void;
};

const ButtomItem = (props: ButtonItemType) => {
  const {
    item,
    index,
    selectedIndex,
    layout,
    size,
    onPressItem,
    disableSelection,
  } = props;
  const [hoverProps = {}, isHovered] = useHover();

  const isActive = (isHovered || selectedIndex === index) && !item?.disabled;

  const backgroundColor = useMemo(() => (
    disableSelection || !isActive ? "white" : "backgroundGray"
  ), [disableSelection, isActive]);

  return (
    <>
      {index > 0 && <View style={styles.verticalLine} />}
      <View style={layout === "stretch" ? styles.even : null}>
        <Button
          type="text"
          size={size}
          title={item.label}
          backgroundColor={backgroundColor}
          shape="sharp-edged"
          disabled={item.disabled}
          onPress={() => onPressItem(index)}
          left={item.icon}
          {...hoverProps}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  itemWrapper: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: COLORS.borderPrimary,
    borderRadius: 8,
    overflow: "hidden",
  },
  even: {
    flex: 1,
  },
  verticalLine: {
    width: 1,
    backgroundColor: COLORS.borderPrimary,
  }
});

export default ButtonGroup;
