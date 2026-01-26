import { Portal } from "@gorhom/portal";
import React, { ReactElement, forwardRef, useCallback, useImperativeHandle, useMemo, useRef, useState } from "react";
import { Pressable, View, LayoutChangeEvent, StyleSheet, Modal } from "react-native";
import useAppDimensions from "@/hooks/useAppDimensions";
import Tooltip, { TooltipProps } from "./Tooltip";
import { animated, useSpring } from "../../../libs/react-spring";
import { isWeb } from "../../../utils";

export interface TooltipAbsoluteProps extends TooltipProps {
  children: ReactElement,
  onLayout?: (e: LayoutChangeEvent) => void,
  safeViewOffset?: number,
}

export interface TooltipAbsoluteRef {
  open: () => void,
  close: () => void,
}

interface LayoutRectangle {
  x: number;
  y: number;
  width: number;
  height: number;
  left: number;
  top: number;
}

const BORDERS_PADDING = 0;
const SPACING = 0;
const TRIANGLE_MIN_MARGIN = 12;
const TRIANGLE_HALF_W = 5;
const AnimatedView = animated(Pressable);

const TooltipAbsolute = forwardRef(({
  children, initVisible, onLayout, safeViewOffset = 0, ...props
}: TooltipAbsoluteProps, ref) => {
  const viewRef = useRef<any>(null);
  const { trianglePosition = "top", hasShadow = true } = props;
  const { width: screenWidth, height: screenHeight } = useAppDimensions();
  const [visibile, setVisibile] = useState(initVisible);
  const [compLayout, setCompLayout] = useState<LayoutRectangle>({ x: 0, y: 0, width: 0, height: 0, left: 0, top: 0 });
  const [tooltipLayout, setTooltipLayout] = useState<LayoutRectangle>({ x: 0, y: 0, width: 0, height: 0, left: 0, top: 0 });
  const [{ opacity }, springHelpers] = useSpring(() => ({
    opacity: 0,
  }));

  const measureCompLayout = useCallback((cb?: () => void) => {
    if (
      viewRef.current &&
      typeof viewRef.current.measure === "function"
    ) {
      viewRef.current.measure(
        (x: any, y: any, width: any, height: any, pageX: any, pageY: any) => {
          setCompLayout({
            x,
            y,
            width,
            height,
            left: isWeb ? viewRef.current.getBoundingClientRect().x : pageX,
            top: isWeb ? viewRef.current.getBoundingClientRect().y : pageY,
          });
          cb?.();
        },
      );
    }
  }, []);

  const handleOpen = useCallback(() => {
    measureCompLayout(() => {
      setVisibile(true);
      // WARNING: setNativeProps is deprecated. Please update props using React state instead.
      springHelpers.start({
        opacity: 1,
        config: { duration: 200 },
      });
    });
  }, [springHelpers]);

  const handleClose = useCallback(() => {
    springHelpers.start({
      opacity: 0,
      config: { duration: 200 },
      onRest: () => {
        setVisibile(false);
      }
    });
  }, [springHelpers]);

  useImperativeHandle(ref, () => ({
    open: handleOpen,
    close: handleClose,
  }));

  const onLayoutComp = useCallback((e: LayoutChangeEvent) => {
    onLayout?.(e);
    measureCompLayout();
  }, [onLayout, measureCompLayout]);

  const onLayoutTooltip = useCallback((e: LayoutChangeEvent) => {
    setTooltipLayout({
      ...e.nativeEvent.layout,
      left: 0,
      top: 0,
    });
  }, []);

  const [containerStyle, triangleMarginLeft, triangleMarginTop] = useMemo(() => {
    let tooltipX = 0;
    let tooltipY = 0;
    let triangleMarginLeft = undefined;
    let triangleMarginTop = undefined;
    if (trianglePosition === "top" || trianglePosition === "bottom") {
      tooltipX = compLayout.left + (compLayout.width / 2) - (tooltipLayout.width / 2);
      if (trianglePosition === "top") {
        tooltipY = compLayout.top + compLayout.height + SPACING;
      } else {
        tooltipY = compLayout.top - tooltipLayout.height - SPACING;
      }
    }
    if (trianglePosition === "left" || trianglePosition === "right") {
      if (trianglePosition === "left") {
        tooltipX = compLayout.left + compLayout.width + SPACING;
      } else {
        tooltipX = compLayout.left - tooltipLayout.width - SPACING;
      }
      tooltipY = compLayout.top + compLayout.height / 2 - tooltipLayout.height / 2;
    }

    if (tooltipX < 0) {
      tooltipX = BORDERS_PADDING;
      if (["top", "bottom"].includes(trianglePosition)) {
        triangleMarginLeft = Math.max(compLayout.width / 2 + compLayout.left - tooltipX, TRIANGLE_MIN_MARGIN) - TRIANGLE_HALF_W;
      }
    } else {
      const minTooltipX = Math.max(BORDERS_PADDING, screenWidth - tooltipLayout.width - BORDERS_PADDING - 2);
      if (
        ["top", "bottom"].includes(trianglePosition)
        && screenWidth < tooltipX + tooltipLayout.width + BORDERS_PADDING
      ) {
        triangleMarginLeft = Math.min(compLayout.left + compLayout.width / 2 - minTooltipX - TRIANGLE_HALF_W, tooltipLayout.width - TRIANGLE_HALF_W * 2 - TRIANGLE_MIN_MARGIN);
      }
      tooltipX = Math.min(tooltipX, minTooltipX);
    }
    if (tooltipY < 0) {
      tooltipY = BORDERS_PADDING;
      if (["left", "right"].includes(trianglePosition)) {
        triangleMarginTop = compLayout.height / 2 + tooltipY;
      }
    } else {
      tooltipY = Math.min(tooltipY, screenHeight - tooltipLayout.height - BORDERS_PADDING - 2);
      if (
        ["left", "right"].includes(trianglePosition)
        && screenHeight < tooltipY + tooltipLayout.height + BORDERS_PADDING
      ) {
        triangleMarginTop = screenHeight - tooltipY;
      }
    }
    if (safeViewOffset) tooltipY -= safeViewOffset;
    return [
      [
        styles.absoluteView,
        {
          paddingLeft: tooltipX,
          paddingTop: tooltipY,
        },
      ],
      triangleMarginLeft,
      triangleMarginTop,
    ];
  }, [trianglePosition, screenWidth, tooltipLayout, screenHeight, compLayout, safeViewOffset]);

  const hiddenViewStyle = useMemo(() => ([
    styles.hiddenView,
    {
      maxWidth: screenWidth - BORDERS_PADDING * 2,
    }
  ]), [screenWidth]);

  return (
    <>
      <Pressable ref={viewRef} onLayout={onLayoutComp} onPress={handleOpen}>
        {children}
      </Pressable>
      {visibile &&
        <Modal visible style={{ flex: 1 }} transparent supportedOrientations={["portrait", "landscape"]}>
          <Pressable onPress={handleClose} style={containerStyle}>
            <AnimatedView style={{ opacity }}>
              <Tooltip
                triangleMarginLeft={triangleMarginLeft}
                triangleMarginTop={triangleMarginTop}
                hasShadow={hasShadow}
                {...props}
                initVisible={true}
              />
            </AnimatedView>
          </Pressable>
        </Modal>
      }
      <Portal>
        <View style={hiddenViewStyle} pointerEvents="none">
          <Tooltip {...props} initVisible={true} onLayout={onLayoutTooltip} />
        </View>
      </Portal>
    </>
  );
});

const styles = StyleSheet.create({
  absoluteView: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 99,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    padding: BORDERS_PADDING,
    // @ts-ignore
    cursor: "normal",
  },
  hiddenView: {
    opacity: 0,
    position: "absolute",
    top: 0,
    left: 0,
  }
});

export default TooltipAbsolute;
