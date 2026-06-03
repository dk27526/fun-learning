
import React, { useEffect, useMemo } from 'react';
import Navigation from './src/navigation/Navigation';
import { Platform, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ConfigProvider, DEFAULT_BOTTOM_SHEET_CONFIGS, DEFAULT_DROPDOWN_CONFIGS, DEFAULT_INPUT_CONFIGS, DEFAULT_TEXT_AREA_CONFIGS, Inform, ThemeProvider } from './src/components/ui-kit';
import { I18nProvider } from './src/i18n/context';
import { getDeviceIdAsync } from '@/services/DeviceService';
import { useCommonStore } from '@/stores/Common';
import { DARK_MODE_COLORS, LIGHT_MODE_COLORS } from '@/utils/Colors';
import * as WebBrowser from 'expo-web-browser';
import { useUserStore } from '@/stores/User';

// require("./firebaseConfig");

if (Platform.OS === "web") {
  require("./styles.css");
} else {
  WebBrowser.maybeCompleteAuthSession()
  window.addEventListener = () => { };
  window.removeEventListener = () => { };
}

if (__DEV__) {
	require("./ReactotronConfig");
}

const toolBarHeight = Platform.select({
  ios: 46,
  android: StatusBar.currentHeight || 20,
  default: 10,
})

function App() {
  const { darkMode } = useCommonStore();
  const { userInfo } = useUserStore();

  // if (!appReady) {
  // 	return (
  // 		<ImageBackground
  // 			source={require('./src/assets/png/splash.png')}
  // 			style={styles.loadingContainer}
  // 		>
  // 			<ActivityIndicator size="large" color={GetColors().WHITE} />
  // 		</ImageBackground>
  // 	);
  // }

  useEffect(() => {
    getDeviceIdAsync();
    // initializeSubscription();
  }, []);

  useEffect(() => {
    if (userInfo?.id) {
      // SubscriptionService.setAppUserId(userInfo?.id);
    }
  }, [userInfo?.id]);

  const colorConfigs = useMemo(() => {
    if (darkMode) return DARK_MODE_COLORS;
    return LIGHT_MODE_COLORS;
  }, [darkMode]);

  const inputConfigs = useMemo(() => {
    if (darkMode) return {
      ...DEFAULT_INPUT_CONFIGS,
      borderWidth: 0,
    };
    return DEFAULT_INPUT_CONFIGS;
  }, [darkMode]);

  const textAreaConfigs = useMemo(() => {
    if (darkMode) return {
      ...DEFAULT_TEXT_AREA_CONFIGS,
      borderWidth: 0,
    };
    return DEFAULT_TEXT_AREA_CONFIGS;
  }, [darkMode]);

  const dropdownConfigs = useMemo(() => {
    if (darkMode) return {
      ...DEFAULT_DROPDOWN_CONFIGS,
      borderWidth: 0,
    };
    return DEFAULT_DROPDOWN_CONFIGS;
  }, [darkMode]);
  const bottomSheetConfigs = useMemo(() => {
    if (darkMode) return {
      ...DEFAULT_BOTTOM_SHEET_CONFIGS,
    };
    return DEFAULT_BOTTOM_SHEET_CONFIGS;
  }, [darkMode]);

  const appContent = useMemo(() => (
    <I18nProvider>
      <ConfigProvider
        colors={colorConfigs}
        input={inputConfigs}
        textArea={textAreaConfigs}
        dropdown={dropdownConfigs}
        bottomSheet={bottomSheetConfigs}
      >
        <ThemeProvider>
          <Inform
            offset={toolBarHeight}
            position={'top-center'}
          />
          <Navigation />
        </ThemeProvider>
      </ConfigProvider>
    </I18nProvider>
  ), [colorConfigs, inputConfigs, textAreaConfigs, dropdownConfigs, toolBarHeight, bottomSheetConfigs]);

  if (Platform.OS === 'web') {
    return (
      <View style={styles.webOuterContainer}>
        <View style={styles.webContainer}>
          {appContent}
        </View>
      </View>
    );
  }

  return <SafeAreaProvider>{appContent}</SafeAreaProvider>;
}

const styles = StyleSheet.create({
  webOuterContainer: {
    flex: 1,
    backgroundColor: '#000000',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  webContainer: {
    width: '100%',
    maxWidth: 600,
    height: '100%',
    backgroundColor: '#000000',
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '101%',
  },
});
export default App;
