import { Box, Icon, RText, RView, Space } from "ui-kit/components/atoms";
import moment, { Moment } from "moment";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { chunkDaysArrayBetween } from "ui-kit/utils";
import DateCell from "./DateCell";
import { Pressable, StyleSheet, View } from "react-native";
import { COLOR_NAMES } from "ui-kit/configs";
import { isArray } from "lodash";

const WEEK_DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export interface DatePickerProps {
  isRange?: boolean;
  value?: Moment | Moment[];
  onChange?: (dates: Moment | Moment[]) => void;
  initialMonth?: Moment;
  dayLabels?: string[];
  testID?: string;
  eventDates?: Moment[];
}

const DatePicker = (props: DatePickerProps) => {
  const {
    isRange,
    dayLabels = WEEK_DAYS,
    onChange,
    testID,
    value,
    initialMonth,
    eventDates = []
  } = props;
  const [currentMonth, setCurrentMonth] = useState(initialMonth?.isValid?.() ? initialMonth : moment());
  const [selectedDates, setSelectedDates] = useState<Moment[]>([]);
  useEffect(() => {
    if (!value) {
      setSelectedDates([]);
    } else {
      setSelectedDates(isArray(value) ? value : [value]);
    }
  }, [value]);

  const onSelectDate = useCallback((date: Moment) => {
    if (!isRange) {
      setSelectedDates([date]);
      onChange?.(date);
      return;
    }
    let dates = [...selectedDates];
    if (dates?.length < 2) {
      dates.push(date);
      dates = dates.sort((a, b) => a.unix() - b.unix());
    } else {
      dates = [date];
    }
    setSelectedDates(dates);
    onChange?.(dates);
  }, [isRange, selectedDates, onChange]);

  const onPressPrevious = useCallback(() => {
    setCurrentMonth((value) => value.clone().subtract(1, "month"));
  }, []);

  const onPressNext = useCallback(() => {
    setCurrentMonth((value) => value.clone().add(1, "month"));
  }, []);

  const daysPage = useMemo(() => {
    return chunkDaysArrayBetween(
      currentMonth.clone().startOf("month"),
      currentMonth.clone().endOf("month"),
    );
  }, [currentMonth]);

  return (
    <Box testID={testID} padding="4x" borderWidth={1} backgroundColor={COLOR_NAMES.backgroundLight}>
      <RView flexDirection="row">
        <Pressable onPress={onPressPrevious}>
          <Box padding="2x">
            <Icon
              name="chevron-left"
              size={20}
              color="gray"
            />
          </Box>
        </Pressable>
        <RView flex={1} alignItems="center" justifyContent="center">
          <RText type="l2" fontWeight="semibold">{currentMonth.format("MMMM YYYY")}</RText>
        </RView>
        <Pressable onPress={onPressNext}>
          <Box padding="2x">
            <Icon
              name="chevron-right"
              size={20}
              color="gray"
            />
          </Box>
        </Pressable>
      </RView>
      <Space size="3x" />
      <RView flexDirection="row">
        {dayLabels.map(i => (
          <View key={i} style={styles.weekDay}>
            <RText type="l3" fontWeight="medium">{i}</RText>
          </View>
        ))}
      </RView>
      {daysPage.map((week, i) => (
        <RView key={`week${i}`}>
          <Space size="1x" />
          <RView flexDirection="row">
            {week.map((date, j) => {
              return (
                <DateCell
                  key={`date${i}${j}`}
                  date={date}
                  selectedDates={selectedDates}
                  currentMonth={currentMonth}
                  onPress={onSelectDate}
                  eventDates={eventDates}
                />
              );
            })}
          </RView>
        </RView>
      ))}
    </Box>
  );
};

const styles = StyleSheet.create({
  weekDay: {
    flex: 1,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  }
});

export default DatePicker;
