import React, { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Box, Button, Input, InputProps, RText, RView, Space } from "ui-kit/components/atoms";
import { View } from "react-native";
import { Moment } from "moment";
import { isNativeApp } from "ui-kit/utils";
import { BottomSheet, BottomSheetProps } from "../bottom-sheet";
import Popover from "../dropdown/Popover";
import DatePicker, { DatePickerProps } from "./DatePicker";
import { COLOR_NAMES } from "ui-kit/configs";
import { isArray } from "lodash";

export interface DatePickerInputProps extends DatePickerProps {
  testID?: string;
  label?: string;
  cancelText: string;
  confirmText: string;
  description?: string;
  useModal?: boolean;
  onClose?: () => void;
  onSelect?: (dates: Moment | Moment[]) => void;
  inputProps?: InputProps;
  bottomSheetProps?: BottomSheetProps;
}

interface WrapperProps {
  bottomSheetProps?: BottomSheetProps;
  description?: string;
  cancelText: string;
  confirmText: string;
  children?: any;
  useModal?: boolean;
  onClose?: () => void;
  onCancel?: () => void;
  onConfirm?: () => void;
}

const PopupWrapper = forwardRef((props: WrapperProps, ref) => {
  const { bottomSheetProps, children, onClose, cancelText, confirmText, description, onCancel, onConfirm, useModal } = props;

  return (isNativeApp || useModal) ? (
    <BottomSheet
      ref={ref}
      title="Select date"
      {...bottomSheetProps}
      onClose={onClose}
    >
      <Box paddingVertical="4x" paddingHorizontal="3x">
        {!!description &&
          <>
            <RText type="l2" color={COLOR_NAMES.contentSecondary}>{description}</RText>
            <Space size="3x" />
          </>
        }
        {children}
      </Box>
      <Box padding="3x" flexDirection="row">
        <RView flex={1}>
          <Button size="large" title={cancelText || "Cancel"} type="light" fullWidth onPress={onCancel} />
        </RView>
        <Space horizontal size="3x" />
        <RView flex={1}>
          <Button size="large" title={confirmText || "Confirm"} fullWidth onPress={onConfirm} />
        </RView>
      </Box>
    </BottomSheet>
  ) : (
    <Popover
      ref={ref}
      onClose={onClose}
      borderRadius="2x"
    >
      {children}
    </Popover>
  );
});

const DatePickerInput = (props: DatePickerInputProps) => {
  const {
    inputProps,
    label,
    cancelText,
    confirmText,
    bottomSheetProps,
    onClose,
    testID,
    value,
    useModal,
    onChange,
    onSelect,
    description,
    ...restProps
  } = props;
  const bottomSheetRef = useRef<any>(null);

  const [selectedDates, setSelectedDates] = useState<Moment[]>([]);

  useEffect(() => {
    if (!value) {
      setSelectedDates([]);
    } else {
      setSelectedDates(isArray(value) ? value : [value]);
    }
  }, [value]);

  const onPressInput = useCallback(() => {
    bottomSheetRef?.current?.open?.();
  }, []);

  const onCancel = useCallback(() => {
    bottomSheetRef.current?.close?.();
  }, []);

  const onConfirm = useCallback(() => {
    bottomSheetRef.current?.close?.();
    onChange?.(restProps.isRange ? selectedDates : selectedDates[0]);
  }, [selectedDates, onChange, restProps]);

  const onChangeDates = useCallback((dates: Moment | Moment[]) => {
    if (!isNativeApp) onChange?.(dates);
    onSelect?.(dates);
    setSelectedDates(isArray(dates) ? dates : [dates]);
  }, [onChange, onSelect]);

  const displayValue = useMemo(() => {
    if (!value) return "";
    if (!isArray(value)) return value.format("DD/MM/YYYY");
    return value.map(i => i.format("DD/MM/YYYY")).join(" - ");
  }, [value]);

  return (
    <View testID={testID}>
      <Input
        {...inputProps}
        label={label}
        value={displayValue}
        showMask
        onPressInput={onPressInput}
      />
      <PopupWrapper
        ref={bottomSheetRef}
        onClose={onClose}
        cancelText={cancelText}
        confirmText={confirmText}
        bottomSheetProps={bottomSheetProps}
        onCancel={onCancel}
        onConfirm={onConfirm}
        description={description}
        useModal={useModal}
      >
        <DatePicker
          value={selectedDates}
          onChange={onChangeDates}
          {...restProps}
        />
      </PopupWrapper>
    </View>
  );
};

export default DatePickerInput;
