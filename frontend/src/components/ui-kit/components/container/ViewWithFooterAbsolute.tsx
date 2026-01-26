import {
  Keyboard,
  SafeAreaView,
  ScrollView,
  ScrollViewProps,
  StyleSheet,
  View,
  ViewProps,
  KeyboardEvent,
} from "react-native";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useConfigColors } from "../provider";

export type FooterAbsoluteProps = {
  footerComponent: React.ReactNode;
  refreshControl?: React.ReactElement;
  contentContainerProps?: Omit<ViewProps | ScrollViewProps, "style">;
  footerContainerProps?: Omit<ViewProps, "style">;
  scrollable?: boolean;
  noDivider?: boolean;
  bottomInset?: number;
  avoidKeyboard?: boolean;
  keyboardExtraHeight?: number;
} & Pick<ViewProps, "children">;

const ViewWithFooterAbsolute = (props: FooterAbsoluteProps) => {
  const {
    footerComponent,
    children,
    scrollable = true,
    contentContainerProps,
    footerContainerProps,
    noDivider,
    bottomInset = 0,
    avoidKeyboard,
    refreshControl,
    keyboardExtraHeight = 0,
  } = props;
  const [avoidKeyboardHeight, setAvoidKeyboardHeight] = useState(bottomInset);
  const colors = useConfigColors();
  const WrapComp = scrollable ? ScrollView : View;
  const dividerStyle = useMemo(() => [
    styles.divider,
    {
      backgroundColor: colors?.gray100,
    }
  ], [colors]);

  const onShowKeyboard = useCallback((e: KeyboardEvent) => {
    setAvoidKeyboardHeight(e.endCoordinates.height);
  }, []);

  const onHideKeyboard = useCallback(() => {
    setAvoidKeyboardHeight(bottomInset);
  }, [bottomInset]);

  useEffect(() => {
    if (!avoidKeyboard) return;
    const showSubscription = Keyboard.addListener("keyboardDidShow", onShowKeyboard);
    const hideSubscription = Keyboard.addListener("keyboardWillHide", onHideKeyboard);
    const hideSubscriptionAndroid = Keyboard.addListener("keyboardDidHide", onHideKeyboard);

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
      hideSubscriptionAndroid.remove();
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <WrapComp
        {...contentContainerProps}
        refreshControl={scrollable ? refreshControl : undefined}
        style={styles.container}
      >
        {children}
      </WrapComp>
      <View
        {...footerContainerProps}
        style={styles.footerContainer}
      >
        {!noDivider && <View style={dividerStyle} />}
        {footerComponent}
        <View style={{ height: avoidKeyboardHeight + keyboardExtraHeight }} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  footerContainer: {
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },
  divider: {
    width: "100%",
    height: 1,
  },
});

export default ViewWithFooterAbsolute;
