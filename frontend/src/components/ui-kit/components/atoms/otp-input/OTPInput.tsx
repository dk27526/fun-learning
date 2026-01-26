import React, { useCallback, useState, useMemo, useRef, useEffect, useImperativeHandle, forwardRef } from "react";
import {
  View,
  StyleSheet,
  TextInputProps,
  Pressable,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from "react-native";
import { get } from "lodash";
import { parsePaddingValue } from "../../../utils";
import OTPInputItem from "./OTPInputItem";

export interface OTPInputProps {
  onFullFill?: (otp: string) => void;
  otpLength?: number;
  error?: string;
  fluid?: boolean;
  itemSpacing?: string;
  autoFocus?: boolean;
  inputProps?: TextInputProps;
  shouldClearAll?: boolean;
  testID?: string;
}

export interface OTPInputRef {
  clear: () => void,
}

const OTPInput = forwardRef<OTPInputRef, OTPInputProps>((props, ref) => {
  const {
    onFullFill,
    otpLength = 6,
    error,
    fluid,
    itemSpacing = "2x",
    autoFocus,
    inputProps,
    testID,
    shouldClearAll,
  } = props;
  const textInputRef = useRef<any>([]);
  const [otp, setOtp] = useState("");

  const onChangeText = useCallback((text: string, index: number) => {
    const otpArr = String(otp).split("");
    otpArr[index] = text;
    const newOTP = otpArr.join("").slice(0, otpLength);
    setOtp(newOTP);

    if (text) {
      const lastInput = Math.min(newOTP.length, otpLength - 1);
      textInputRef.current?.[lastInput]?.focus();
    }

    if (newOTP.length === otpLength) {
      onFullFill?.(newOTP);
    }
  }, [onFullFill, otp, otpLength]);

  const onPressContainer = useCallback(() => {
    const lastInput = Math.min(otp.length, otpLength - 1);
    textInputRef.current?.[lastInput]?.focus();
  }, [otp, otpLength]);

  const clearAll = useCallback(() => {
    setOtp("");
    textInputRef.current?.[0]?.focus();
  }, []);

  const focusInput = useCallback((index?: number) => {
    if (index !== undefined) {
      textInputRef.current?.[index]?.focus();
    } else {
      onPressContainer();
    }
  }, [onPressContainer]);

  const onKeyPress = useCallback((event: NativeSyntheticEvent<TextInputKeyPressEventData>) => {
    if (event.nativeEvent.key === "Backspace") {
      if (shouldClearAll) return clearAll();

      const otpArr = String(otp).split("");
      otpArr.pop();
      setOtp(otpArr.join(""));
      textInputRef.current?.[Math.max(0, otp.length - 1)]?.focus();
    }
  }, [otp, shouldClearAll, clearAll]);

  useEffect(() => {
    if (autoFocus) onPressContainer();
  }, [autoFocus]);

  useImperativeHandle(ref, () => ({
    clear: clearAll,
    focus: focusInput,
  }));

  const itemsContainerStyle = useMemo(() => [
    styles.rowInput,
    fluid ? styles.fluid : {
      marginLeft: itemSpacing ? -Number(parsePaddingValue(itemSpacing)) : undefined,
    }
  ], [itemSpacing, fluid]);

  return (
    <Pressable
      onPress={onPressContainer}
      style={styles.container}
      testID={testID}
    >
      <View style={itemsContainerStyle}>
        {Array.from(Array(otpLength)).map((i, index) => (
          <OTPInputItem
            key={`otp_${index}`}
            onRef={el => textInputRef.current[index] = el}
            value={get(otp, index)}
            onChangeText={(text) => onChangeText(text, index)}
            testID={`otp_${index}`}
            onKeyPress={onKeyPress}
            fluid={fluid}
            itemSpacing={itemSpacing}
            error={error}
            onFocus={onPressContainer}
            {...inputProps}
          />
        ))}
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  rowInput: {
    justifyContent: "center",
    flexDirection: "row",
  },
  fluid: {
    width: "100%",
    justifyContent: "space-between",
  }
});

export default OTPInput;
