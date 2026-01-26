import React, { useCallback, useContext, useEffect, useMemo, useState, ReactElement } from "react";
import { TouchableOpacity, View, StyleSheet, ViewStyle } from "react-native";
import { RText, Space, RView } from "ui-kit/components/atoms";
import { useSpring, AnimatedView } from "ui-kit/libs/react-spring";
import { useConfigRadio } from "ui-kit/components/provider";
import { useHover } from "ui-kit/hooks";
import { RadioGroupContext } from "./Group";

export interface Props {
  value: string;
  title?: string;
  description?: ReactElement | string;
  disabled?: boolean;
  size?: "small" | "medium";
  align?: "flex-start" | "center" | "flex-end";
  [key: string]: any;
  testID?: string;
}

const ANIMATION_DUDATION = 200;

const Radio = (props: Props) => {
  const {
    value,
    title,
    description,
    size,
    disabled,
    testID,
    align,
    ...reactNativeProps
  } = props;
  const [hoverProps = {}, isHovered] = useHover();
  const configs = useConfigRadio();
  const { value: groupValue, size: groupSize, onChange } = useContext(RadioGroupContext);
  const configsBySize = configs.variants[size || groupSize || "medium"];
  const isChecked = value === groupValue;

  const [outlineVisible, setOutlineVisible] = useState<boolean>(false);
  const outlineProps = useSpring({
    opacity: outlineVisible ? 0.2 : 0,
    from: { opacity: 0 },
  });

  useEffect(() => {
    if (!outlineVisible) return;

    const timer = setTimeout(() => {
      setOutlineVisible(false);
    }, ANIMATION_DUDATION);

    return () => {
      clearTimeout(timer);
    };
  }, [outlineVisible]);

  const onRadioPress = useCallback(() => {
    if (disabled || value === groupValue) return;

    setOutlineVisible(true);
    if (onChange) onChange(value);
  }, [disabled, value, groupValue, onChange]);

  const containerStyle: ViewStyle[] = useMemo(() => ([
    styles.container,
    {
      opacity: disabled ? configs?.disabledOpacity : 1,
      alignItems: align || ((title && description) ? "flex-start" : "center"),
     },
  ]), [configs, disabled, title, description, align]);

  const backgroundColorStyle = useMemo(() => {
    const activeColor = configs?.activeBackgroundColor;
    const hoverColor = configs?.hoverBackgroundColor;

    if (isChecked) return activeColor;
    if (isHovered) return hoverColor;

    return "transparent";
  }, [configs, isChecked, isHovered]);

  const radioStyle = useMemo(() => ({
    width: configsBySize.width,
    height: configsBySize.height,
    backgroundColor: backgroundColorStyle,
    borderColor: (isChecked || isHovered) ? configs?.activeBorderColor : configs?.borderColor,
    padding: (configsBySize.width - configsBySize.circleSize) / 2,
    marginTop: (title && description) ? 2 : 0,
  }), [configs, configsBySize, isChecked, isHovered, backgroundColorStyle, title, description]);

  const circleStyle = useMemo(() => ({
    width: configsBySize?.circleSize,
    height: configsBySize?.circleSize,
    backgroundColor: configs.circleColor,
  }), [configsBySize, configs]);

  const outlineStyle = useMemo(() => ({
    width: configsBySize?.width + configsBySize.outline * 2,
    height: configsBySize?.height + configsBySize.outline * 2,
    top: -configsBySize.outline - 1,
    left: -configsBySize.outline - 1,
    backgroundColor: configs.outlineColor,
  }), [configsBySize, configs]);

  return (
    <TouchableOpacity
      activeOpacity={disabled ? 1 : 0.7}
      onPress={onRadioPress}
      disabled={disabled}
      style={containerStyle}
      testID={`${testID}-${value}`}
      {...reactNativeProps}
    >
      <View style={[styles.radio, radioStyle]} {...hoverProps}>
        {isChecked ? (
          <View style={[styles.circle, circleStyle]} />
        ) : null}
        <AnimatedView style={[styles.outline, outlineStyle, outlineProps] as any} />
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
    alignItems: "center",
  },
  radio: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    borderWidth: 1,
  },
  circle: {
    borderRadius: 20,
  },
  outline: {
    position: "absolute",
    opacity: 0,
    borderRadius: 20,
    zIndex: -1,
  },
});

export default Radio;
