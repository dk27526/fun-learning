import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Text, Platform, AppState, useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as ScreenObjects from '../screens';
import ScreensInfo from '../screens/info';
import BottomTabNavigation from './BottomTabNavigation';
import { useCommonStore } from '@/stores/Common';
import { checkUpdate } from '@/services/AppUpdateService';

// specify all navigation here
const Stack = Platform.OS === 'web' ? createStackNavigator() : createNativeStackNavigator();

interface IScreenObj {
  [key: string]: string,
}

const Navigation = () => {
  const { darkMode, setDarkMode } = useCommonStore();
  // const colorScheme = useColorScheme();
  const appState = useRef(AppState.currentState);
  const [appReady, setAppReady] = useState(false);

  const bootstrap = async () => {
    try {
      await Promise.race([
        checkUpdate(),
        new Promise(resolve => setTimeout(resolve, 5000))
      ]);
    } catch (error) {
      console.log('checkUpdate error', error);
    }
    setAppReady(true);
  }

  useEffect(() => {
    bootstrap();
  }, []);

  const { linking, screenArr } = (() => {
    const screenUrls: IScreenObj = {};
    const screenArr: any = [];
    const TAB_SCREENS = new Set(['Home', 'Profiles']);

    useEffect(() => {
      const subscriptionAppState = AppState.addEventListener('change', nextAppState => {
        if (
          appState.current.match(/inactive|background/) &&
          nextAppState === 'active'
        ) {
          checkUpdate();
        }
        appState.current = nextAppState;
      });
      return () => {
        subscriptionAppState.remove();
      }
    }, []);

    // useEffect(() => {
    //   if (darkMode === undefined) {
    //     setDarkMode(colorScheme === 'dark');
    //   }
    // }, [colorScheme, darkMode]);

    Object.keys(ScreenObjects).forEach((screenName: string) => {
      // @ts-ignore
      const screenObj = ScreenObjects[screenName];
      const screenInfo = ScreensInfo[screenName];
      if (!screenInfo || !screenObj) return;
      if (TAB_SCREENS.has(screenName)) return;
      // @ts-ignore
      screenArr.push({ name: screenName, component: screenObj, title: screenInfo.title });
      if (!screenUrls[screenName]) {
        // @ts-ignore
        screenUrls[screenName] = screenInfo.path;
      }
    });
    return {
      linking: screenUrls,
      screenArr,
    };
  })();

  const screenStacks = useMemo(() => {
    return screenArr.map((val: any, i: number) => (
      <Stack.Screen key={'screen-' + val.name + i} name={val.name} component={val.component} options={{ title: val.title }} />
    ));
  }, [screenArr]);

  if (!appReady) {
    return null;
  }

  return (
    <NavigationContainer
      linking={{ config: { screens: linking }, prefixes: [] }}
      documentTitle={{
        formatter: (options: any) => options.title || options.name,
      }}
      fallback={<Text>Loading...</Text>}
    >
      <Stack.Navigator initialRouteName={'Tabs'} screenOptions={{ header: () => null }}>
        <Stack.Screen name="Tabs" component={BottomTabNavigation} />
        {screenStacks}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
