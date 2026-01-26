import React, { ReactElement, useMemo } from "react";
import { StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle } from "react-native";
import DashedLine from "ui-kit/components/atoms/DashedLine";
import { useConfigColors } from "ui-kit/components/provider";
import { COLOR_NAMES } from "ui-kit/configs";

enum minHeight {
  sm = 64,
  lg = 96,
}

enum pContent {
  sm = 8,
  lg = 8,
}

enum buttonW {
  sm = 84,
  lg = 96,
}
export interface VoucherContainerProps {
  children?: ReactElement;
  backgroundColor?: string;
  size?: "lg" | "sm";
  btnTitle: string;
  onPress?(): void;
  style?: ViewStyle;
  disabled?: boolean;
  btnStyle?: ViewStyle;
  btnTitleStyle?: TextStyle;
}

const VoucherContainer = (props: VoucherContainerProps) => {
  const {
    children,
    backgroundColor = "white",
    size = "sm",
    btnTitle,
    onPress,
    style = {},
    disabled,
    btnStyle = {},
    btnTitleStyle = {},
    ...restProps
  } = props;

  const colors = useConfigColors();

  const sizeStyle = React.useMemo(() => {
    return {
      content: {
        backgroundColor,
        padding: pContent[size],
        minHeight: minHeight[size],
      },
      button: {
        width: buttonW[size],
        padding: pContent[size],
        backgroundColor,
        ...btnStyle,
      },
      hr: {
        marginVertical: pContent[size],
        backgroundColor,
      },
    };
  }, [backgroundColor, btnStyle, size]);

  const disableVoucher = React.useMemo(() => {
    if (!disabled) return null;
    return (
      <View
        style={[styles.disabledView, {
          backgroundColor: colors?.white,
        }]}
      />
    );
  }, [disabled, colors]);

  const contentStyle = useMemo(() => ([
    styles.content,
    sizeStyle.content,
    {
      shadowColor: colors?.shadowColorPrimary,
    }
  ]), [colors, sizeStyle]);

  const combineBtnStyle = useMemo(() => ([
    styles.button,
    sizeStyle.button,
    {
      shadowColor: colors?.shadowColorPrimary,
    }
  ]), [colors, sizeStyle]);

  return (
    <View
      style={[styles.container, style]}
      pointerEvents={disabled ? "none" : "auto"}
      {...restProps}
    >
      <View style={contentStyle}>
        {disableVoucher}
        {children}
      </View>
      <DashedLine
        isHorizontal={false}
        color={COLOR_NAMES.gray300}
        gap={1.25}
        length={5}
        thickness={0.75}
        style={sizeStyle.hr}
      />
      <TouchableOpacity style={combineBtnStyle} onPress={onPress}>
        {disableVoucher}
        <Text style={btnTitleStyle}>{btnTitle}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderRadius: 4,
  },
  content: {
    flexGrow: 1,
    borderTopLeftRadius: 4,
    borderBottomLeftRadius: 4,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    elevation: 4,
  },
  button: {
    justifyContent: "center",
    alignItems: "center",
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
    shadowRadius: 8,
    shadowOffset: { width: 5, height: 4 },
    shadowOpacity: 0.05,
    elevation: 4,
  },
  disabledView: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 2,
    opacity: 0.5,
    borderRadius: 8,
  },
});

export default VoucherContainer;
