import React, { forwardRef, useCallback, useMemo, useRef, useState } from "react";
import { Box, Button, Input, InputProps, RText, RView, Space } from "ui-kit/components/atoms";
import { StyleSheet, View } from "react-native";
import moment, { Moment } from "moment";
import { isNativeApp } from "ui-kit/utils";
import { BottomSheet, BottomSheetProps } from "../bottom-sheet";
import Popover from "../dropdown/Popover";
import TimePicker, { TimePickerProps } from "./TimePicker";
import { COLOR_NAMES } from "ui-kit/configs";

export interface TimePickerInputProps extends TimePickerProps {
  testID?: string;
  label?: string;
  cancelText: string;
  confirmText: string;
  description?: string;
  useModal?: boolean;
  onClose?: () => void;
  onSelect?: (dates: Moment) => void;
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
  onOpen?: () => void;
  onCancel?: () => void;
  onConfirm?: () => void;
}

const PopupWrapper = forwardRef((props: WrapperProps, ref) => {
  const { bottomSheetProps, children, onClose, cancelText, confirmText, description, onCancel, onConfirm, useModal, onOpen } = props;

  return (isNativeApp || useModal) ? (
    <BottomSheet
      ref={ref}
      title="Select time"
      {...bottomSheetProps}
      onClose={onClose}
      onOpen={onOpen}
      disableGesture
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
      onOpen={onOpen}
      borderRadius="2x"
    >
      {children}
    </Popover>
  );
});

const TimePickerInput = (props: TimePickerInputProps) => {
  const {
    inputProps,
    label,
    cancelText,
    confirmText,
    bottomSheetProps,
    onClose: propOnClose,
    testID,
    value,
    useModal,
    onChange,
    onSelect,
    description,
    ...restProps
  } = props;
  const bottomSheetRef = useRef<any>();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTime, setSelectedTime] = useState<Moment>(value || moment());

  const onPressInput = useCallback(() => {
    if (isOpen) {
      bottomSheetRef?.current?.close?.();
    } else {
      bottomSheetRef?.current?.open?.();
    }
  }, [isOpen]);

  const onCancel = useCallback(() => {
    bottomSheetRef.current?.close?.();
    setIsOpen(false);
  }, []);

  const onConfirm = useCallback(() => {
    bottomSheetRef.current?.close?.();
    onChange?.(selectedTime);
    setIsOpen(false);
  }, [selectedTime, onChange]);

  const onChangeTime = useCallback((time: Moment) => {
    if (!isNativeApp) onChange?.(time);
    onSelect?.(time);
    setSelectedTime(time);
  }, [onChange, onSelect]);

  const onOpen = useCallback(() => {
    setIsOpen(true);
  }, []);

  const onClose = useCallback(() => {
    setIsOpen(false);
    propOnClose?.();
  }, [propOnClose]);

  const displayValue = useMemo(() => {
    if (!value) return "";
    return value.format("h:mm:ss A");
  }, [value]);

  return (
    <View style={styles.container} testID={testID}>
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
        onOpen={onOpen}
        cancelText={cancelText}
        confirmText={confirmText}
        bottomSheetProps={bottomSheetProps}
        onCancel={onCancel}
        onConfirm={onConfirm}
        useModal={useModal}
        description={description}
      >
        <TimePicker
          value={selectedTime}
          onChange={onChangeTime}
          {...restProps}
        />
      </PopupWrapper>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    zIndex: isNativeApp ? undefined : "unset" as any
  }
});

export default TimePickerInput;
