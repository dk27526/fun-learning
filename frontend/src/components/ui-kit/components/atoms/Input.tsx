import React, {
  useCallback, useState, useMemo, ReactElement, useRef, useImperativeHandle, forwardRef, useEffect,
} from "react";
import {
  View,
  TextInput,
  StyleSheet,
  TextInputProps,
  StyleProp,
  NativeSyntheticEvent,
  TextInputFocusEventData,
  TextStyle,
  Pressable,
  Modal,
} from "react-native";
import { isString } from "lodash";
import { RText, Icon, Space, Absolute } from "../atoms";
import { useConfigColors, useConfigInput, useConfigTypography } from "../provider";
import { ColorNameType, getHexColor, InputVariantName, TypoVariantName } from "../../configs";
import { isWeb, isAndroid } from "../../utils";
import { animated, useSpring } from "../../libs/react-spring";

export interface InputProps extends Omit<TextInputProps, "style"> {
  error?: boolean | string;
  size?: InputVariantName;
  shape?: "rounded" | "circle" | "sharp-edged";
  label?: string;
  info?: string;
  left?: ReactElement;
  right?: ReactElement;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  fluid?: boolean;
  minWidth?: number;
  fontFamily?: string;
  infoProps?: {
    backgroundColor?: ColorNameType;
    textType?: TypoVariantName;
    textColor?: ColorNameType;
    position: "center" | "left" | "right";
  };
  showMask?: boolean;
  onPressInput?: () => void;
}

export interface InputRef {
  focus: () => void;
  blur: () => void;
  clear: () => void;
}

const AnimatedView = animated(Pressable);

