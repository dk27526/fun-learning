import React, { forwardRef, useCallback, useImperativeHandle, useMemo, useRef, useState } from "react";
import { StyleSheet, FlatList, FlatListProps, TextInputProps, Platform } from "react-native";
import moment from "moment";
import ViewWithFooterAbsolute from "ui-kit/components/container/ViewWithFooterAbsolute";
import { ColorNameType, getHexColor } from "ui-kit/configs";
import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";
import { AttachmentItem, ChatMessageItem, ChatUserInfo, MessageAction } from "./types";
import { useConfigChatBox, useConfigColors } from "ui-kit/components/provider";
import { InputRef } from "ui-kit/components/atoms";

export interface ChatBoxProps {
  data: ChatMessageItem[];
  user: ChatUserInfo;
  onSubmit?: () => void;
  onPressLink?: (link?: string) => void;
  onPressSubmit?: (mess: string) => void;
  onPressGallery?: () => void;
  onPressAttachment?: (item: AttachmentItem) => void;
  flatListProps?: FlatListProps<ChatMessageItem>;
  backgroundColor?: ColorNameType;
  inputProps?: TextInputProps;
  imageWidth?: number;
  disableInput?: boolean;
  disableSendImage?: boolean;
  galleryBtnTestID?: string;
  submitBtnTestID?: string;
  // ViewWithFooterAbsolute props
  bottomInset?: number;
  avoidKeyboard?: boolean;
  getMessageActions?: (item: ChatMessageItem) => MessageAction[];
}

export interface ChatBoxRef {
  scrollToEnd: () => void;
  scrollToTop: () => void;
  clearChatInput: () => void;
}

const ChatBox = forwardRef<ChatBoxRef, ChatBoxProps>((props, ref) => {
  const {
    inputProps,
    disableInput,
    disableSendImage,
    submitBtnTestID,
    galleryBtnTestID,
    onPressGallery,
    onPressSubmit,
  } = props;

  const configs = useConfigChatBox();
  const colors = useConfigColors();
  const scrollRef = useRef<FlatList>(null);
  const inputRef = useRef<InputRef>(null);
  const [value, onChange] = useState("");

  useImperativeHandle(ref, () => ({
    scrollToEnd: () => scrollRef?.current?.scrollToEnd?.(),
    scrollToTop: () => scrollRef?.current?.scrollToOffset?.({ offset: 0 }),
    clearChatInput: () => {
      onChange("");
      if (Platform.OS === "ios") {
        setTimeout(() => inputRef?.current?.clear?.(), 5);
      }
    },
  }));

  const formatedData = useMemo(() => {
    const arr: ChatMessageItem[] = [];
    props.data.forEach((val, i) => {
      if (i === 0 || !moment(val.timestamp).isSame(moment(props.data[i - 1]?.timestamp), "date")) {
        arr.push({ type: "date", timestamp: val.timestamp });
      }
      arr.push(val);
    });
    return arr;
  }, [props.data]);

  const handleSubmit = useCallback(() => {
    onChange("");
    onPressSubmit?.(value);
  }, [value, onPressSubmit]);

  const renderItem = useCallback(({ item }: { item: ChatMessageItem }) => {
    return (
      <ChatMessage
        {...item}
        messageItem={item}
        isMine={props.user?.id === item.user?.id}
        onPressLink={props.onPressLink}
        imageWidth={props.imageWidth}
        messageActions={props.getMessageActions?.(item)}
        onPressAttachment={props.onPressAttachment}
      />
    );
  }, [props.user, props.onPressLink, props.imageWidth, props.onPressAttachment, props.getMessageActions]);

  const listStyle = useMemo(() => [
    styles.listMessage,
    {
      backgroundColor: props.backgroundColor ? getHexColor(colors, props.backgroundColor) : configs.backgroundColor,
    }
  ], [configs, colors, props.backgroundColor]);

  return (
    <ViewWithFooterAbsolute
      footerComponent={
        <ChatInput
          ref={inputRef}
          value={value}
          onChange={onChange}
          onPressSubmit={handleSubmit}
          onPressGallery={onPressGallery}
          inputProps={inputProps}
          disableSendImage={disableSendImage}
          disableInput={disableInput}
          galleryBtnTestID={galleryBtnTestID}
          submitBtnTestID={submitBtnTestID}
        />
      }
      scrollable={false}
      bottomInset={props.bottomInset}
      avoidKeyboard={props.avoidKeyboard}
    >
      <FlatList
        {...props.flatListProps}
        ref={scrollRef}
        style={listStyle}
        contentContainerStyle={styles.contentContainer}
        data={formatedData}
        keyExtractor={(item, index) => `mess${index}`}
        removeClippedSubviews={false}
        renderItem={renderItem}
      />
    </ViewWithFooterAbsolute>
  );
});

const styles = StyleSheet.create({
  listMessage: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 16,
  }
});

export default ChatBox;
