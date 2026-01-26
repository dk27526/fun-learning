import React, { useCallback, useState, useMemo, useRef, ReactElement } from "react";
import {
  View,
  StyleSheet,
  Pressable,
  Animated,
  ViewStyle,
} from "react-native";
import lodash from "lodash";
import { isNativeApp } from "ui-kit/utils";
import { useUpdate } from "ui-kit/hooks";
import { Icon } from "../../atoms";
import RText from "../../atoms/RText";
import OptionList from "./OptionList";
import { useConfigColors, useConfigDropdown } from "../../provider";
import { getHexColor } from "ui-kit/configs";

export type DropdownSize = "small" | "medium" | "large";
export type OptionValue = string | number;

export type Option = {
  label: string,
  value: OptionValue,
  testID?: string,
  left?: ReactElement
  disabled?: boolean;
}

interface DropdownProps {
  testID?: string;
  arrowStyle: "outline" | "bulk" | "bulk-down";
  shape?: "default" | "rounded";
  error?: boolean | string;
  size?: DropdownSize;
  defaultValue?: OptionValue;
  value?: OptionValue;
  placeholder?: string;
  left?: ReactElement;
  disabled?: boolean;
  fullWidth?: boolean;
  options: Option[];
  onSelect?: (value: OptionValue) => void;
  minWidth?: number;
  bottomSheetTitle?: string;
  bottomSheetTitleAlign?: "left" | "center";
  maxHeight?: number;
  align?: "left" | "right";
  header?: ReactElement;
  shouldPreventMultiModal?: boolean;
  biggerArrow?: boolean;
  biggerIcon?: boolean;
}

