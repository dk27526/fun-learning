import { useCallback, useRef } from "react";
import { Animated, Platform } from "react-native";

const useNativeDriver = Platform.select({ native: true, default: false });

type useFadeAnimationParams = {
  height?: number;
};

export const useFadeAnimation = ({ height: elementHeight }: useFadeAnimationParams) => {
  const animatedValue = useRef(new Animated.Value(0));
  const translateYAnimatedValue = useRef(new Animated.Value(0));

  const animate = useCallback((toValue: number, cb?: any) => {
    Animated.spring(animatedValue.current, {
      toValue,
      useNativeDriver,
      friction: 8,
    }).start(cb);
  }, []);

  const translateAnimate = useCallback((toValue: number, cb?: any) => {
    translateYAnimatedValue.current.setValue(toValue);
    cb?.();
  }, []);

  const opacity = animatedValue.current.interpolate({
    inputRange: [0, 0.7, 1],
    outputRange: [0, 1, 1],
  });

  return {
    animatedValue,
    animate,
    translateAnimate,
    animationStyles: {
      opacity,
      top: "50%",
      marginTop: -(elementHeight || 0) / 2,
    },
  };
};
