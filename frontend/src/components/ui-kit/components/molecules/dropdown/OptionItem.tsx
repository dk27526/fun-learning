import React, { useCallback, useMemo } from "react";
import { StyleSheet, View, Pressable } from "react-native";
import cls from "classnames";

import { Icon, RText } from "../../atoms";
import type { Option, DropdownSize, OptionValue } from "./Dropdown";
import { useConfigColors, useConfigDropdown } from "../../provider";
import { getHexColor } from "ui-kit/configs";
import { useHover } from "ui-kit/hooks";

interface OptionItemProps extends Option {
  onSelect?: (value: OptionValue) => void;
  isSelected?: boolean;
  size: DropdownSize;
}

const OptionItem = ({
  value,
  label,
  onSelect,
  isSelected,
  testID,
  left,
  size,
  disabled,
}: OptionItemProps) => {
  const colors = useConfigColors();
  const configs = useConfigDropdown();
  const configsBySize = configs?.variants[size];
  const [hoverProps = {}, isHovered] = useHover();

  const onPress = useCallback(() => {
    if (disabled) return;

    onSelect?.(value);
  }, [disabled, value, onSelect]);

  const optionStyle = useMemo(() => ([
    styles.optionItem,
    {
      height: configsBySize.height,
      paddingHorizontal: configsBySize.paddingHorizontal,
    },
    (isHovered && !disabled) && {
      backgroundColor: getHexColor(colors, configs.selectedOptionBgColor),
    },
    disabled && {
      opacity: configs?.disabledOpacity,
      cursor: "default",
    },
  ]), [colors, configs, configsBySize, isHovered, disabled]);

  const leftIcon = left ? React.cloneElement(left, { size: configsBySize?.iconSize }) : left;
  return (
    <Pressable
      testID={cls("dropdown-menu-item", testID, { selected: isSelected })}
      style={optionStyle as any}
      onPress={onPress}
      {...hoverProps}
    >
      <View style={styles.horizon}>
        {!!leftIcon && <>{leftIcon}</>}
        <View style={styles.label}>
          <RText type={configsBySize.labelType}>{label}</RText>
        </View>
      </View>
      {isSelected && (
        <Icon name="tick" color={configs.iconCheckedColor} size={16} />
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  optionItem: {
    marginBottom: 6,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  label: {
    paddingHorizontal: 8.
  },
  horizon: {
    flexDirection: "row",
    alignItems: "center"
  },
});

export default React.memo(OptionItem);
