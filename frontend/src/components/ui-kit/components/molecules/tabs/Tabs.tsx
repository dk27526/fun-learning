import { useSpring, AnimatedView } from "ui-kit/libs/react-spring";
import { useConfigColors, useConfigTabs } from "ui-kit/components/provider";
import { getHexColor, ColorNameType, TabSizeName } from "ui-kit/configs";
import cls from "classnames";
import React, {
  forwardRef,
  ReactElement,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  LayoutChangeEvent,
  ScrollView,
  StyleSheet,
  View,
  ViewProps,
} from "react-native";
import TabButton, { TabsItemProps } from "./TabButton";

export interface TabsRef {
  scrollToTab?(tabIndex: number): void;
  changeTab?(tabIndex: number): void;
}

export interface TabsProps extends Omit<ViewProps, "style"> {
  tabs: Array<TabsItemProps>;
  size?: TabSizeName;
  activeBackgroundColor?: ColorNameType;
  inactiveBackgroundColor?: ColorNameType;
  activeLabelColor?: ColorNameType;
  inactiveLabelColor?: ColorNameType;
  underlineColor?: ColorNameType;
  tabSpacing?: number;
  borderBottomColor?: ColorNameType;
  currentTab: number;
  onChangeTab?: (tabIndex: number) => void;
  onChangeTabEnd?(selectedTab: number): void;
  showUnderline?: boolean;
  shortenUnderline?: boolean;
  layout?: "flex-start" | "stretch" | "scroll";
  disabled?: boolean;
}

const SHORTEN_UNDERLINE_W = 32;

const calculateLeftDistance = (tabWidths: number[], index: number, fullWidth?: boolean, tabSpacing?: number, shortenUnderline?: boolean) => {
  if (index < 0) return 0;
  let totalTabWidth = tabWidths.slice(0, index).reduce((a, b) => a + b, 0);
  if (!fullWidth) totalTabWidth += (tabSpacing || 0) * index;
  if (shortenUnderline) totalTabWidth += (tabWidths[index] - SHORTEN_UNDERLINE_W) / 2;
  return totalTabWidth || 0;
};

const Tabs = forwardRef<TabsRef, TabsProps>((props, ref) => {
  const {
    tabs,
    size,
    currentTab,
    onChangeTab,
    onChangeTabEnd,
    activeBackgroundColor,
    inactiveBackgroundColor,
    activeLabelColor,
    inactiveLabelColor,
    underlineColor,
    layout = "flex-start",
    tabSpacing = 12,
    borderBottomColor,
    showUnderline,
    shortenUnderline,
    testID,
    disabled,
    ...restNativeProps
  } = props;
  const colors = useConfigColors();
  const configs = useConfigTabs();
  const [selectedTab, setSelectedTab] = useState(currentTab || 0);
  const [tabWidths, setTabWidths] = useState<number[]>([]);
  const [underlineVisible, setUnderlineVisible] = useState(false);
  const isStretch = layout === "stretch";
  const isScroll = layout === "scroll";
  const scrollViewRef = useRef<ScrollView>(null);

  const scrollToTab = useCallback((index: number) => {
    if (!isScroll || selectedTab > index) return;
    scrollViewRef?.current?.scrollTo?.({
      x: calculateLeftDistance(tabWidths, index, isStretch, tabSpacing) - (tabSpacing || 20),
    });
  }, [tabSpacing, isScroll, isStretch, tabWidths, selectedTab]);

  useEffect(() => {
    if (currentTab >= 0) {
      setSelectedTab(currentTab);
      scrollToTab(currentTab);
    }
  }, [currentTab, scrollToTab]);

  useEffect(() => {
    setTimeout(() => setUnderlineVisible(true), 100);
  }, []);

  useImperativeHandle(ref, () => ({
    changeTab,
    scrollToTab,
  }));

  const updateTabWidth = useCallback((event: LayoutChangeEvent, i: number) => {
    const { width } = event.nativeEvent.layout;
    setTabWidths((tabWidths) => {
      tabWidths[i] = width || 0;
      return [...tabWidths];
    });
  }, []);

  const springProps = useSpring<any>({
    width: shortenUnderline ? 32 : tabWidths[selectedTab],
    left: underlineVisible ? calculateLeftDistance(tabWidths, selectedTab, isStretch, tabSpacing, shortenUnderline) : undefined,
    position: "absolute",
    bottom: 0,
    height: configs?.underlineThickness + (shortenUnderline ? 1 : 0),
    backgroundColor: getHexColor(colors, underlineColor || configs?.underlineColor),
    from: { width: 0 },
    opacity: disabled ? configs.disabledOpacity : 1,
    onRest: {
      left: () => {
        onChangeTabEnd?.(selectedTab);
      }
    }
  });

  const changeTab = useCallback((tabIndex: number): void => {
    setSelectedTab(tabIndex);
    onChangeTab?.(tabIndex);
    scrollToTab(tabIndex);
  }, [onChangeTab, scrollToTab]);

  const renderAnimatedLine = useMemo(() => {
    if (!tabWidths.length) return null;
    if (!showUnderline) return null;

    return <AnimatedView style={springProps} />;
  }, [tabWidths.length, springProps, showUnderline]);

  const containerStyle = useMemo(() => [
    {
      borderBottomWidth: borderBottomColor ? 1 : 0,
      borderBottomColor: getHexColor(colors, borderBottomColor),
    }
  ], [colors, borderBottomColor]);
  

  const tabsContent: ReactElement = useMemo(() => (
    <View style={containerStyle} testID={cls("tabs", testID)} {...restNativeProps}>
      <View style={styles.row}>
        <View style={styles.tabItemsWrapper}>
          {tabs.map((tab, i) => (
            <TabButton
              key={`tab_item_${i}`}
              size={size}
              fullWidth={isStretch}
              activeBackgroundColor={activeBackgroundColor}
              inactiveBackgroundColor={inactiveBackgroundColor}
              activeLabelColor={activeLabelColor}
              inactiveLabelColor={inactiveLabelColor}
              isActive={selectedTab === i}
              onLayout={(e) => updateTabWidth(e, i)}
              onPress={() => !disabled && changeTab(i)}
              showUnderline={showUnderline}
              shortenUnderline={shortenUnderline}
              tabSpacing={tabSpacing}
              disabled={disabled}
              {...tab}
            />
          ))}
        </View>
      </View>
      {renderAnimatedLine}
    </View>
  ), [
    activeBackgroundColor, activeLabelColor, changeTab, containerStyle, inactiveBackgroundColor,
    inactiveLabelColor, isStretch, renderAnimatedLine, restNativeProps, selectedTab,
    shortenUnderline, showUnderline, size, tabSpacing, tabs, updateTabWidth, testID, disabled,
  ]);

  if (isScroll) {
    return (
      <ScrollView
        style={{ flexGrow: 0 }}
        horizontal
        showsHorizontalScrollIndicator={false}
        ref={scrollViewRef}
        testID={testID && `${testID}-scroll-view`}
      >
        {tabsContent}
      </ScrollView>
    );
  }
  return tabsContent;
});

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  tabItemsWrapper: {
    flexDirection: "row",
    flex: 1,
  },
  customTabWrapperFullWidth: {
    flex: 1,
    alignItems: "center",
  }
});

Tabs.displayName = "Tabs";

export default Tabs;
