/* eslint-disable @typescript-eslint/ban-ts-comment */
import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useState } from "react";
import { map } from "lodash";

import { StyleProp, StyleSheet, View, ViewProps, ViewStyle } from "react-native";
import { secondToDDHHMM, secondToHHMMSS, secondToMMSS } from "../../utils/helpers";
import { useRefState, useInterval } from "../../hooks";
import RText, { RTextProps } from "./RText";
import Space from "./Space";
import { getHexColor, ColorNameType, CountdownTimerSizeName, COLOR_NAMES, CountdownTimerType } from "../../configs";
import { useConfigColors, useConfigCountdownTimer } from "../provider";
import RView from "./RView";

export interface CountdownTimerProps extends Omit<ViewProps, "style"> {
  time: number; // start time in seconds
  size?: CountdownTimerSizeName;
  type?: CountdownTimerType;
  textProps?: RTextProps;
  displayUnit?: boolean;
  backgroundColor?: ColorNameType;
  backgroundColors?: {
    dd?: ColorNameType;
    hh?: ColorNameType;
    mm?: ColorNameType;
    ss?: ColorNameType;
  };
  textColor?: ColorNameType;
  textColors?: {
    dd?: ColorNameType;
    hh?: ColorNameType;
    mm?: ColorNameType;
    ss?: ColorNameType;
    dots?: ColorNameType;
  }
  autoStart?: boolean; // default true, if false, we have to call method ref.current.start
  onTimeChange?(time: number): void;
  onEnd?(): void;
  isCountUp?: boolean;
  format?: "hh:mm:ss" | "mm:ss" | "dd:hh:mm";
  numsPerBox?: 1 | 2;
  // [key: string]: any;
}

export interface NumberBoxProps {
  backgroundColor?: ColorNameType;
  value?: string;
  size?: CountdownTimerSizeName;
  textColor?: ColorNameType;
  isSquare?: boolean;
}

export interface CountdownTimerRef {
  reset: (seconds?: number) => void;
  start: () => void;
  pause: () => void;
}

const DEFAULT_TIME = 30; // seconds

const NumberBox = (props: NumberBoxProps) => {
  const { backgroundColor, value, size, textColor, isSquare } = props;
  const configs = useConfigCountdownTimer();
  const colors = useConfigColors();
  const styleBySize = configs.sizes[size || "medium"];

  const boxStyle: StyleProp<ViewStyle> = useMemo(() => ([
    styles.middle,
    {
      borderRadius: styleBySize.itemBorderRadius,
      backgroundColor: getHexColor(colors, backgroundColor || configs.itemBackgroundColor),
      height: styleBySize.size,
    },
    isSquare ? {
      width: styleBySize.size,
    } : {
      paddingHorizontal: 8,
    }
  ]), [backgroundColor, colors, configs, styleBySize.size, isSquare, styleBySize.itemBorderRadius]);

  return (
    <View style={boxStyle}>
      <RText
        fontWeight={configs.itemTextFontWeight}
        type={styleBySize.textType}
        color={textColor}
      >
        {value || "0"}
      </RText>
    </View>
  );
};

