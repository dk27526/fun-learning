import React, { useMemo, useRef } from 'react';
import { SvgChild, SvgHome2, SvgStar } from '@/assets/svg';
import SCREENS from '@/screens/info';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BOTTOM_BAR_HEIGHT, BOTTOM_BAR_MARGIN } from '@/navigation/layoutInsets';

export { bottomBarContentPadding, BOTTOM_BAR_SCROLL_PADDING } from '@/navigation/layoutInsets';
import { Home, StarJar } from '@/screens';
import { playButton } from '@/services/Sfx';
import { useNavFunc } from './useNavFunc';
import { useCommonStore } from '@/stores/Common';

const DEFAULT_BAR_COLOR = '#6EE7D8';

const BottomTabNavigation = () => {
  const insets = useSafeAreaInsets();
  const { navigate } = useNavFunc();
  const kids = useCommonStore((state) => state.kids);
  const selectedKidId = useCommonStore((state) => state.selectedKidId);

  const barColor = useMemo(() => {
    const list = Array.isArray(kids) ? kids : [];
    const kid = list.find((k) => k.id === selectedKidId) ?? null;
    return kid?.color ?? DEFAULT_BAR_COLOR;
  }, [kids, selectedKidId]);

  const tabs = [
    { icon: SvgChild, screen: SCREENS.Results, name: 'child' },
    { icon: SvgHome2, screen: SCREENS.Home, component: Home, name: 'home' },
    { icon: SvgStar, screen: SCREENS.StarJar, component: StarJar, name: 'star-jar' },
  ];
  const scales = useRef(tabs.map(() => new Animated.Value(1))).current;

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: barColor,
          bottom: insets.bottom + BOTTOM_BAR_MARGIN,
        },
      ]}
    >
      {tabs.map((tab, index) => (
        <Pressable
          onPress={() => {
            playButton();
            if (tab.name === 'child') {
              navigate('Results');
              return;
            }
            navigate('Tabs', { screen: tab.screen.name });
          }}
          onPressIn={() => Animated.spring(scales[index], { toValue: 0.9, useNativeDriver: true }).start()}
          onPressOut={() => Animated.spring(scales[index], { toValue: 1, useNativeDriver: true }).start()}
          key={tab.name}
          style={styles.tab}
        >
          <Animated.View style={{ transform: [{ scale: scales[index] }] }}>
            <tab.icon width={42} height={42} fill="white" />
          </Animated.View>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 20,
    right: 20,
    height: BOTTOM_BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 35,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default BottomTabNavigation;
