import React, { useState, useCallback, useEffect, useMemo, ReactElement } from "react";
import { StyleSheet, TouchableOpacity, ViewProps, View, ViewStyle } from "react-native";

import { useHover } from "../../hooks";
import Icon from "./Icon";
import { Space, RText, RView } from "../atoms";
import { useConfigCheckBox } from "../provider";
import { useSpring, animated } from "../../libs/react-spring";

export interface CheckBoxProps extends Omit<ViewProps, "style"> {
  title?: string;
  description?: ReactElement | string;
  checked?: boolean;
  disabled?: boolean;
  size?: "small" | "medium";
  shape?: "round" | "circle";
  onPress?: (checked: boolean) => void;
  [key: string]: any;
}

const AnimatedView = animated(View);
const ANIMATION_DUDATION = 200;

const CheckBox = (props: CheckBoxProps) => {
  const {
    disabled,
    onPress,
    title,
    description,
    checked,
    size = "medium",
    shape = "round",
    ...reactNativeProps
  } = props;
  delete reactNativeProps.style;
  const configs = useConfigCheckBox();
  const [isChecked, setChecked] = useState(checked);
  const [hoverProps = {}, isHovered] = useHover();
  const configsBySize = configs.variants[size];

  const [outlineVisible, setOutlineVisible] = useState<boolean>(false);
  // const outlineProps = useSpring({
  //   opacity: outlineVisible ? 0.2 : 0,
  //   from: { opacity: 0 },
  // });

  useEffect(() => {
    setChecked(checked);
  }, [checked]);

  useEffect(() => {
    if (!outlineVisible) return;

    const timer = setTimeout(() => {
      setOutlineVisible(false);
    }, ANIMATION_DUDATION);

    return () => {
      clearTimeout(timer);
    };
  }, [outlineVisible]);

  const containerStyle: ViewStyle[] = useMemo(() => ([
    styles.container,
    {
      opacity: disabled ? configs?.disabledOpacity : 1,
      alignItems: (title && description) ? "flex-start" : "center",
     },
  ]), [configs, disabled, title, description]);

  const onCheckBoxPress = useCallback(() => {
    if (disabled) return;

    setOutlineVisible(true);
    if (onPress) {
      onPress(!isChecked);
    } else {
      setChecked(!isChecked);
    }
  }, [disabled, onPress, isChecked]);

  const backgroundColorStyle = useMemo(() => {
    const activeColor = shape === "round" ? configs?.activeBackgroundColor : configs?.circleActiveBackgroundColor;
    const hoverColor = shape === "round"
      ? configs?.hoverBackgroundColor
      : isChecked ? configs?.circleHoverBackgroundColor : configs?.hoverBackgroundColor;

    if (isChecked) return activeColor;
    if (isHovered) return hoverColor;

    return "transparent";
  }, [configs, isChecked, isHovered, shape]);

  const checkboxStyle = useMemo(() => ({
    width: configsBySize.width,
    height: configsBySize.height,
    borderRadius: shape === "round" ? configs?.roundBorderRadius : 16,
    backgroundColor: backgroundColorStyle,
    borderColor: (isChecked || isHovered) ? configs?.activeBorderColor : configs?.borderColor,
    borderWidth: 1,
    padding: (configsBySize.width - configsBySize.iconSize) / 2,
    marginTop: (title && description) ? 2 : 0,
  }), [configs, configsBySize, shape, isChecked, isHovered, backgroundColorStyle, title, description]);

  const outlineStyle = useMemo(() => ({
    width: configsBySize?.width + configsBySize.outline * 2,
    height: configsBySize?.height + configsBySize.outline * 2,
    top: -configsBySize.outline - 1,
    left: -configsBySize.outline - 1,
    backgroundColor: configs.outlineColor,
    borderRadius: shape === "round" ? 4 : 20,
  }), [configsBySize, configs, shape]);

  return (
    <TouchableOpacity
      activeOpacity={disabled ? 1 : 0.7}
      onPress={onCheckBoxPress}
      disabled={disabled}
      style={containerStyle}
      {...reactNativeProps}
    >
      <View
        testID={isChecked ? "checkbox-selected" : undefined}
        style={[styles.checkbox, checkboxStyle]}
        {...hoverProps}
      >
        {isChecked ? (
          <Icon
            name="check"
            size={configsBySize.iconSize}
            color={shape === "round" ? configs?.checkIconColor : configs?.circleCheckIconColor}
          />
        ) : null}
        <View style={[styles.outline, outlineStyle] as any} />
      </View>
      {(!!title || !!description) && (
        <>
          <Space size="2x" horizontal />
          <RView flex={1}>
            {!!title && <RText type={configsBySize.titleType} fontWeight="semibold">{title}</RText>}
            {typeof description === "string"
              ? <RText type={configsBySize?.descriptionType}>{description}</RText>
              : <>{description}</>}
          </RView>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  checkbox: {
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    padding: 4,
  },
  outline: {
    position: "absolute",
    opacity: 0,
    zIndex: -1,
  },
});

export default CheckBox;
