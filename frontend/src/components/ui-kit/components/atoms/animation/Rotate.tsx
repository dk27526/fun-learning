import React, { ReactElement, useCallback, useEffect, useMemo, useRef } from "react";
import { Animated, Pressable, PressableProps } from "react-native";

interface Props extends PressableProps {
  children: ReactElement;
  duration?: number;
  delay?: number;
  value?: boolean;
  fromDeg?: number;
  toDeg?: number;
  onEndAnimation?: (value: boolean) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const Rotate = (props: Props) => {
  const {
    children,
    duration = 300,
    delay,
    onEndAnimation,
    value,
    fromDeg = 0,
    toDeg = 180,
    style,
    ...restNativeProps
  } = props;
  const animateOffset = useRef(new Animated.Value(0));

  const triggerAnimate = useCallback((v: boolean) => {
    Animated.timing(animateOffset.current, {
      toValue: v ? 1 : 0,
      duration,
      delay,
      useNativeDriver: false,
    }).start(() => {
      onEndAnimation?.(v);
    });
  }, [onEndAnimation, delay, duration]);

  useEffect(() => {
    triggerAnimate(Boolean(value));
  }, [value, triggerAnimate]);

  const iconStyle = useMemo(() => ({
    transform: [{
      rotate: animateOffset.current.interpolate({
        inputRange: [0, 1],
        outputRange: [`${fromDeg}deg`, `${toDeg}deg`]
      })
    }]
  }), [fromDeg, toDeg]);

  return (
    <AnimatedPressable {...restNativeProps} style={iconStyle}>
      {children}
    </AnimatedPressable>
  );
};

export default Rotate;
