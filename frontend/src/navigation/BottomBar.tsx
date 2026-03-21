import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SvgAccount, SvgHome2 } from '@/assets/svg';
import SCREENS from '@/screens/info';
import { useConfigColors } from '@/components';
import { useTranslation } from '@/i18n/context';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { Home } from '@/screens';
import { playButton } from '@/services/Sfx';
import { useNavFunc } from './useNavFunc';

const BottomTab = createBottomTabNavigator();


const BottomTabNavigation = () => {
  const colors = useConfigColors();
  const { t } = useTranslation();
  const { navigate } = useNavFunc();

  const tabs = [
    { icon: SvgHome2, screen: SCREENS.Home, component: Home, name: 'home' },
  ];
  const scales = React.useRef(tabs.map(() => new Animated.Value(1))).current;

  return (
    <View style={styles.bar}>
      {tabs.map((tab, index) => {
        return (
          <Pressable
            onPress={() => {
              playButton();
              navigate(tab.screen.name);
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
        )
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    right: 20,
    height: 70,
    backgroundColor: '#6EE7D8',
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
  iconWrap: {
    padding: 6,
    borderRadius: 12,
  },
  iconWrapActive: {
    borderWidth: 2,
    borderColor: '#85d6ff',
    backgroundColor: '#ddf2fe',
    zIndex: 0,
  },
});

export default BottomTabNavigation