const CountdownTimer = forwardRef<CountdownTimerRef, CountdownTimerProps>((props, ref) => {
  const {
    time,
    backgroundColor = COLOR_NAMES.orange600,
    backgroundColors,
    textColor = COLOR_NAMES.white,
    textColors = { dots: COLOR_NAMES.contentPrimary },
    format = "mm:ss",
    numsPerBox = 2,
    autoStart = true,
    onTimeChange,
    onEnd,
    isCountUp,
    size,
    type = "box",
    textProps,
    displayUnit = false,
    ...reactNativeProps
  } = props;
  // @ts-ignore
  delete reactNativeProps.style;
  const [currentFormat, setCurrentFormat] = useState(format);
  const configs = useConfigCountdownTimer();
  const styleBySize = configs.sizes[size || "medium"];

  const startAt = time ?? DEFAULT_TIME;
  const [timer, getTimerRefValue, setTimer] = useRefState(startAt);
  const [timing, setTiming] = useState(autoStart);

  useEffect(() => {
    setCurrentFormat(format);
  }, [format]);

  useInterval(() => {
    const newTimer = isCountUp
      ? getTimerRefValue() + 1
      : Math.max(getTimerRefValue() - 1, 0);
    setTimer(newTimer);
    onTimeChange?.(newTimer);
    if (newTimer === 0) {
      onEnd?.();
      setTiming(false);
      return;
    }
  }, timing ? 1000 : null);

  const reset = useCallback((seconds?: number) => {
    setTimer(seconds || startAt);
    setTiming(true);
  }, [setTimer, startAt]);

  const start = useCallback(() => {
    setTiming(true);
  }, []);

  const pause = useCallback(() => {
    setTiming(false);
  }, []);

  useImperativeHandle(ref, () => ({
    reset,
    start,
    pause,
  }));

  useEffect(() => {
    if (timer && currentFormat === "dd:hh:mm") {
      if (timer < 60 * 60 * 24) {
        setCurrentFormat("hh:mm:ss");
      }
    }
  }, [timer, currentFormat]);

  const displayComps = useMemo(() => {
    let str;
    if (currentFormat === "dd:hh:mm") {
      const { dd, hh, mm } = secondToDDHHMM(timer);
      str = `${dd}d:${hh}h:${mm}m`;
    } else if (currentFormat === "hh:mm:ss") {
      const { hh, mm, ss } = secondToHHMMSS(timer);
      str = displayUnit ? `${hh}h:${mm}m:${ss}s` : `${hh}:${mm}:${ss}`;
    } else {
      const { mm, ss } = secondToMMSS(timer);
      str = displayUnit ? `${mm}m:${ss}s` : `${mm}:${ss}`;
    }

    if (type === "text") {
      return str;
    }

    if (numsPerBox === 1) {
      return str.split("");
    }
    return str.split(/(:)/g);
  }, [displayUnit, currentFormat, numsPerBox, timer, type]);

  const getTextColor = useCallback((idx: number) => {
    if (!textColors) return textColor;
    let colors = [];
    if (currentFormat === "dd:hh:mm") {
      if (numsPerBox === 2) {
        colors = [textColors.dd, textColors.dots, textColors.hh, textColors.dots, textColors.mm];
      } else {
        colors = [textColors.dd, textColors.dd, textColors.dots, textColors.hh, textColors.hh, textColors.dots, textColors.mm, textColors.mm];
      }
    } else if (currentFormat === "hh:mm:ss") {
      if (numsPerBox === 2) {
        colors = [textColors.hh, textColors.dots, textColors.mm, textColors.dots, textColors.ss];
      } else {
        colors = [textColors.hh, textColors.hh, textColors.dots, textColors.mm, textColors.mm, textColors.dots, textColors.ss, textColors.ss];
      }
    } else {
      if (numsPerBox === 2) {
        colors = [textColors.mm, textColors.dots, textColors.ss];
      } else {
        colors = [textColors.mm, textColors.mm, textColors.dots, textColors.ss, textColors.ss];
      }
    }
    return colors[idx] || textColor;
  }, [textColors, textColor, numsPerBox, currentFormat]);

  const getBgColor = useCallback((idx: number) => {
    if (!backgroundColors) return backgroundColor;
    let colors = [];
    if (currentFormat === "dd:hh:mm") {
      if (numsPerBox === 2) {
        colors = [backgroundColors.dd, undefined, backgroundColors.hh, undefined, backgroundColors.mm];
      } else {
        colors = [backgroundColors.dd, backgroundColors.dd, undefined, backgroundColors.hh, backgroundColors.hh, undefined, backgroundColors.mm, backgroundColors.mm];
      }
    } else if (currentFormat === "hh:mm:ss") {
      if (numsPerBox === 2) {
        colors = [backgroundColors.hh, undefined, backgroundColors.mm, undefined, backgroundColors.ss];
      } else {
        colors = [backgroundColors.hh, backgroundColors.hh, undefined, backgroundColors.mm, backgroundColors.mm, undefined, backgroundColors.ss, backgroundColors.ss];
      }
    } else {
      if (numsPerBox === 2) {
        colors = [backgroundColors.mm, undefined, backgroundColors.ss];
      } else {
        colors = [backgroundColors.mm, backgroundColors.mm, undefined, backgroundColors.ss, backgroundColors.ss];
      }
    }
    return colors[idx] || backgroundColor;
  }, [backgroundColors, backgroundColor, currentFormat, numsPerBox]);

  if (type === "text") {
    return <RText {...textProps}>{displayComps}</RText>;
  }

  return (
    <View style={styles.container} {...reactNativeProps}>
      {map(displayComps, (v, idx) => {
        if (v === ":") {
          return (
            <RView key={`cd${idx}`} flexDirection="row" alignItems="center">
              <Space horizontal size={configs.itemSpacing} />
              <RText
                type={styleBySize.textType}
                fontWeight={configs.itemTextFontWeight}
                color={getTextColor(idx)}
              >:</RText>
            </RView>
          );
        }
        return (
          <RView key={`cd${idx}`} flexDirection="row" alignItems="center">
            {idx > 0 && <Space horizontal size={configs.itemSpacing} />}
            <NumberBox
              value={v}
              textColor={getTextColor(idx)}
              backgroundColor={getBgColor(idx)}
              size={size}
              isSquare={currentFormat !== "dd:hh:mm" && !displayUnit}
            />
          </RView>
        );
      })}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  timeBox: {
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  middle: {
    alignItems: "center",
    justifyContent: "center",
  }
});

export default CountdownTimer;
