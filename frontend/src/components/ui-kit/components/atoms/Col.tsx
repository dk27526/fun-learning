import React, { useContext, useMemo } from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { isNativeApp } from "../../utils";
import { mapArrayToObject, parseGutterValue } from "../../utils/helpers";
import { RowContext } from "./Row";
import { useLgScreen, useMdScreen, useSmScreen, useXlScreen } from "../../hooks/useScreen";

export const OFFSET_VALUES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
export type OffsetValueType = number;

export const COL_VALUES = [true, "auto", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
export type ColValueType = number | boolean | "auto";

export interface ColProps extends Omit<ViewProps, "style"> {
  xs?: ColValueType;
  sm?: ColValueType;
  md?: ColValueType;
  lg?: ColValueType;
  xl?: ColValueType;
  offsetXs?: OffsetValueType;
  offsetSm?: OffsetValueType;
  offsetMd?: OffsetValueType;
  offsetLg?: OffsetValueType;
  offsetXl?: OffsetValueType;
  [key: string]: any;
}

const sizePercentage = (size: number) => `${size * 100 / 12}%`;

const Col = (props: ColProps) => {
  const {
    children,
    xs,
    sm,
    md,
    lg,
    xl,
    offsetXs,
    offsetSm,
    offsetMd,
    offsetLg,
    offsetXl,
    ...reactNativeProps
  } = props;
  delete reactNativeProps.style;
  const { verticalGutter, horizontalGutter } = useContext(RowContext);

  const isSmScreen = useSmScreen();
  const isMdScreen = useMdScreen();
  const isLgScreen = useLgScreen();
  const isXlScreen = useXlScreen();

  const sizeStyles = StyleSheet.create(
    mapArrayToObject(COL_VALUES, (size: any) => (
      {
        [size]: {
          flexGrow: size === true ? 1 : 0,
          flexBasis: size === true ? "0%" : "auto",
          width: size === "auto" ? "auto" : sizePercentage(size),
        },
      }
    )),
  );

  const offsetStyles = StyleSheet.create(
    mapArrayToObject(OFFSET_VALUES, (size: any) => ({ [String(size)]: { marginLeft: sizePercentage(size) } })),
  );

  const style = useMemo(() => [
    {
      zIndex: isNativeApp ? undefined : "unset" as any,
      marginBottom: parseGutterValue(verticalGutter),
      paddingLeft: parseGutterValue(horizontalGutter),
    },
    sizeStyles[String(xs)],
    offsetStyles[String(offsetXs)],
    isSmScreen && [
      sizeStyles[String(sm)],
      offsetStyles[String(offsetSm)],
    ],
    isMdScreen && [
      sizeStyles[String(md)],
      offsetStyles[String(offsetMd)],
    ],
    isLgScreen && [
      sizeStyles[String(lg)],
      offsetStyles[String(offsetLg)],
    ],
    isXlScreen && [
      sizeStyles[String(xl)],
      offsetStyles[String(offsetXl)],
    ],
  ], [
    offsetStyles, sizeStyles, verticalGutter, horizontalGutter,
    offsetXs, offsetSm, offsetMd, offsetLg, offsetXl,
    isSmScreen, isMdScreen, isLgScreen, isXlScreen,
    xs, sm, md, lg, xl,
  ]);

  return (
    <View style={style} {...reactNativeProps}>
      {children}
    </View>
  );
};

export default Col;