const Dropdown = ({
  size = "medium",
  arrowStyle = "outline",
  shape = "default",
  left,
  defaultValue,
  value: propValue,
  disabled,
  error,
  fullWidth = true,
  placeholder,
  onSelect,
  testID,
  options,
  minWidth,
  bottomSheetTitle,
  bottomSheetTitleAlign,
  align = "left",
  biggerArrow = false,
  biggerIcon = false,
  ...props
}: DropdownProps) => {
  const configs = useConfigDropdown();
  const colors = useConfigColors();
  const optionList: any = useRef();
  const [value, setValue] = useState(defaultValue || propValue);
  const configsBySize = configs?.variants[size];
  const animateOffset = useRef(new Animated.Value(0)).current;

  useUpdate(() => {
    if (propValue !== value) setValue(propValue);
  }, [propValue]);

  const triggerAnimation = useCallback((open: boolean) => {
    animateOffset.setValue(open ? 1 : 0);
  }, [animateOffset]);

  const onOpen = useCallback(() => {
    if (disabled) return;

    optionList.current?.open();
    triggerAnimation(true);
  }, [disabled, triggerAnimation]);

  const onClose = useCallback(() => {
    triggerAnimation(false);
  }, [triggerAnimation]);

  const onItemSelect = useCallback((v: any) => {
    optionList.current?.close();
    if (onSelect) onSelect(v);
    setValue(v);
  }, [onSelect]);

  const valueOption = useMemo(() => (
    options?.find(option => option.value === value)
  ), [value, options]);

  const dropdownStyle: ViewStyle[] = useMemo(() => [
    styles.dropdown,
    {
      borderColor: shape === "rounded" ? "transparent" : getHexColor(colors, error ? configs?.onErrorColor : configs?.borderColor),
      borderRadius: shape === "rounded" ? 100 : configs?.borderRadius,
      paddingHorizontal: configsBySize?.paddingHorizontal,
      paddingRight: size === "large" ? 12 : undefined,
      opacity: (disabled && shape === "default" && arrowStyle === "outline") ? configs?.disabledOpacity : 1,
      height: configsBySize?.height,
      alignSelf: (fullWidth || isNativeApp) ? "auto" : align === "left" ? "flex-start" : "flex-end",
      backgroundColor: getHexColor(colors, (shape === "rounded" || arrowStyle !== "outline" && disabled) ? "gray50" : "backgroundLight2"),
      borderWidth: configs?.borderWidth,
    },
  ], [configs, error, configsBySize, colors, align, fullWidth, arrowStyle, shape, size, disabled]);

  const containerStyle = useMemo(() => [
    {
      minWidth,
      zIndex: isNativeApp ? undefined : "unset" as any,
    },
    fullWidth && styles.fullWidth,
  ], [minWidth, fullWidth]);

  const valueContainerStyle = useMemo(() => [
    styles.valueContainer,
    !valueOption && styles.placeholder,
    left && styles.textWithLeft,
  ], [left, valueOption]);

  const errorTextStyle = useMemo(() => [
    styles.errorText,
    {
      color: getHexColor(colors, configs?.onErrorColor),
    }
  ], [configs, colors]);

  const iconStyle = useMemo(
    () => ({
      transform: arrowStyle !== "bulk" ? [
        {
          rotate: animateOffset.interpolate({
            inputRange: [0, 1],
            outputRange: ["90deg", "-90deg"],
          }),
        },
      ] : undefined,
      opacity: disabled && (shape === "rounded" || arrowStyle !== "outline") ? configs?.disabledOpacity : 1,
    }),
    [arrowStyle, animateOffset, disabled, shape, configs?.disabledOpacity]
  );

  const displayLabel = useMemo(() => {
    if (!valueOption) return placeholder;
    return valueOption.label;
  }, [placeholder, valueOption]);

  const leftIcon = left ? React.cloneElement(left, { size: biggerIcon ? configsBySize?.iconBigSize : configsBySize?.iconSize }) : left;
  return (
    <View style={containerStyle} testID={testID}>
      <Pressable
        testID={`${testID}-dropdown-toggle`}
        onPress={onOpen}
      >
        <View style={dropdownStyle}>
          {Boolean(leftIcon) && (
            <View style={[styles.leftElement, disabled && (shape === "rounded" || arrowStyle !== "outline") && { opacity: configs?.disabledOpacity } ]}>{leftIcon}</View>
          )}
          <View style={valueContainerStyle}>
            <RText 
              numberOfLines={1}
              type={configsBySize.labelType} 
              fontWeight={arrowStyle === "outline" ? "regular" : "medium"} 
              opacity={disabled && shape === "rounded" ? "low" : undefined}
              color={disabled && arrowStyle !== "outline" && shape !== "rounded" ? "gray400" : undefined}
            >
              {displayLabel}
            </RText>
          </View>
          <Animated.View style={iconStyle}>
            <Icon
              name={arrowStyle === "outline" ? "chevron-right" : "chevron-right-bulk"}
              size={biggerArrow ? configsBySize?.arrowBigSize : configsBySize?.arrowSize}
              color={configs?.iconArrowColor}
            />
          </Animated.View>
        </View>
      </Pressable>
      <OptionList
        testID={testID}
        ref={optionList}
        onClose={onClose}
        onSelect={onItemSelect}
        value={value}
        size={size}
        bottomSheetTitle={bottomSheetTitle}
        bottomSheetTitleAlign={bottomSheetTitleAlign}
        options={options}
        {...props}
      />
      {lodash.isString(error) && (
        <RText
          type={configs?.errorTextFontSize}
          style={errorTextStyle}
        >
          {error}
        </RText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  dropdown: {
    height: 40,
    flexDirection: "row",
    alignItems: "center",
    userSelect: "none",
  },
  textWithLeft: {
    paddingLeft: 8
  },
  placeholder: {
    opacity: 0.4
  },
  errorText: {
    marginTop: 3
  },
  leftElement: {
    flexDirection: "row",
    alignItems: "center"
  },
  fullWidth: {
    width: "100%"
  },
  valueContainer: {
    flex: 1,
    justifyContent: "center",
    paddingRight: 8,
  }
});

export default Dropdown;
