import { useSpring, animated } from "ui-kit/libs/react-spring";
import RText from "ui-kit/components/atoms/RText";
import Space from "ui-kit/components/atoms/Space";
import React, {
  forwardRef,
  ReactElement,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import {
  LayoutChangeEvent,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewProps,
  ViewStyle,
} from "react-native";
import cls from "classnames";
import { calculateLeftDistance, calculateWidth } from "./utils";
import { useConfigColors, useConfigSegmentTab } from "ui-kit/components/provider";
import { ColorNameType, getHexColor } from "ui-kit/configs";

const AnimatedView = animated(View)

interface TabItemType {
  name?: string;
  testID?: string,
  left?: ReactElement;
}

export interface SegmentTabProps extends ViewProps {
  tabs: Array<TabItemType>;
  style?: StyleProp<ViewStyle>;
  size?: "small" | "medium" | "large";
  initTabIndex?: number;
  onChangeTab?: (tabIndex: number) => void;
  onChangeTabEnd?(selectedTab: number): void;
  fullWidth?: boolean;
  onPressTab?: (tabIndex: number) => void;

  //** Custome style will overwrite theme style */
  containerBackgroundColor?: ColorNameType;
  innerBackgroundColor?: ColorNameType;
  shape?: "default" | "rounded";
}

export interface SegmentRef {
  changeTab: (tabIndex: number) => void;
}

const SegmentTab = forwardRef<SegmentRef, SegmentTabProps>((props, ref) => {
  const {
    tabs,
    style,
    size,
    initTabIndex,
    onChangeTab,
    onChangeTabEnd,
    fullWidth = false,
    containerBackgroundColor,
    innerBackgroundColor,
    onPressTab,
    shape = "default",
    ...restProps
  } = props;
  const configs = useConfigSegmentTab();
  const colors = useConfigColors();

  const actualContainerBackgroundColor = getHexColor(colors, containerBackgroundColor || configs?.containerBackgroundColor);

  const actualInnerBackgroundColor = getHexColor(colors, innerBackgroundColor || configs?.innerBackgroundColor);

  const actualTabRoundedBorderColor = getHexColor(colors, configs?.tabRoundedBorderColor);

  const [selectedTab, setSelectedTab] = useState(initTabIndex ?? 0);

  const configsBySize = configs?.variants?.[size || configs?.defaultSize];

  const [tabWidths, setTabWidths] = useState<number[]>([]);
  const isRoundedShape = shape === "rounded";

  const renderTabItem = (tab: TabItemType, i: number) => {
    const tabItemStyle: any = [
      {
        paddingHorizontal: isRoundedShape ? configsBySize?.itemRoundedPaddingHorizontal : configsBySize?.itemPaddingHorizontal,
        paddingVertical: isRoundedShape ? configsBySize?.itemRoundedPaddingVertical : configsBySize?.itemPaddingVertical,
        width: fullWidth ? `${Math.floor(100 / tabs.length)}%` : undefined,
        borderRadius: configs?.tabBorderRadius,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
      },
      isRoundedShape && { borderWidth: 0 },
    ];

    const updateTabWidth = useCallback(
      (event: LayoutChangeEvent) => {
        if (fullWidth) return;
        const { width } = event.nativeEvent.layout;
        setTabWidths((tabWidths) => {
          tabWidths[i] = width;
          return [...tabWidths];
        });
      },
      [i, fullWidth]
    );

    const handlePress = useCallback(() => {
      if (selectedTab === i) return;

      if (onPressTab) {
        onPressTab(i);
      } else {
        setSelectedTab(i);
      }
    }, [i, selectedTab]);

    const actualTextColor = useMemo(() => (
      selectedTab === i ? configs.activeTextColor : configs?.textColor
    ), [i, selectedTab]);

    return (
      <Pressable
        onPress={handlePress}
        key={`${tab.name}${i}`}
        style={tabItemStyle}
        onLayout={updateTabWidth}
        testID={cls("tab-item", tab.testID, { active: selectedTab === i })}
      >
        {Boolean(tab?.left) && (
          <>
            {tab?.left}
            <Space size="2x" horizontal />
          </>
        )}
        <RText
          type={configsBySize?.labelType}
          color={actualTextColor}
          style={{ textAlign: "center" }}
          fontWeight="semibold"
        >
          {tab.name}
        </RText>
      </Pressable>
    );
  };

  const springProps = useSpring<any>({
    opacity: 1,
    width: fullWidth
      ? `${100 / tabs.length}%`
      : calculateWidth(tabWidths, selectedTab),
    left: fullWidth
      ? `${selectedTab / tabs.length * 100}%`
      : calculateLeftDistance(tabWidths, selectedTab),
    position: "absolute",
    top: 0,
    height: "100%",
    zIndex: -1,
    from: { opacity: 0 },
    onRest: {
      left: () => {
        onChangeTabEnd && onChangeTabEnd(selectedTab);
      }
    }
  });

  const changeTab = useCallback((tabIndex: number): void => {
    setSelectedTab(tabIndex);
  }, []);

  const renderAnimatedBox = useMemo(
    () =>
      tabWidths.length > 0 || fullWidth ? (
        <AnimatedView style={springProps}>
          <View
            style={[
              styles.innerView,
              {
                backgroundColor: actualInnerBackgroundColor,
                shadowColor: configs?.shadowColor,
                borderRadius: configs?.tabBorderRadius
              },
              isRoundedShape && { 
                borderRadius: configs?.containerRoundedBorderRadius, 
                borderColor: actualTabRoundedBorderColor, 
              },
            ]}
          />
        </AnimatedView>
      ) : null,

    [tabWidths, fullWidth, springProps, actualInnerBackgroundColor, configs, isRoundedShape, actualTabRoundedBorderColor]
  );

  useImperativeHandle(ref, () => ({
    changeTab,
  }));

  useEffect(() => {
    onChangeTab && onChangeTab(selectedTab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTab]);

  return (
    <View style={[styles.container, style]} {...restProps}>
      <View
        style={{
          width: fullWidth ? "100%" : undefined,
          backgroundColor: actualContainerBackgroundColor,
          borderRadius: isRoundedShape ? configs?.containerRoundedBorderRadius : configs?.containerBorderRadius,
          flexDirection: "row",
          padding: 6,
        }}
      >
        <View
          style={[
            styles.tabItemWrapper,
            { width: fullWidth ? "100%" : undefined },
          ]}
        >
          {tabs.map(renderTabItem)}
          {renderAnimatedBox}
        </View>
      </View>
    </View >
  );
});

const styles = StyleSheet.create({
  container: {
    alignItems: "flex-start",
  },
  tabItemWrapper: {
    display: "flex",
    flexDirection: "row",
  },
  innerView: {
    width: "100%",
    height: "100%",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowRadius: 1,
    shadowOpacity: 0.4,
  },
});

SegmentTab.displayName = "SegmentTab";

export default SegmentTab;
