import React, { useRef, useEffect } from "react";
import { Animated } from "react-native";

import { AlertSection, AlertSectionProps, Space } from "ui-kit/components/atoms";
import { DEFAULT_DURATION, ANIMATE_DURATION } from "./constant";

interface InformItemProps extends AlertSectionProps {
  onClose: () => void;
  animation?: boolean;
  identify: number;
  autoClose?: boolean;
}

const InformItem = ({ onClose, duration, animation, autoClose = true, identify, ...props }: InformItemProps) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const fadeIn = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: animation ? ANIMATE_DURATION : 0,
      useNativeDriver: false,
    }).start();
  };

  const fadeOut = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: animation ? ANIMATE_DURATION : 0,
      useNativeDriver: false,
    }).start();
  };

  useEffect(() => {
    fadeIn();

    if (!autoClose) return;

    const timeOut = setTimeout(() => {
      fadeOut();
      onClose();
    }, duration || DEFAULT_DURATION);

    return () => {
      if (timeOut) clearTimeout(timeOut);
    };

    // eslint-disable-next-line
  }, []);

  const onPressClose = () => {
    fadeOut();
    onClose();
  };

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        maxHeight: fadeAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 150]
        })
      }}
    >
      <Space size="2x" />
      <AlertSection
        {...props}
        onPressClose={onPressClose}
        closeBtnTestID={`inform-item-close-button-${identify}`}
      />
      <Space size="2x" />
    </Animated.View>
  );
};

export default InformItem;
