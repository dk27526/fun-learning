import { COLORS } from "ui-kit/configs";
import { get } from "lodash";
import React, { memo, ReactElement, useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, View, ViewProps } from "react-native";

export interface AuraProps extends Omit<ViewProps, "style"> {
  children?: ReactElement;
  size?: number;
  duration?: number;
  backgroundColor?: string;
}

const AnimatedView = Animated.View;

const Aura = (props: AuraProps) => {
  const {
    size = 20,
    children,
    backgroundColor = COLORS.yellow500,
    duration = 1600,
    ...restNativeProps
  } = props;
  const [minScale, setMinScale] = useState(0);
  const animatedValue = useRef(new Animated.Value(0)).current;
  const animatedValue2 = useRef(new Animated.Value(0)).current;

  const onLayout = (e: any) => {
    const width = get(e, "nativeEvent.layout.width");
    setMinScale(width / (width + size * 2));
  };

  useEffect(() => {
    Animated.parallel([
      Animated.loop(
        Animated.sequence([
          Animated.timing(animatedValue, {
            toValue: 1,
            duration: duration,
            useNativeDriver: true,
          }),
          Animated.timing(animatedValue, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          })
        ])
      ),
      Animated.sequence([
        Animated.delay(duration / 2),
        Animated.loop(
          Animated.sequence([
            Animated.timing(animatedValue2, {
              toValue: 1,
              duration: duration,
              useNativeDriver: true,
            }),
            Animated.timing(animatedValue2, {
              toValue: 0,
              duration: 0,
              useNativeDriver: true,
            })
          ])
        )
      ])
    ]).start();
  }, [animatedValue, animatedValue2, duration]);

  return (
    <View style={[styles.container, { padding: size }]} {...restNativeProps}>
      <AnimatedView style={[{
        backgroundColor,
        opacity:
          animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [1, 0],
          }),
        transform: [{
          scale: animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [minScale, 1],
          }),
        }]
      }, styles.absoluteAura]} />
      <AnimatedView style={[{
        backgroundColor,
        opacity:
          animatedValue2.interpolate({
            inputRange: [0, 1],
            outputRange: [1, 0],
          }),
        transform: [{
          scale: animatedValue2.interpolate({
            inputRange: [0, 1],
            outputRange: [minScale, 1],
          }),
        }]
      }, styles.absoluteAura]} />
      <View onLayout={onLayout}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  absoluteAura: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 999,
  }
});

export default memo(Aura);
