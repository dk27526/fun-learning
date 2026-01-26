import React, { ReactNode, useCallback, useEffect, useMemo, useRef } from "react";
import { Animated, ScrollView, ViewProps } from "react-native";

interface Props extends ViewProps {
  children: ReactNode;
  duration?: number;
  delay?: number;
  value?: boolean;
  onEndAnimation?: (value: boolean) => void;
  minHeight?: number;
  scrollViewOverflow?: "visible" | "hidden" | "scroll" | undefined;
}

const Collapse = (props: Props) => {
  const {
    children,
    duration = 300,
    delay,
    onEndAnimation,
    value,
    minHeight = 0,
    style,
    scrollViewOverflow,
    ...restNativeProps
  } = props;
  const animatedHeight = useRef(new Animated.Value(minHeight));
  const contentHeight = useRef(0);

  const handleContentSizeChange = useCallback((w: number, h: number) => {
    contentHeight.current = h;
  }, []);


  const triggerAnimate = useCallback((v: boolean) => {
    Animated.timing(animatedHeight.current, {
      toValue: v ? contentHeight.current : minHeight,
      duration,
      delay,
      useNativeDriver: false,
    }).start(() => {
      onEndAnimation?.(false);
    });
  }, [onEndAnimation, delay, duration, minHeight]);

  const scrollViewStyle = useMemo(() => {
    if (!scrollViewOverflow) return undefined;
    return {
      overflow: scrollViewOverflow,
    };
  }, [scrollViewOverflow]);

  useEffect(() => {
    triggerAnimate(Boolean(value));
  }, [value, triggerAnimate]);

  return (
    <Animated.View style={{ height: animatedHeight.current }} {...restNativeProps}>
      <ScrollView scrollEnabled={false} onContentSizeChange={handleContentSizeChange} style={scrollViewStyle}>
        {children}
      </ScrollView>
    </Animated.View>
  );
};

export default Collapse;
