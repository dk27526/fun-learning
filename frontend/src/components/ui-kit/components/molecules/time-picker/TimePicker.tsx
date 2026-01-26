import { Box, RText, RView } from "ui-kit/components/atoms";
import moment, { Moment } from "moment";
import React, { useCallback, useEffect, useMemo } from "react";
import { COLOR_NAMES } from "ui-kit/configs";
import ScrollColumn from "./ScrollColumn";
import { createArrayFrom } from "ui-kit/utils";
import { StyleSheet, View } from "react-native";
import { BoxProps } from "ui-kit/components/atoms/Box";

export interface TimePickerProps extends BoxProps {
  value?: Moment;
  onChange?: (dates: Moment) => void;
  hideSecond?: boolean;
  fixedMinute?: string;
  labels: string[]; // [hours, minutes, seconds, periods]
}

const ITEM_HEIGHT = 40;

const TimePicker = (props: TimePickerProps) => {
  const {
    value = moment(),
    onChange,
    testID,
    labels,
    hideSecond,
    fixedMinute,
    ...restProps
  } = props;

  const { hour, minute, second, period } = useMemo(() => {
    const str = value?.locale("en").format("hh:mm:ss:A");
    const arr = str.split(":");

    return {
      hour: String(Number(arr[0])),
      minute: arr[1],
      second: arr[2],
      period: arr[3],
    };
  }, [value]);

  const hours = useMemo(() => {
    return createArrayFrom(1, 12);
  }, []);
  const minutes = useMemo(() => {
    return createArrayFrom(0, 59, 1, true);
  }, []);
  const seconds = useMemo(() => {
    return createArrayFrom(0, 59, 1, true);
  }, []);

  const onChangeHour = useCallback((h: string) => {
    const currentPeriod = value.format("A");
    let newHour = Number(h);
    if (currentPeriod === "PM" && Number(h) < 12) newHour = Number(h) + 12;
    onChange?.(value.clone().set("hour", newHour));
  }, [onChange, value]);

  const onChangeMin = useCallback((m: string) => {
    onChange?.(value.clone().set("minute", Number(m)));
  }, [onChange, value]);

  const onChangeSecond = useCallback((s: string) => {
    onChange?.(value.clone().set("second", Number(s)));
  }, [onChange, value]);

  const onChangePeriod = useCallback((p: string) => {
    const currentPeriod = value.locale("en").format("A");

    if (currentPeriod === "AM" && p === "PM") onChange?.(value.clone().add(12, "hour"));
    if (currentPeriod === "PM" && p === "AM") onChange?.(value.clone().subtract(12, "hour"));
  }, [onChange, value]);

  useEffect(() => {
    if (fixedMinute) onChangeMin(fixedMinute);
  }, [fixedMinute]);

  return (
    <Box
      testID={testID}
      paddingHorizontal="4x"
      paddingVertical="2x"
      borderWidth={1}
      backgroundColor={COLOR_NAMES.backgroundLight}
      flexDirection="row"
      {...restProps}
    >
      <RView flex={1}>
        <Box paddingVertical="2x" alignItems="center">
          <RText type="l4" color={COLOR_NAMES.contentSecondary}>{labels?.[0] || "Hours"}</RText>
        </Box>
        <View style={styles.scrollContainer}>
          <ScrollColumn type="hour" options={hours} value={hour} onChange={onChangeHour} testID="hour-picker" />
        </View>
      </RView>
      <View style={styles.dot}>
        <RText type="h6" fontWeight="medium">:</RText>
      </View>
      <RView flex={1}>
        <Box paddingVertical="2x" alignItems="center">
          <RText type="l4" color={COLOR_NAMES.contentSecondary}>{labels?.[1] || "Minutes"}</RText>
        </Box>
        {fixedMinute ?
          <View style={styles.scrollContainerCenter}>
            <RText fontWeight="medium" type="h6">{minute}</RText>
          </View>
          :
          <View style={styles.scrollContainer}>
            <ScrollColumn type="minute" options={minutes} value={minute} onChange={onChangeMin} testID="minute-picker" />
          </View>
        }
      </RView>
      {!hideSecond && (
        <>
          <View style={styles.dot}>
            <RText type="h6" fontWeight="medium">:</RText>
          </View>
          <RView flex={1}>
            <Box paddingVertical="2x" alignItems="center">
              <RText type="l4" color={COLOR_NAMES.contentSecondary}>{labels?.[2] || "Seconds"}</RText>
            </Box>
            <View style={styles.scrollContainer}>
              <ScrollColumn type="second" options={seconds} value={second} onChange={onChangeSecond} testID="second-picker" />
            </View>
          </RView>
        </>
      )}
      <RView flex={1}>
        <Box paddingVertical="2x" alignItems="center">
          <RText type="l4" color={COLOR_NAMES.contentSecondary}>{labels?.[3] || "Periods"}</RText>
        </Box>
        <View style={styles.scrollContainer}>
          <ScrollColumn type="period" options={["AM", "PM"]} value={period} onChange={onChangePeriod} testID="period-picker" />
        </View>
      </RView>
    </Box>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    height: ITEM_HEIGHT * 5,
  },
  scrollContainerCenter: {
    height: ITEM_HEIGHT * 5,
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    marginTop: ITEM_HEIGHT * 2 + 35,
    paddingHorizontal: 12,
  }
});

export default TimePicker;
