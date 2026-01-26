import React, { useCallback, useState, useMemo, ReactElement, useEffect } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  TextInputProps,
  NativeSyntheticEvent,
  TextInputFocusEventData,
  StyleProp,
  TextStyle,
} from "react-native";
import lodash from "lodash";

import { TooltipAbsolute, RText, Icon, Space } from "../atoms";
import { useConfigColors, useConfigTextArea, useConfigTypography } from "../provider";
import { ColorNameType, getHexColor, TypoVariantName } from "../../configs";

export interface TextAreaProps extends Omit<TextInputProps, "style"> {
  error?: boolean | string;
  label?: string | ReactElement;
  info?: string;
  disabled?: boolean;
  readOnly?: boolean;
  fluid?: boolean;
  height?: number;
  maxLength?: number;
  fontFamily?: string;
  size: "extra-small" | "small" | "medium",
  infoProps?: {
    backgroundColor?: ColorNameType;
    textType?: TypoVariantName;
    textColor?: ColorNameType;
  };
  [key: string]: any;
}

const TextArea = ({
  label,
  info,
  disabled,
  readOnly,
  error,
  fluid,
  onBlur,
  height,
  maxLength,
  infoProps,
  fontFamily,
  size = "medium",
  ...reactNativeProps
}: TextAreaProps) => {
  delete reactNativeProps.style;
  const [status, setStatus] = useState<"focus" | null>(null);
  const [text, setText] = useState<string>();
  const colors = useConfigColors();
  const configs = useConfigTextArea();
  const typography = useConfigTypography();

  const configsBySize = configs?.variants?.[size];

  useEffect(() => {
    setText(reactNativeProps.value);
  }, [reactNativeProps.value]);

  const handleBlur = useCallback((event: NativeSyntheticEvent<TextInputFocusEventData>) => {
    setStatus(null);
    onBlur?.(event);
  }, [onBlur]);

  const handleFocus = useCallback(() => {
    setStatus("focus");
  }, []);

  const onChangeText = useCallback((val: string) => {
    if (reactNativeProps.onChangeText) reactNativeProps.onChangeText(val);
    setText(val);
  }, [reactNativeProps]);

  const textInputBoxStyle = useMemo(() => [
    {
      borderColor: getHexColor(colors, configs?.borderColor),
      backgroundColor: getHexColor(colors, configs?.backgroundColor),
      borderRadius: configs?.borderRadius,
      borderWidth: configs?.borderWidth,
      padding: configsBySize?.padding,
    },
    status === "focus" && !disabled && !readOnly && {
      borderColor: getHexColor(colors, configs.onFocusBorderColor),
    },
    readOnly && {
      borderColor: getHexColor(colors, configs.disabledBackgroundColor),
    },
    disabled && {
      backgroundColor: getHexColor(colors, configs.disabledBackgroundColor),
      borderColor: getHexColor(colors, configs?.borderColor),
      opacity: configs?.disabledOpacity,
    },
  ], [configs, status, disabled, readOnly, colors, configsBySize]);

  const textInputStyle: StyleProp<TextStyle> = useMemo(() => {
    const styleConfig = typography?.variants?.[configsBySize?.textType];

    return [
      {
        fontSize: styleConfig?.fontSize,
        fontFamily: fontFamily || configs?.fontFamily,
        color: getHexColor(colors, configs?.textColor),
        outlineStyle: "none",
      },
      height ? {
        height,
      } : {
        minHeight: 64,
      },
    ];
  }, [configs, colors, typography, height, fontFamily, configsBySize]);

  const errorTextStyle = useMemo(() => [
    {
      color: getHexColor(colors, configs.onErrorColor),
      marginTop: 3
    }
  ], [configs, colors]);

  const header = useMemo(() => {
    return (
      <View style={styles.titleBox}>
        <View style={styles.label}>
          {!!label && (
            <RText
              type={configsBySize?.labelType}
              color={configs?.labelColor}
              style={styles.titleText}
            >
              {label}
            </RText>
          )}
          {!!info && (
            <View>
              <TooltipAbsolute
                message={info}
                backgroundColor={infoProps?.backgroundColor || configs?.infoBackgroundColor}
                messageColor={infoProps?.textColor || configs?.infoTextColor}
                initVisible={false}
                trianglePosition={"bottom"}
                titleProps={{
                  type: infoProps?.textType || configs.infoTextType
                }}
              >
                <View>
                  <Icon name="circle-info" size={16} />
                </View>
              </TooltipAbsolute>
            </View>
          )}
        </View>
      </View>
    );
  }, [info, label, configs, infoProps, configsBySize]);

  const isError = lodash.isString(error);
  const hasBottom = isError || Boolean(maxLength);

  return (
    <View style={[fluid && styles.fluid]}>
      {header}
      <View style={textInputBoxStyle}>
        <TextInput
          placeholderTextColor={colors?.text200}
          {...reactNativeProps}
          onChangeText={onChangeText}
          editable={!disabled && !readOnly}
          onBlur={handleBlur}
          onFocus={handleFocus}
          style={textInputStyle}
          maxLength={maxLength}
          textAlignVertical="top"
          multiline
        />
      </View>
      {!!hasBottom && (
        <>
          <Space size="2x" />
          <View style={[styles.bottom, isError ? { justifyContent: "space-between" } : { justifyContent: "flex-end" }]}>
            {isError && (
              <RText
                type={configsBySize?.errorTextFontSize}
                style={errorTextStyle}
              >
                {error}
              </RText>
            )}
            {Boolean(maxLength) && (
              <RText
                type={configsBySize?.maxLengthLabelType}
                color={configs?.maxLengthLabelColor}
              >
                {text?.length || 0}/{maxLength}
              </RText>
            )}
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  titleBox: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  titleText: {
    marginRight: 8
  },
  fluid: {
    width: "100%"
  },
  bottom: {
    flexDirection: "row",
    alignItems: "center",
  },
});

export default TextArea;
