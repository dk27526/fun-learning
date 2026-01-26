import { Button, Icon, Input, InputProps, RView, Space, InputRef } from "ui-kit/components/atoms";
import { useConfigChatBox } from "ui-kit/components/provider";
import { useSmScreen } from "ui-kit/hooks";
import React, { useMemo, forwardRef } from "react";
import { StyleSheet, View } from "react-native";

export interface ChatInputProps {
  value?: string;
  onChange?: (val: string) => void;
  inputProps?: InputProps;
  placeholder?: string;
  onPressSubmit?: () => void;
  onPressGallery?: () => void;
  disableInput?: boolean;
  disableSendImage?: boolean;
  galleryBtnTestID?: string;
  submitBtnTestID?: string;
}

const ChatInput = forwardRef<InputRef, ChatInputProps>((props, ref) => {
  const configs = useConfigChatBox();
  const isSmScreen = useSmScreen();

  const submitButton = useMemo(() => {
    if (props.disableSendImage || props.value) {
      return (
        <Button
          size={isSmScreen ? "extra-large" : "medium"}
          testID={props.submitBtnTestID || "chatbox-send-btn"}
          title=""
          right={<Icon name="send" size={isSmScreen ? 28 : 24} color={configs.sendIconColor} />}
          backgroundColor={configs.inputButtonBgColor}
          onPress={props.onPressSubmit}
          disabled={Boolean(!props.value || props.disableInput)}
        />
      );
    }
    return (
      <Button
        size={isSmScreen ? "extra-large" : "medium"}
        testID={props.galleryBtnTestID || "chatbox-gallery-btn"}
        title=""
        right={<Icon name="gallery-outline" size={isSmScreen ? 28 : 24} color={configs.galleryIconColor} />}
        backgroundColor={configs.inputButtonBgColor}
        onPress={props.onPressGallery}
      />
    );
  }, [
    configs, isSmScreen, props.disableInput, props.disableSendImage, props.galleryBtnTestID,
    props.onPressGallery, props.onPressSubmit, props.submitBtnTestID, props.value,
  ]);

  return (
    <View style={styles.container}>
      <RView flex={1}>
        <Input
          ref={ref}
          value={props.value}
          onChangeText={props.onChange}
          placeholder={props.placeholder}
          size={isSmScreen ? "large" : "medium"}
          {...props.inputProps}
        />
      </RView>
      <Space size="3x" horizontal />
      {submitButton}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});

export default ChatInput;
