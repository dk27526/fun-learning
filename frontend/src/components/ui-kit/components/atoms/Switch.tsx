import React, { useMemo, useCallback, useState, useRef, useEffect } from "react";
import { StyleSheet, Pressable, Animated, Easing } from "react-native";
import { useUpdate, useHover, usePressIn } from "../../hooks";
import { useConfigSwitch } from "../provider";

export interface SwitchProps {
  testID?: string;
  onChange?(value: boolean): void;
  size?: "small" | "medium";
  defaultValue?: boolean;
  value?: boolean;
  disabled?: boolean;
}

const ANIMATION_DUDATION = 200;

const AnimatedView = Animated.View;
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const Switch = ({
  testID,
  size,
  value: propValue,
  defaultValue,
  onChange,
  disabled,
}: SwitchProps) => {
  const configs = useConfigSwitch();
  const configsBySize = configs.variants[size || "medium"];
  const initValue = propValue ?? defaultValue ?? false;
  const [value, setValue] = useState<boolean>(initValue);
  const animatedValue = useRef(new Animated.Value(initValue ? 1 : 0)).current;
  const [hoverProps = {}, isHovered] = useHover();
  const [pressInProps = {}, isPressIn] = usePressIn();

  const [outlineVisible, setOutlineVisible] = useState<boolean>(false);
  const outlineOpacity = useRef(new Animated.Value(0)).current;

  const containerStyle = useMemo(() => [
    styles.container, {
      width: configsBySize.width,
      height: configsBySize.height,
      borderRadius: configsBySize.height / 2,
      paddingHorizontal: configsBySize.paddingHorizontal,
      backgroundColor: animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [configs.backgroundInactiveColor, configs.backgroundActiveColor]
      })
    },
    ((isHovered || isPressIn) && !disabled && !value) && { backgroundColor: configs?.hoverBackgroundColor },
    disabled && { opacity: 0.4 },
  ], [configs, animatedValue, configsBySize, disabled, isHovered, isPressIn, value]);

  const thumbActiveTranslateX = useMemo(() => (
    configsBySize.width - configsBySize.thumbSize - configsBySize.paddingHorizontal * 2
  ), [configsBySize]);

  const thumbStyle = useMemo(() => [{
      width: configsBySize?.thumbSize,
      height: configsBySize?.thumbSize,
      borderRadius: configsBySize?.thumbSize / 2,
      backgroundColor: configs.thumbColor,
      transform: [{
        translateX: animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, thumbActiveTranslateX || 10]
        })
      }]
    }
  ], [thumbActiveTranslateX, animatedValue, configsBySize, configs]);

  const onPress = useCallback(() => {
    setOutlineVisible(true);

    if (onChange) onChange(!value);
    else setValue(!value);
  }, [onChange, value, setOutlineVisible]);

  useEffect(() => {
    if (!outlineVisible) return;

    // Animate outline opacity in
    Animated.timing(outlineOpacity, {
      toValue: 0.2,
      duration: ANIMATION_DUDATION / 2,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false
    }).start();

    const timer = setTimeout(() => {
      // Animate outline opacity out
      Animated.timing(outlineOpacity, {
        toValue: 0,
        duration: ANIMATION_DUDATION / 2,
        easing: Easing.out(Easing.ease),
        useNativeDriver: false
      }).start(() => {
        setOutlineVisible(false);
      });
    }, ANIMATION_DUDATION);

    return () => {
      clearTimeout(timer);
    };
  }, [outlineVisible, outlineOpacity]);

  useUpdate(() => {
    setValue(!!propValue);
  }, [propValue]);

  useUpdate(() => {
    Animated.timing(animatedValue, {
      toValue: value ? 1 : 0,
      duration: ANIMATION_DUDATION,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false
    }).start();
  }, [value]);

  const outlineStyle = useMemo(() => ({
    width: configsBySize?.width + configsBySize.outline * 2,
    height: configsBySize?.height + configsBySize.outline * 2,
    top: -configsBySize.outline,
    left: -configsBySize.outline,
    backgroundColor: configs.backgroundActiveColor,
  }), [configsBySize, configs]);

  const testIDSuffix = value ? "on" : "off";

  return (
    <AnimatedPressable
      {...hoverProps}
      {...pressInProps}
      testID={testID ? `${testID} ${testID}-${testIDSuffix}` : undefined}
      style={containerStyle}
      onPress={onPress}
      disabled={disabled}
    >
      <AnimatedView style={thumbStyle} />
      <AnimatedView style={[styles.outline, outlineStyle, { opacity: outlineOpacity }]} />
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  outline: {
    position: "absolute",
    borderRadius: 20,
    opacity: 0,
    zIndex: -1,
  },
});

export default Switch;
