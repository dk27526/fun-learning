import { useSpring, animated } from "ui-kit/libs/react-spring";
import { useConfigColors, useConfigUnderlineTab } from "ui-kit/components/provider";
import { getHexColor, ColorNameType } from "ui-kit/configs";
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
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  ViewProps,
} from "react-native";
import UnderlineTabItem, { TabItemType } from "./UnderlineTabItem";

interface CustomRenderTabParams {
  isSelected: boolean;
  activeColor?: ColorNameType;
  inactiveColor?: ColorNameType;
}

export interface UnderlineTabRef {
  scrollToTab?(tabIndex: number): void;
  changeTab?(tabIndex: number): void;
}

export interface UnderlineTabProps extends Omit<ViewProps, "style"> {
  tabs: Array<TabItemType>;
  size?: "small" | "medium" | "large";
  layout?: "flex-start" | "stretch" | "scroll";
  currentTab: number;
  onChangeTab?: (tabIndex: number) => void;
  onChangeTabEnd?(selectedTab: number): void;
  renderTab?: (tab: TabItemType, index: number, extra: CustomRenderTabParams) => ReactElement;
  activeColor?: ColorNameType;
  inactiveColor?: ColorNameType;
  hasBorder?: boolean;
  right?: ReactElement;
  tabSpacing?: number;
  borderBottomColor?: ColorNameType;
}

const calculateLeftDistance = (tabWidths: number[], index: number, fullWidth?: boolean, tabSpacing?: number) => {
  if (!index) return 0;
  let totalTabWidth = tabWidths.slice(0, index).reduce((a, b) => a + b, 0);
  if (!fullWidth) totalTabWidth += (tabSpacing || 0) * index;
  return totalTabWidth;
};

const UnderlineTab = forwardRef<UnderlineTabRef, UnderlineTabProps>((props, ref) => {
  const {
    tabs,
    size,
    currentTab,
    onChangeTab,
    onChangeTabEnd,
    activeColor,
    inactiveColor,
    hasBorder = true,
    right,
    renderTab,
    layout = "flex-start",
    tabSpacing,
    borderBottomColor,
    ...restNativeProps
  } = props;
  const colors = useConfigColors();
  const configs = useConfigUnderlineTab();
  const [selectedTab, setSelectedTab] = useState(currentTab || 0);
  const [tabWidths, setTabWidths] = useState<number[]>([]);
  const _activeColor = getHexColor(colors, activeColor || configs?.activeColor);
  const isStretch = layout === "stretch";
  const isScroll = layout === "scroll";
  const _tabSpacing = tabSpacing || configs?.tabSpacing;
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (currentTab >= 0) setSelectedTab(currentTab);
  }, [currentTab]);

  useImperativeHandle(ref, () => ({
    changeTab,
    scrollToTab,
  }));

  const updateTabWidth = useCallback((event: LayoutChangeEvent, i: number) => {
    const { width } = event.nativeEvent.layout;
    setTabWidths((tabWidths) => {
      tabWidths[i] = width;
      return [...tabWidths];
    });
  }, []);

  const springProps = useSpring<any>({
    width: tabWidths[selectedTab],
    left: calculateLeftDistance(tabWidths, selectedTab, isStretch, _tabSpacing),
    position: "absolute",
    bottom: 0,
    height: configs?.underlineThickness,
    backgroundColor: _activeColor,
    from: { width: 0 },
    onRest: {
      left: () => {
        onChangeTabEnd?.(selectedTab);
      }
    }
  });

  const scrollToTab = useCallback((index: number) => {
    if (!isScroll || selectedTab > index) return;
    scrollViewRef?.current?.scrollTo?.({
      x: calculateLeftDistance(tabWidths, index, isStretch, _tabSpacing) - (_tabSpacing || 20),
    });
  }, [_tabSpacing, isScroll, isStretch, tabWidths, selectedTab]);

  const changeTab = useCallback((tabIndex: number): void => {
    setSelectedTab(tabIndex);
    onChangeTab?.(tabIndex);
    scrollToTab(tabIndex);
  }, [onChangeTab, scrollToTab]);

  const renderAnimatedLine = useMemo(() => {
    if (!tabWidths.length) return null;

    return <animated.View style={springProps} />;
  }, [tabWidths.length, springProps]);

  const containerStyle = useMemo(() => [
    {
      borderBottomWidth: hasBorder ? 1 : 0,
      borderBottomColor: getHexColor(colors, borderBottomColor || configs?.borderBottomColor),
    }
  ], [hasBorder, configs, colors, borderBottomColor]);

  const renderTabs = useMemo(() => {
    return (
      <View style={styles.tabItemsWrapper}>
        {tabs.map((tab, i) => (
          <UnderlineTabItem
            data={tab}
            key={`tab_item_${i}`}
            size={size}
            fullWidth={isStretch}
            activeColor={activeColor}
            inactiveColor={inactiveColor}
            isSelected={selectedTab === i}
            onLayout={(e) => updateTabWidth(e, i)}
            onPress={() => changeTab(i)}
            tabSpacing={_tabSpacing}
          />
        ))}
      </View>
    );
  }, [tabs, size, isStretch, activeColor, inactiveColor, selectedTab, updateTabWidth, changeTab, _tabSpacing]);

  const renderCustomTabs = useMemo(() => {
    return (
      <View style={styles.tabItemsWrapper}>
        {tabs.map((tab, i) => (
          <Pressable
            onLayout={(e) => updateTabWidth(e, i)}
            onPress={() => changeTab(i)}
            key={`tab_item_${i}`}
            style={isStretch ? styles.customTabWrapperFullWidth : { marginRight: _tabSpacing }}
          >
            {renderTab?.(tab, i, {
              isSelected: selectedTab === i
            })}
          </Pressable>
        ))}
      </View>
    );
  }, [changeTab, renderTab, selectedTab, isStretch, tabs, updateTabWidth, _tabSpacing]);

  const tabsContent: ReactElement = useMemo(() => (
    <View style={containerStyle} {...restNativeProps}>
      <View style={styles.row}>
        {renderTab ? renderCustomTabs : renderTabs}
        {right}
      </View>
      {renderAnimatedLine}
    </View>
  ), [containerStyle, renderAnimatedLine, renderCustomTabs, renderTab, renderTabs, restNativeProps, right]);

  if (isScroll) {
    return (
      <ScrollView
        style={{ flexGrow: 0 }}
        horizontal
        showsHorizontalScrollIndicator={false}
        ref={scrollViewRef}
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

UnderlineTab.displayName = "UnderlineTab";

export default UnderlineTab;
