import React, { ReactElement, useEffect } from 'react';
import { Platform, SafeAreaView, StatusBar, StyleSheet, View, ViewStyle } from 'react-native';
import { useConfigColors } from './ui-kit';
import { useCommonStore } from '@/stores/Common';

interface Props {
  children?: ReactElement | ReactElement[];
  withSafeView?: boolean;
  style?: ViewStyle;
  withAuthen?: boolean;
}

const ScreenContainer = (props: Props) => {
  const { withSafeView = true } = props;
  const colors = useConfigColors();
  const { darkMode } = useCommonStore();

  useEffect(() => {
    if (darkMode) {
      StatusBar.setBarStyle('light-content', true);
      if (Platform.OS === "android") {
        StatusBar.setBackgroundColor("black");
        StatusBar.setTranslucent(false);
      }
    } else {
      StatusBar.setBarStyle('dark-content', true);
      if (Platform.OS === "android") {
        StatusBar.setBackgroundColor("white");
        StatusBar.setTranslucent(false);
      }
    }
  }, [darkMode]);

  const Wrapper = withSafeView ? SafeAreaView : View;

  return (
    <Wrapper style={[styles.container, props.style, { backgroundColor: colors.backgroundLight }]}>
      {props.children}
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});


export default ScreenContainer;
