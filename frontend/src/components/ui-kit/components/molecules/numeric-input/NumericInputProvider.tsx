import ViewWithFooterAbsolute, { FooterAbsoluteProps } from "../../container/ViewWithFooterAbsolute";
import React, {
  ReactElement, createContext, useState, useContext, useEffect,
} from "react";
import { Keyboard, StyleSheet, View } from "react-native";
import { isNativeApp } from "../../../utils";

interface Props extends Omit<FooterAbsoluteProps, "footerComponent"> {
  children: ReactElement | ReactElement[];
}

interface NumericInputContextProps {
  setQuickActions?: (content?: ReactElement) => void;
  setQuickActionsReady?: (val: boolean) => void,
}

export const NumericInputContext = createContext<NumericInputContextProps>({});

export const NumericInputProvider = (props: Props) => {
  const { children, ...restProps } = props;
  const [quickActions, setQuickActions] = useState<ReactElement | null>();
  const [quickActionsReady, setQuickActionsReady] = useState(false);

  useEffect(() => {
    if (!isNativeApp) return;

    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => {
        setQuickActionsReady(true);
      }
    );

    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => {
        setQuickActionsReady(false);
        setQuickActions(undefined);
      }
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  if (!isNativeApp) return children;

  return (
    <NumericInputContext.Provider
      value={{
        setQuickActions,
        setQuickActionsReady,
      }}
    >
      <ViewWithFooterAbsolute
        noDivider
        footerComponent={isNativeApp && quickActionsReady ? (
          quickActions
        ) : (
          <View style={styles.invisible} pointerEvents="none">
            {quickActions}
          </View>
        )}
        {...restProps}
      >
        {children}
      </ViewWithFooterAbsolute>
    </NumericInputContext.Provider>
  );
};

export const useNumericInputContext = () => {
  const values: NumericInputContextProps = useContext(NumericInputContext);
  return values;
};

const styles = StyleSheet.create({
  invisible: {
    opacity: 0,
  }
});
