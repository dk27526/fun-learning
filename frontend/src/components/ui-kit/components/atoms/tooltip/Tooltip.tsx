import { useConfigColors, useConfigTooltip } from "../../provider";
import { COLOR_NAMES, ColorNameType, getHexColor } from "../../../configs";
import React, { ReactElement, forwardRef, useCallback, useImperativeHandle, useMemo, useState } from "react";
import { StyleSheet, View, ViewProps, ViewStyle, StyleProp } from "react-native";
import RText, { RTextProps } from "../RText";
import Space from "../Space";

export type TooltipTrianglePositionType = "top" | "left" | "right" | "bottom";

export interface TooltipProps extends Omit<ViewProps, "style"> {
  title?: string;
  message?: string;
  backgroundColor?: ColorNameType;
  titleColor?: ColorNameType;
  messageColor?: ColorNameType;
  trianglePosition?: TooltipTrianglePositionType;
  triangleMarginLeft?: number;
  triangleMarginTop?: number;
  titleProps?: RTextProps;
  messageProps?: RTextProps;
  fullWidth?: boolean;
  initVisible?: boolean;
  hasShadow?: boolean;
  content?: ReactElement;
  [key: string]: any;
}

interface TriangleProps {
  color?: string;
  marginLeft?: number;
  marginTop?: number;
  position?: "top" | "left" | "right" | "bottom";
}

const Triangle = ({ color, marginLeft, marginTop, position }: TriangleProps) => {
  const combineStyle: StyleProp<ViewStyle> = [
    styles.triangle,
    {
      height: 0,
      borderBottomColor: color,
      marginLeft,
      marginTop,
      alignSelf: (marginLeft || marginTop) ? undefined : "center",
    },
    position === "bottom" && {
      transform: [{ rotate: "180deg" }]
    },
    position === "right" && {
      transform: [{ rotate: "90deg" }, { translateY: 3 }],
    },
    position === "left" && {
      transform: [{ rotate: "-90deg" }, { translateY: 3 }]
    },
  ];

  return <View style={combineStyle} />;
};

const Tooltip = forwardRef((props: TooltipProps, ref: any) => {
  const {
    title,
    message,
    titleProps,
    messageProps,
    titleColor,
    messageColor,
    backgroundColor = COLOR_NAMES.white,
    triangleMarginLeft,
    triangleMarginTop,
    trianglePosition = "top",
    fullWidth = true,
    initVisible = true,
    hasShadow,
    content,
    ...restNativeProps
  } = props;
  delete restNativeProps.style;
  const colors = useConfigColors();
  const configs = useConfigTooltip();
  const [visible, setVisible] = useState(initVisible);
  const bgColor = getHexColor(colors, backgroundColor);

  const onOpen = useCallback(() => {
    setVisible(true);
  }, []);

  const onClose = useCallback(() => {
    setVisible(false);
  }, []);

  useImperativeHandle(ref, () => ({
    open: onOpen,
    close: onClose,
  }));

  const containerStyle: StyleProp<ViewStyle> = useMemo(() => [
    {
      backgroundColor: bgColor,
      borderRadius: configs?.borderRadius,
      paddingHorizontal: 12,
      paddingVertical: 8,
    },
    ["left", "right"].includes(trianglePosition) && fullWidth ? {
      flex: 1,
    } : {},
    hasShadow ? configs.shadowStyle : {},
  ], [bgColor, configs, fullWidth, hasShadow, trianglePosition]);

  const wrapStyle: ViewStyle[] = useMemo(() => [
    ["left", "right"].includes(trianglePosition) ? {
      flexDirection: "row",
    } : {
      flexDirection: "column",
    },
  ], [trianglePosition]);

  const renderContent = useMemo(() => {
    if (content) {
      return (
        <View style={containerStyle}>
          {content}
        </View>
      );
    }
    if (title) {
      return (
        <View style={containerStyle}>
          <Space size="1x" />
          <RText
            type={configs.titleLabelType}
            fontWeight="semibold"
            color={titleColor || COLOR_NAMES.contentPrimary}
            {...titleProps}
          >
            {title}
          </RText>
          <Space size="1x" />
          <RText
            type={configs.messageLabelType}
            color={messageColor || COLOR_NAMES.contentSecondary}
            {...messageProps}
          >
            {message}
          </RText>
          <Space size="1x" />
        </View>
      );
    }
    return (
      <View style={containerStyle}>
        <RText
          type={configs.messageLabelType}
          color={messageColor || COLOR_NAMES.contentPrimary}
          {...messageProps}
        >
          {message}
        </RText>
      </View>
    );
  }, [
    title, containerStyle, configs, messageColor,
    messageProps, message, titleColor, titleProps,
    content,
  ]);

  if (!visible) return null;

  return (
    <View style={wrapStyle} {...restNativeProps}>
      {trianglePosition === "top" && <Triangle color={bgColor} marginLeft={triangleMarginLeft} position={trianglePosition} />}
      {trianglePosition === "left" && <Triangle color={bgColor} marginTop={triangleMarginTop} position={trianglePosition} />}
      {renderContent}
      {trianglePosition === "bottom" && <Triangle color={bgColor} marginLeft={triangleMarginLeft} position={trianglePosition} />}
      {trianglePosition === "right" && <Triangle color={bgColor} marginTop={triangleMarginTop} position={trianglePosition} />}
    </View>
  );
});

const styles = StyleSheet.create({
  triangle: {
    width: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderBottomWidth: 9,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
});

export default Tooltip;
