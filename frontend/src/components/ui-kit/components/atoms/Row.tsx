import React, { createContext, useMemo } from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { isNativeApp, parseGutterValue } from "../../utils";

export interface RowProps extends Omit<ViewProps, "style"> {
  justifyContent?: "center" | "space-between",
  alignItems?: "center" | "flex-start",
  verticalGutter?: string,
  horizontalGutter?: string,
  [key: string]: any;
}

export const RowContext = createContext<{
  verticalGutter?: string,
  horizontalGutter?: string,
}>({});

const Row = (props: RowProps) => {
  const {
    children,
    justifyContent,
    alignItems,
    verticalGutter,
    horizontalGutter,
    ...reactNativeProps
  } = props;
  delete reactNativeProps.style;

  const style = useMemo(() => [
    styles.row,
    {
      zIndex: isNativeApp ? undefined : "unset" as any,
      justifyContent,
      alignItems,
      marginLeft: horizontalGutter ? -Number(parseGutterValue(horizontalGutter)) : undefined,
      marginBottom: verticalGutter ? -Number(parseGutterValue(verticalGutter)) : undefined,
    },
  ], [alignItems, justifyContent, horizontalGutter, verticalGutter]);

  return (
    <View style={style} {...reactNativeProps}>
      <RowContext.Provider value={{ verticalGutter, horizontalGutter }}>
        {children}
      </RowContext.Provider>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
});

export default Row;
