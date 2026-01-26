import React, { ReactNode, useLayoutEffect } from "react";
import { Animated, StyleSheet } from "react-native";

import { useSlideAnimation, useViewDimensions, useFadeAnimation } from "./hooks";
import { ToastPosition } from "./types";

export type AnimatedContainerProps = {
  children: ReactNode;
  isVisible: boolean;
  position: ToastPosition;
  topOffset: number;
  bottomOffset: number;
};

const AnimatedContainer = ({
  children,
  isVisible,
  position,
  topOffset,
  bottomOffset,
}: AnimatedContainerProps) => {
  const { computeViewDimensions, height } = useViewDimensions();
  const { animate: slideAnimate, animationStyles: slideAnimationStyles } = useSlideAnimation({
    position,
    height,
    topOffset,
    bottomOffset,
  });
  const { animate: fadeAnimate, translateAnimate, animationStyles: fadeAnimationStyles } = useFadeAnimation({ height });
  const animationStyles = position === "center" ? fadeAnimationStyles : slideAnimationStyles;

  useLayoutEffect(() => {
    const newAnimationValue = isVisible ? 1 : 0;
    if (position === "center") {
      if (isVisible) {
        translateAnimate(1, () => {
          fadeAnimate(newAnimationValue);
        });
      } else {
        fadeAnimate(newAnimationValue, () => {
          translateAnimate(0);
        });
      }
    } else {
      slideAnimate(newAnimationValue);
    }
  }, [position, isVisible, fadeAnimate, slideAnimate, translateAnimate]);

  return (
    <Animated.View
      onLayout={computeViewDimensions}
      style={[styles.container, styles[position], animationStyles]}
      pointerEvents={position === "center" ? "none" : "box-none"}
    >
      {children}
    </Animated.View>
  );
};

export const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center"
  },
  top: {
    top: 0
  },
  bottom: {
    bottom: 0
  },
  center: {
  },
});

export default AnimatedContainer;
