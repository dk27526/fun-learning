import { useCallback, useMemo, useRef } from "react";
import { Animated, Platform } from "react-native";

import { ToastPosition } from "../types";

type UseSlideAnimationParams = {
  position?: ToastPosition;
  height?: number;
  topOffset?: number;
  bottomOffset?: number;
};

const inverseArray = (arr: number[]) => arr.map((i) => -i);

const translateYOutputRangeFor = ({
  position,
  height,
  topOffset,
  bottomOffset,
}: UseSlideAnimationParams) => {
  const offset = position === "bottom" ? bottomOffset : topOffset;

  const range = [-((height || 0) * 2), (offset || 0)];
  const outputRange = position === "bottom" ? inverseArray(range) : range;

  return outputRange;
};

const useNativeDriver = Platform.select({ native: true, default: false });

export const useSlideAnimation = ({
  position,
  height,
  topOffset,
  bottomOffset,
}: UseSlideAnimationParams) => {
  const animatedValue = useRef(new Animated.Value(0));

  const animate = useCallback((toValue: number) => {
    Animated.spring(animatedValue.current, {
      toValue,
      useNativeDriver,
      friction: 8,
    }).start();
  }, []);

  const translateY = useMemo(() => animatedValue.current.interpolate({
    inputRange: [0, 1],
    outputRange: translateYOutputRangeFor({
      position,
      height,
      topOffset,
      bottomOffset,
    }),
  }), [position, height, topOffset, bottomOffset]);

  const opacity = animatedValue.current.interpolate({
    inputRange: [0, 0.7, 1],
    outputRange: [0, 1, 1],
  });

  return {
    animatedValue,
    animate,
    animationStyles: {
      opacity,
      transform: [
        {
          translateY
        }
      ],
    },
  };
};
