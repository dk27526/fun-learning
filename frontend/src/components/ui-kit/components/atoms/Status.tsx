import React, { useMemo, useEffect, useRef } from "react";
import { StyleSheet, Animated } from "react-native";
import lodash from "lodash";

import { useConfigStatus } from "../provider";
import RText from "./RText";

export interface StatusProps {
  size?: "small" | "medium";
  text?: string;
  type?: "default" | "running" | "completed" | "error" | "info" | "pending" | "cancelled";
  flicking?: boolean;
  testID?: string;
}

const AnimatedView = Animated.View;

const Status = ({ size, type = "default", flicking, text, testID }: StatusProps) => {
  const configs = useConfigStatus();
  const configBySize = configs?.variants?.[size || configs?.defaultSize];
  const configByType = configs?.types?.[type];
  const animatedValue = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    if (!flicking) return;

    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0.4,
          duration: 500,
          useNativeDriver: true,
        })
      ])
    ).start();
  }, [animatedValue, flicking]);

  const containerStyle = useMemo(() => [
    styles.container,
    {
      height: configBySize?.height,
      paddingHorizontal: configBySize?.paddingHorizontal,
      backgroundColor: configByType?.backgroundColor,
      opacity: flicking ? animatedValue: 1,
      borderRadius: configs?.borderRadius,
    }
  ], [flicking, animatedValue, configBySize, configByType, configs]);

  return (
    <AnimatedView
      style={containerStyle}
      testID={testID}
    >
      <RText
        bold
        type={configBySize?.textType}
        color={configByType?.textColor}
      >
        {text || lodash.upperFirst(type)}
      </RText>
    </AnimatedView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "auto",
    flexDirection: "row",
    alignItems: "center",
  },
});

export default Status;
