import React, {
  forwardRef,
  useImperativeHandle,
  useState,
  useRef,
  useCallback, useMemo,
} from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { animated, useSpring } from "../../../libs/react-spring";

import { useClickAway } from "ui-kit/hooks";
import { isNativeApp, parseRadiusValue } from "ui-kit/utils";
import { getHexColor, ColorNameType } from "ui-kit/configs";
import { useConfigColors, useConfigDropdown, useConfigPopover } from "../../provider";

interface PopoverProps extends Omit<ViewProps, "style"> {
  animation?: boolean;
  onClose?: () => void;
  onOpen?: () => void;
  maxHeight?: number;
  borderRadius?: string;
  borderWidth?: number,
  borderColor?: ColorNameType;
  backgroundColor?: ColorNameType;
  overflow?: "visible" | "hidden";
  [key: string]: any;
}

const AnimatedView = animated(View);

const Popover = forwardRef(({
  children,
  onClose: propOnClose,
  onOpen: propOnOpen,
  animation = true,
  maxHeight,
  borderRadius: customBorderRadius,
  borderColor,
  borderWidth = 1,
  backgroundColor = "white",
  overflow = "visible",
  ...reactNativeProps
}: PopoverProps, ref) => {
  delete reactNativeProps.style;
  const [visible, setVisible] = useState(false);
  const configs = useConfigDropdown();
  const popOverConfigs = useConfigPopover();
  const colors = useConfigColors();
  const popoverRef = useRef<any>();

  const [{ opacity }, springHelpers] = useSpring(() => ({
    opacity: 0,
  }));

  const popoverStyle = {
    ...styles.popover,
    opacity,
    maxHeight,
    borderWidth,
    borderRadius: customBorderRadius !== undefined
      ? parseRadiusValue(customBorderRadius)
      : popOverConfigs?.borderRadius,
    borderColor: getHexColor(colors, borderColor || configs?.borderColor),
    overflow,
    backgroundColor: getHexColor(colors, backgroundColor),
  }

  const onOpen = useCallback(() => {
    setVisible(true);

    springHelpers.start({
      opacity: 1,
      config: { duration: animation ? 100 : 0 },
      onRest: () => {
        propOnOpen?.();
      }
    });
  }, [animation, springHelpers, propOnOpen]);

  const onClose = useCallback(() => {
    if (!visible) return;

    springHelpers.start({
      opacity: 0,
      config: { duration: animation ? 100 : 0 },
      onRest: () => {
        setVisible(false);
        propOnClose?.();
      },
    });
  }, [visible, animation, springHelpers, propOnClose]);

  const onToggle = useCallback(() => {
    if (visible) onClose();
    else onOpen();
  }, [onClose, onOpen, visible]);

  useClickAway(popoverRef, onClose, visible);

  useImperativeHandle(ref, () => ({
    open: onOpen,
    close: onClose,
    toggle: onToggle,
  }));

  if (!visible) return null;

  return (
    <View
      {...reactNativeProps}
      style={isNativeApp ? styles.outerNative : styles.outer}
    >
      <AnimatedView ref={popoverRef} style={popoverStyle}>
        {children}
      </AnimatedView>
    </View>
  );
});

const styles = StyleSheet.create({
  outer: {
    zIndex: 1,
    height: 0,
  },
  outerNative: {
    zIndex: 1,
  },
  popover: {
    top: 4,
    left: 0,
    right: 0,
  }
});

export default Popover;
