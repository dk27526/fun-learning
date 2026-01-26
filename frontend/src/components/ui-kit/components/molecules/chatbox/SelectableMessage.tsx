import React, { useRef, useCallback } from "react";
import { RText } from "ui-kit/components/atoms";
import { useConfigChatBox } from "ui-kit/components/provider";
import { COLORS } from "ui-kit/configs";
import { useSmScreen } from "ui-kit/hooks";
import { TextInput, Platform, StyleSheet } from "react-native";

interface SelectableMessageProps {
  textMessage?: string;
}

const SelectableMessage = (props: SelectableMessageProps) => {
  const configs = useConfigChatBox();
  const isSmScreen = useSmScreen();
  const textInputRef = useRef<any>([]);

  const handleTouchEnd = useCallback(() => {
    textInputRef?.current?.blur();
  }, []);

  const onRef = useCallback((el: any) => {
    textInputRef.current = el;
  }, []);

  return Platform.OS === "ios" ? (
    <TextInput
      style={styles.container}
      ref={onRef}
      cursorColor={COLORS.purple}
      selectionColor={COLORS.purple500}
      multiline
      editable={false}
      value={props.textMessage}
      scrollEnabled={false}
      onTouchEnd={handleTouchEnd}
    />
  ) : (
    <RText
      selectable={true}
      cursorColor={COLORS.purple}
      selectionColor={COLORS.purple300}
      type={isSmScreen ? "l2" : "l3"}
      color={configs.messageLabelColor}
    >
      {props.textMessage}
    </RText>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: -20, // fix extra top padding
  },
});

export default SelectableMessage;
