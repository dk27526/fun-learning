import React, {
  useCallback, useState, useMemo, ReactElement, useRef, useImperativeHandle, forwardRef,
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
} from "react-native";
import { Button, Icon, Space } from "../../atoms";
import { useConfigColors, useConfigSearchBar, useConfigTypography } from "../../provider";
import { COLOR_NAMES, getHexColor, SearchBarVariantName } from "../../../configs";
import { isWeb, parsePaddingValue } from "../../../utils";

export interface SearchBarProps extends Omit<TextInputProps, "style"> {
  size?: SearchBarVariantName;
  shape?: "rounded" | "circle";
  right?: ReactElement;
  fluid?: boolean;
  minWidth?: number;
  fontFamily?: string;
  onPressCancel?: () => void;
  cancelText?: string;
  paddingHorizontal?: string;
  paddingVertical?: string;
}

export interface SearchBarRef {
  focus: () => void;
  blur: () => void;
}

const SearchBar = forwardRef<SearchBarRef, SearchBarProps>((props, ref) => {
  const {
    testID,
    size = "medium",
    shape = "rounded",
    right,
    fluid = true,
    onBlur,
    onFocus,
    minWidth,
    fontFamily,
    onPressCancel,
    cancelText,
    paddingHorizontal,
    paddingVertical,
    ...reactNativeProps
  } = props;
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  delete reactNativeProps.style;
  const inputRef = useRef<TextInput>(null);
  const colors = useConfigColors();
  const configs = useConfigSearchBar();
  const typography = useConfigTypography();
  const [status, setStatus] = useState<"focus" | null>(null);
  const configsBySize = configs?.variants?.[size];

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus?.(),
    blur: () => inputRef.current?.blur?.(),
  }));

  const handleBlur = useCallback((event: NativeSyntheticEvent<TextInputFocusEventData>) => {
    setStatus(null);
    onBlur?.(event);
  }, [onBlur]);

  const handleFocus = useCallback((event: NativeSyntheticEvent<TextInputFocusEventData>) => {
    setStatus("focus");
    onFocus?.(event);
  }, []);

  const onPressClear = useCallback(() => {
    reactNativeProps?.onChangeText?.("");
  }, [reactNativeProps]);

  const borderRadiusByShape = useMemo(() => {
    switch (shape) {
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
    !!reactNativeProps.value && {
      borderColor: getHexColor(colors, configs.onValuedBorderColor),
    },
    status === "focus" && {
      borderColor: getHexColor(colors, configs.onFocusBorderColor),
    },
  ], [configs, status, configsBySize, colors, borderRadiusByShape, reactNativeProps.value]);

  const textInputStyle: StyleProp<TextStyle> = useMemo(() => {
    const styleConfig = typography?.variants?.[configsBySize?.textType];

    return [
      styles.textInput,
      {
        fontSize: styleConfig?.fontSize,
        fontFamily: fontFamily || configs?.fontFamily,
        color: getHexColor(colors, configs?.textColor),
        padding: 0,
        paddingVertical: 0,
      },
    ];
  }, [configs, colors, configsBySize, typography, fontFamily]);

  const containerStyle = useMemo(() => [
    styles.container,
    {
      minWidth,
      paddingHorizontal: paddingHorizontal ? parsePaddingValue(paddingHorizontal) : 12,
      paddingVertical: paddingVertical ? parsePaddingValue(paddingVertical) : 6,
    },
    fluid && styles.fluid
  ], [minWidth, fluid, paddingHorizontal, paddingVertical]);

  return (
    <View testID={testID ? `${testID}-search-bar-container` : undefined} style={containerStyle}>
      <View style={textInputBoxStyle}>
        <Icon name="search" size={configsBySize.searchIconSize} color={COLOR_NAMES.gray} />
        <Space size={configsBySize?.horizontalSpacing} horizontal />
        <TextInput
          {...reactNativeProps}
          ref={inputRef}
          testID={testID}
          nativeID={testID}
          onBlur={handleBlur}
          onFocus={handleFocus}
          style={textInputStyle}
          placeholderTextColor={getHexColor(colors, configs?.placeholderColor)}
        />
        {!!reactNativeProps.value && (
          <>
            <Space size={configsBySize?.horizontalSpacing} horizontal />
            <Pressable hitSlop={4} onPress={onPressClear}>
              <Icon name="close-circle-bulk" size={configsBySize.iconSize} />
            </Pressable>
          </>
        )}
        {Boolean(right) && (
          <>
            <Space size={configsBySize?.horizontalSpacing} horizontal />
            <View style={styles.rightElement}>{right}</View>
          </>
        )}
      </View>
      {!!cancelText && (
        <>
          <Space size="4x" horizontal />
          <Button
            title={cancelText}
            type="link"
            size="small"
            titleProps={{ color: COLOR_NAMES.primaryA }}
            onPress={onPressCancel}
          />
        </>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  textInputBox: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  textInput: {
    height: "100%",
    flex: 1,
    minWidth: 16,
    ...isWeb ? {
      outlineStyle: "none",
    } : {},
  },
  leftElement: {
    flexDirection: "row",
    alignItems: "center",
  },
  rightElement: {
    flexDirection: "row",
    alignItems: "center",
  },
  fluid: {
    width: "100%",
  },
});

export default SearchBar;
