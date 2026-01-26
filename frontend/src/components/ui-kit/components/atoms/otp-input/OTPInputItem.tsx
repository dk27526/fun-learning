import { useConfigColors, useConfigOTPInput } from "../../provider";
import { getHexColor } from "../../../configs";
import React, { useCallback, useMemo, useState } from "react";
import { StyleSheet, TextInput, TextInputProps } from "react-native";
import { isAndroid, isWeb, parsePaddingValue } from "../../../utils";

interface Props extends TextInputProps {
  onRef: (el: any) => void;
  fluid?: boolean;
  itemSpacing: string;
  error?: string;
}

const OTPInputItem = (props: Props) => {
  const {
    value,
    onRef,
    onChangeText,
    fluid,
    itemSpacing,
    error,
    style,
    onFocus: nativeOnFocus,
    ...restNativeProps
  } = props;
  const configs = useConfigOTPInput();
  const colors = useConfigColors();
  const [isFocus, setIsFocus] = useState(false);

  const onFocus = useCallback((e: any) => {
    setIsFocus(true);
    if (isAndroid) nativeOnFocus?.(e);
  }, [nativeOnFocus]);

  const onBlur = useCallback(() => setIsFocus(false), []);

  const borderColor = useMemo(() => {
    if (error) return getHexColor(colors, configs.onErrorBorderColor);
    if (isFocus) return getHexColor(colors, configs.onFocusBorderColor);
    return getHexColor(colors, configs.borderColor);
  }, [colors, configs, error, isFocus]);

  const itemContainerStyle = useMemo(() => [
    styles.inputContainer,
    {
      marginLeft: fluid ? undefined : parsePaddingValue(itemSpacing),
      borderColor,
      borderWidth: configs.borderWidth,
      borderRadius: configs.borderRadius,
      width: configs.itemWidth,
      height: configs.itemHeight,
    },
    style,
  ], [borderColor, itemSpacing, configs, style, fluid]);

  return (
    <TextInput
      ref={onRef}
      value={value}
      onChangeText={onChangeText}
      keyboardType={"number-pad"}
      onFocus={onFocus}
      onBlur={onBlur}
      pointerEvents={"none"}
      style={itemContainerStyle}
      {...restNativeProps}
    />
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    ...isWeb ? {
      outlineStyle: "none",
    } : {},
  },
});

export default OTPInputItem;