const Input = forwardRef<InputRef, InputProps>((props, ref) => {
  const {
    testID,
    size = "medium",
    shape = "rounded",
    label,
    info,
    left,
    right,
    disabled,
    readOnly,
    required,
    error,
    fluid = true,
    onBlur,
    onFocus,
    minWidth,
    infoProps,
    showMask,
    onPressInput,
    fontFamily,
    ...reactNativeProps
  } = props;
  delete reactNativeProps.style;
  const inputRef = useRef<TextInput>(null);
  const colors = useConfigColors();
  const configs = useConfigInput();
  const typography = useConfigTypography();
  const [status, setStatus] = useState<"focus" | null>(null);
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [iconInfoLayout, setInfoIconLayout] = useState({ left: 0, top: 0 });
  const [tooltipSize, setTooltipSize] = useState({ width: 0, height: 0 });
  const configsBySize = configs?.variants?.[size];
  const [{ opacity }, springHelpers] = useSpring(() => ({
    opacity: 0,
  }));

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus?.(),
    blur: () => inputRef.current?.blur?.(),
    clear: () => inputRef.current?.clear?.(),
  }));

  const handleBlur = useCallback((event: NativeSyntheticEvent<TextInputFocusEventData>) => {
    setStatus(null);
    onBlur?.(event);
  }, [onBlur]);

  const handleFocus = useCallback((event: NativeSyntheticEvent<TextInputFocusEventData>) => {
    setStatus("focus");
    onFocus?.(event);
  }, []);

  const handleInfoIconLayout = useCallback((event: any) => {
    const { x, top } = event.nativeEvent.layout;
    setInfoIconLayout({ left: x, top });
  }, []);

  const toggleTooltipVisible = useCallback(() => setTooltipVisible(!tooltipVisible), [tooltipVisible]);

  useEffect(() => {
    if (tooltipVisible) {
      setTimeout(() => {
        springHelpers.start({
            opacity: 1,
            config: { duration: 200 },
          });
      }, 50);
    } else {
      springHelpers.start({
        opacity: 0,
        config: { duration: 200 },
      });
    }
  }, [tooltipVisible, springHelpers]);

  const hideTooltip = useCallback(() => {
    setTooltipVisible(false);
  }, []);

  const handleTooltipLayout = useCallback((event: any) => {
    const { width, height } = event.nativeEvent.layout;
    setTooltipSize({ width, height });
  }, []);

  const infoIconLeft = useMemo(() => {
    if (infoProps?.position === "left") {
      return iconInfoLayout.left - 20;
    }

    if (infoProps?.position === "right") {
      return iconInfoLayout.left - tooltipSize.width + + 14 + 20;
    }

    return iconInfoLayout.left - tooltipSize.width / 2 + 8;
  }, [iconInfoLayout, tooltipSize, infoProps]);

  const borderRadiusByShape = useMemo(() => {
    switch(shape) {
      case "sharp-edged":
        return 0;
      case "circle":
        return 100;
      default:
        return configs?.borderRadius;
    }
  }, [shape, configs?.borderRadius]);

  const textInputBoxStyle = useMemo(() => [
    styles.textInputBox,
    {
      height: configsBySize?.height,
      paddingHorizontal: configsBySize?.paddingHorizontal,
      borderColor: getHexColor(colors, configs.borderColor),
      backgroundColor: getHexColor(colors, configs.backgroundColor),
      borderRadius: borderRadiusByShape,
      borderWidth: configs?.borderWidth,
    },
    status === "focus" && !disabled && !readOnly && {
      borderColor: getHexColor(colors, configs.onFocusBorderColor),
    },
    readOnly && {
      backgroundColor: getHexColor(colors, configs.disabledBackgroundColor),
    },
    disabled && {
      backgroundColor: getHexColor(colors, configs.disabledBackgroundColor),
      opacity: configs?.disabledOpacity,
    },
  ], [configs, status, disabled, configsBySize, colors, readOnly, borderRadiusByShape]);

  const textInputStyle: StyleProp<TextStyle> = useMemo(() => {
    const styleConfig = typography?.variants?.[configsBySize?.textType];

    return [
      styles.textInput,
      {
        fontSize: styleConfig?.fontSize,
        fontFamily: fontFamily || configs?.fontFamily,
        color: getHexColor(colors, configs?.textColor),
      },
    ];
  }, [configs, colors, configsBySize, typography, fontFamily]);

  const containerStyle = useMemo(() => [
    { minWidth },
    fluid && styles.fluid
  ], [minWidth, fluid]);

  const errorTextStyle = useMemo(() => [
    {
      color: getHexColor(colors, configs.onErrorColor),
      marginTop: 3
    }
  ], [configs, colors]);

  const tooltipBackgroundColor = useMemo(() => (
    getHexColor(colors, infoProps?.backgroundColor || configs?.infoBackgroundColor)
  ), [colors, configs, infoProps]);

  const tooltipStyles = useMemo(() => ({
    ...styles.tooltip,
    backgroundColor: tooltipBackgroundColor,
  }), [tooltipBackgroundColor]);

  const triangleStyles = useMemo(() => {
    let left = tooltipSize.width / 2 - 7;

    if (infoProps?.position === "left") {
      left = 20;
    }

    if (infoProps?.position === "right") {
      left = tooltipSize.width - 14 - 20;
    }

    return [
      styles.triangle,
      {
        borderBottomColor: tooltipBackgroundColor,
        left,
      },
    ];
  }, [tooltipBackgroundColor, tooltipSize, infoProps]);

  const leftIcon = left ? React.cloneElement(left, { size: configsBySize?.iconSize }) : left;
  const hasError = isString(error) && error !== "";

  return (
    <View testID={testID ? `${testID}-input-container` : undefined} style={containerStyle}>
      {Boolean(label || info) && (
        <View style={styles.titleBox}>
          {!!label && (
            <RText
              type={configs?.labelType}
              color={configs?.labelColor}
              fontWeight="medium"
            >
              {label}
            </RText>
          )}
          {required && (
            <RText type={configs?.labelType} color="red"> *</RText>
          )}
          {!!info && (
            <>
              <Space horizontal />
              <Pressable
                onLayout={handleInfoIconLayout}
                onPress={toggleTooltipVisible}
                testID={`info-icon ${testID}-info-icon`}
              >
                <Icon name="circle-info" size={16} />
              </Pressable>
            </>
          )}
          {tooltipVisible && (
            <Absolute left={infoIconLeft} bottom={29}>
              <AnimatedView
                onLayout={handleTooltipLayout}
                style={{ ...tooltipStyles, opacity } as any}
              >
                <RText
                  type={infoProps?.textType || configs.infoTextType}
                  color={infoProps?.textColor || configs?.infoTextColor}
                >
                  {info}
                </RText>
                <View style={triangleStyles} />
              </AnimatedView>
            </Absolute>
          )}
        </View>
      )}
      <View style={textInputBoxStyle}>
        {Boolean(leftIcon) && (
          <>
            <View style={styles.leftElement}>{leftIcon}</View>
            <Space size={configsBySize?.horizontalSpacing} horizontal />
          </>
        )}
        <TextInput
          {...reactNativeProps}
          ref={inputRef}
          testID={testID}
          nativeID={testID}
          editable={!disabled && !readOnly}
          placeholderTextColor={colors?.gray200}
          onBlur={handleBlur}
          onFocus={handleFocus}
          style={textInputStyle}
        />
        {Boolean(right) && (
          <>
            <Space size={configsBySize?.horizontalSpacing} horizontal />
            <View style={styles.rightElement}>{right}</View>
          </>
        )}
        {showMask &&
          <Pressable onPress={onPressInput} testID={testID ? `${testID}-mask` : undefined} style={styles.pressableMask} />
        }
      </View>
      {hasError && (
        <RText
          testID={testID ? `${testID}-error-message`: undefined}
          type={configs?.errorTextFontSize}
          style={errorTextStyle}
        >
          {error}
        </RText>
      )}
      {tooltipVisible && (
        <Modal
          transparent
          visible={tooltipVisible}
          animationType="fade"
        >
          <Pressable
            onPress={hideTooltip}
            style={styles.infoTooltipMask}
          />
        </Modal>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  titleBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    marginBottom: 6
  },
  textInputBox: {
    flexDirection: "row",
    alignItems: "center"
  },
  textInput: {
    height: "100%",
    flex: 1,
    minWidth: 16,
    ...isWeb ? {
      outlineStyle: "none",
    } : {},
    ...isAndroid ? {
      paddingVertical: 0,
    } : {}
  },
  leftElement: {
    flexDirection: "row",
    alignItems: "center"
  },
  rightElement: {
    flexDirection: "row",
    alignItems: "center"
  },
  fluid: {
    width: "100%"
  },
  pressableMask: {
    ...StyleSheet.absoluteFillObject,
  },
  tooltip: {
    maxWidth: 300,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 4,
  },
  infoTooltipMask: {
    flex: 1,
  },
  triangle: {
    position: "absolute",
    bottom: -9,
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderTopWidth: 9,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    alignSelf: "center",
  },
});

export default Input;
