import React, { useCallback, useMemo } from "react";
import { View, StyleSheet, ViewStyle, Pressable } from "react-native";
import { Portal } from "@gorhom/portal";
import { RText, Space, Icon } from "ui-kit/components/atoms";
import AnimatedContainer from "./AnimatedContainer";
import { ToastProps, ToastOptions, ToastData } from "./types";
import { useConfigColors, useConfigToast } from "ui-kit/components/provider";
import { getHexColor } from "ui-kit/configs";

type Props = ToastProps & {
  isVisible: boolean;
  options: Required<ToastOptions>;
  data: ToastData;
  hide: () => void;
}

const ToastUI = ({ isVisible, options, data, hide }: Props) => {
  const {
    title,
    message,
    icon,
    action,
    backgroundColor,
    titleColor,
    messageColor,
    hideCloseButton,
    testID,
    isInModal,
  } = data;
  const {
    position = "bottom",
    topOffset,
    bottomOffset,
  } = options;
  const colors = useConfigColors();
  const configs = useConfigToast();
  const configByPosition = configs?.positions?.[position];
  const isCenter = position === "center";

  const toastStyle: ViewStyle = useMemo(() => ({
    flexDirection: configByPosition.direction,
    paddingVertical: configByPosition.paddingVertical,
    paddingHorizontal: configByPosition.paddingHorizontal,
    borderRadius: configs?.borderRadius,
    backgroundColor: getHexColor(colors, backgroundColor || configs?.backgroundColor),
    maxWidth: configByPosition.maxWidth,
    minWidth: configByPosition.minWidth,

  }), [configByPosition, configs, colors, backgroundColor]);

  const onPressClose = useCallback(() => {
    hide();
  }, [hide]);

  const renderTitle = useMemo(() => {
    if (!title) return null;

    if (typeof title === "string") {
      return (
        <RText
          type={configByPosition?.titleType}
          color={titleColor || configs?.titleColor}
          fontWeight="semibold"
          align={position === "center" ? "center" : "left"}
        >
          {title}
        </RText>
      );
    }

    return title;
  }, [configByPosition?.titleType, configs?.titleColor, position, title, titleColor]);

  const renderMessage = useMemo(() => {
    if (!message) return null;

    if (typeof message === "string") {
      return (
        <RText
          type={configByPosition?.messageType}
          color={messageColor || configs?.messageColor}
          align={position === "center" ? "center" : "left"}
        >
          {message}
        </RText>
      );
    }

    return message;
  }, [configByPosition?.messageType, configs?.messageColor, message, messageColor, position]);

  const iconElement = icon ? React.cloneElement(icon, { size: configByPosition?.iconSize }) : icon;
  return (
    <Portal key={isInModal ? "PortalInModal" : "Portal"} hostName={isInModal ? "ToastPortalHost" : undefined}>
      <AnimatedContainer
        isVisible={isVisible}
        position={position}
        topOffset={topOffset}
        bottomOffset={bottomOffset}
      >
        <View testID={testID} style={[styles.toast, toastStyle]}>
          {icon && <>
            {iconElement}
            <Space size="4x" horizontal={isCenter ? false : true} />
          </>}
          <View style={styles.content}>
            {renderTitle}
            {isCenter && !!title && !!message && <Space size="2x" />}
            {renderMessage}
          </View>
          {(action && !isCenter) && (
            <>
              <Space size="4x" horizontal={isCenter ? false : true} />
              {action}
            </>
          )}
          {(!hideCloseButton && !isCenter) && (
            <>
              <Space size="4x" horizontal={isCenter ? false : true} />
              <Pressable onPress={onPressClose} style={styles.btnClose}>
                <Icon name="close" color="white" />
              </Pressable>
            </>
          )}
        </View>
      </AnimatedContainer>
    </Portal>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  toast: {
    marginHorizontal: 12,
    alignItems: "center",
  },
  btnClose: {
    opacity: 0.7,
  },
});

export default ToastUI;
