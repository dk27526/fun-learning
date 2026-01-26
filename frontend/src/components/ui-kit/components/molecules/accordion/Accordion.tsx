import React, { memo, ReactElement, useCallback, useMemo, useState, useRef } from "react";
import { View, StyleSheet, Pressable, LayoutChangeEvent, Animated } from "react-native";
import { Icon, RText } from "ui-kit/components/atoms";
import { useConfigAccordion, useConfigColors } from "ui-kit/components/provider";
import { useUpdate } from "ui-kit/hooks";
import { getHexColor } from "ui-kit/configs";

export type AccordionProps = {
  title?: string | ReactElement
  content?: string
  renderContent?: () => ReactElement
  isOpen?: boolean;
  testID?: string
};

//** Line height if only have 1 line*/
const DEFAULT_LINE_HEIGHT = 40;

const Accordion = ({
  title = "",
  content,
  renderContent = () => <></>,
  isOpen = false,
  testID = "accordion"
}: AccordionProps) => {
  const configs = useConfigAccordion();
  const colors = useConfigColors();

  const [height, setHeight] = useState<number>(DEFAULT_LINE_HEIGHT);
  const animatedHeight = useRef(new Animated.Value(0)).current;
  const [isOpenState, setIsOpenState] = useState<boolean>(false);
  const expandedHeight = useMemo(() => (
    height + configs.padding
  ), [height, configs]);

  const triggerAnimation = useCallback((open: boolean) => {
    Animated.timing(animatedHeight, {
      useNativeDriver: false,
      toValue: open ? expandedHeight : 0,
      duration: 200
    }).start();

    setIsOpenState(!isOpenState);
  }, [animatedHeight, expandedHeight, isOpenState]);

  useUpdate(() => {
    if (isOpen !== isOpenState) {
      triggerAnimation(isOpen);
    }
  }, [isOpen, height]);

  const toggle = useCallback(() => {
    triggerAnimation(!isOpenState);
  }, [triggerAnimation, isOpenState]);

  const onLayout = useCallback((event: LayoutChangeEvent) => {
    setHeight(event.nativeEvent.layout.height);
  }, []);

  const containerStyle = useMemo(() => [styles.container, {
    backgroundColor: getHexColor(colors, configs.backgroundColor),
    borderWidth: configs.borderWidth,
    borderColor: getHexColor(colors, configs.borderColor),
  }], [colors, configs]);

  const headerStyle = useMemo(() => [
    styles.header,
    {
      padding: configs.padding,
    }
  ], [configs]);

  const iconStyle = useMemo(() => ({
    transform: [{
      rotate: animatedHeight.interpolate({
        inputRange: [0, expandedHeight],
        outputRange: ["270deg", "90deg"]
      })
    }]
  }), [animatedHeight, expandedHeight]);

  const collapsedStyle = useMemo(() => ({
    height: animatedHeight,
  }), [animatedHeight]);

  const bodyStyle = useMemo(() => [styles.body, {
    paddingHorizontal: configs.padding,
  }], [configs]);

  return (
    <View style={containerStyle}>
      <Pressable testID={`${testID}-title`} style={headerStyle} onPress={toggle}>
        {Boolean(title) &&
          (typeof title === "string" ? (
            <RText
              type="l3"
              color="contentPrimary"
              fontWeight={isOpenState ? "semibold" : "regular"}
            >
            {title}
            </RText>
            ) : title
          )
        }
        <Animated.View style={iconStyle}>
          <Icon name="chevron-left" size={20} color={configs.arrowColor} />
        </Animated.View>
      </Pressable>
      <Animated.View
        style={collapsedStyle}
        testID={`${testID}-content`}
      >
        <View style={bodyStyle} onLayout={onLayout}>
          {content ? <RText>{content}</RText> : renderContent()}
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    borderRadius: 8,
    borderStyle: "solid",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    zIndex: 1,
  },
  body: {
    borderRadius: 8,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0
  },
});

export default memo(Accordion);
