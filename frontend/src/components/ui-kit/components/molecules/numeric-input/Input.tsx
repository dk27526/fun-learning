import React, {
  useState, useCallback, useMemo, useRef, forwardRef, useImperativeHandle,
} from "react";
import { TextInput } from "react-native";
import { getHexColor } from "ui-kit/configs";
import { useConfigNumericInput, useConfigColors } from "../../provider";
import { isWeb } from "ui-kit/utils";
import { NumericInputType } from "./types";
import {
  formatText,
  correctCursorPositionOnWeb,
  MAX_PRECISION,
  formatInteger,
} from "./utils";
import { useNumericInputContext } from "./NumericInputProvider";

const NumericInput = forwardRef(({
  value: valueProp,
  id,
  name,
  placeholder,
  inputColor,
  inputSize,
  placeholderColor,
  onChange,
  onFocus,
  onBlur,
  testID,
  maxPrecision = MAX_PRECISION,
  quickActions,
}: NumericInputType, ref) => {
  const configs = useConfigNumericInput();
  const colors = useConfigColors();
  const [value, setValue] = useState(valueProp ? `${formatInteger(valueProp)}` : "");
  const inputRef = useRef<any>();
  const { setQuickActions } = useNumericInputContext();

  useImperativeHandle(ref, () => ({
    updateValue: (value: number) => {
      const newValue = value ? `${formatText(`${formatInteger(value)}`, maxPrecision)}` : "";
      setValue(newValue);
    },
    open: () => {
      inputRef.current.focus();
    },
    close: () => {
      inputRef.current.blur();
    },
  }));

  const onFocusInput = useCallback(() => {
    onFocus?.();
    setQuickActions?.(quickActions);
  }, [onFocus, quickActions, setQuickActions]);

  const onBlurInput = useCallback(() => {
    onBlur?.();
    setQuickActions?.();
  }, [onBlur, setQuickActions]);

  const handleChangeText = useCallback((text: string) => {
    const lastCharacter = text.slice(-1);
    if (lastCharacter === ",") text = `${text.slice(0, -1)}.`;

    if ((text.match(/\./g) || []).length > 1) return;

    const regex = new RegExp(/^\d*\,?\.?\d*$/);
    const parts = text.split(".");
    const integerPart = parts[0].replace(/,/gi, "");
    const fractionalPart = parts[1]?.replace(/\./gi, "").replace(/,/gi, "");
    const hasDot = fractionalPart !== undefined;

    if (!regex.test(integerPart) || (fractionalPart && !regex.test(fractionalPart))) return;

    if (hasDot && parts[1].length > maxPrecision) return;

    const formattedValue = text === "" ? "" : `${formatInteger(+integerPart)}${hasDot ? "." + fractionalPart : ""}`;

    setValue(formattedValue);
    if (onChange) {
      if (formattedValue?.[formattedValue.length - 1] === ".") onChange(+`${formattedValue.replace(/,/gi, "")}0`);
      else onChange(+formattedValue.replace(/,/gi, ""));
    }
  }, [onChange, maxPrecision]);

  const handleChange = useCallback((event: any) => {
    if (!isWeb) return;

    correctCursorPositionOnWeb(event, value, maxPrecision);
  }, [maxPrecision, value]);

  const inputTextColor = useMemo(() => (
    getHexColor(colors, inputColor || configs?.inputTextColor)
  ), [colors, inputColor, configs]);

  const inputStyles = useMemo(() => ([
    {
      fontSize: inputSize || configs?.inputSize,
      color: inputTextColor,
      paddingVertical: 0,
      ...(isWeb && { outlineStyle: "none" }),
    },
  ]), [inputSize, inputTextColor, configs]);

  const placeholderTextColor = useMemo(() => (
    getHexColor(colors, placeholderColor || configs?.placeholderTextColor)
  ), [colors, placeholderColor, configs]);

  return (
    <TextInput
      ref={inputRef}
      testID={testID}
      id={id || name}
      value={value}
      style={[inputStyles, { color: inputTextColor }]}
      onFocus={onFocusInput}
      onBlur={onBlurInput}
      onChangeText={handleChangeText}
      onChange={handleChange}
      keyboardType="decimal-pad"
      placeholder={placeholder || "0.00"}
      placeholderTextColor={placeholderTextColor}
    />
  );
});

export default NumericInput;
