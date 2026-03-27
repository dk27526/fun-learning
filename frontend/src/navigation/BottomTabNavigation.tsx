import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SvgHome, SvgStar } from '@/assets/svg';
import SCREENS from '@/screens/info';
import { useConfigColors } from '@/components';
import { useTranslation } from '@/i18n/context';
import { StyleSheet, View } from 'react-native';
import { Home, StarJar } from '@/screens';
import { playButton } from '@/services/Sfx';

const BottomTab = createBottomTabNavigator();


const BottomTabNavigation = () => {
  const colors = useConfigColors();
  const { t } = useTranslation();

  const tabs = [
    { icon: SvgHome, screen: SCREENS.Home, component: Home, name: 'home', color: colors?.yellow400 },
    { icon: SvgStar, screen: SCREENS.StarJar, component: StarJar, name: 'star-jar', color: colors?.yellow400 },
  ];

  return (
    <BottomTab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarInactiveTintColor: colors?.contentSecondary,
        tabBarActiveTintColor: colors?.primaryA,
        tabBarStyle: {
          // height: 70,
          // paddingBottom: 10,
          paddingVertical: 16,
          // borderTopLeftRadius: 16,
          // borderTopRightRadius: 16,
          borderTopWidth: 3,
          borderColor: colors?.gray200,
          backgroundColor: colors?.white,
        },
      }}>
      {tabs.map((tab) => {
        return (
          <BottomTab.Screen
            key={tab.screen.name}
            name={tab.screen.name}
            component={tab.component}
            options={{
              title: tab.screen.title,
              tabBarLabel: '',
              tabBarStyle: { display: 'none' },
              tabBarIcon: ({ focused }) => {
                return (
                  <View
                    style={[
                      styles.iconWrap,
                      focused && styles.iconWrapActive,
                    ]}
                  >
                    <tab.icon
                      zIndex={1000}
                      width={28}
                      height={28}
                      fill={tab.color}
                    />
                  </View>
                )
              },
            }}
            listeners={{
              tabPress: () => {
                playButton();
              },
            }}
          />
        )
      })}
    </BottomTab.Navigator>
  );
};

const styles = StyleSheet.create({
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
