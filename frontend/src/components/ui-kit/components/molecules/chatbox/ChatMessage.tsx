import React, { memo, useCallback, useRef } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import moment from "moment";
import Avatar from "./Avatar";
import { AttachmentItem, ChatMessageItem, MessageAction } from "./types";
import { AlertSection, Box, Button, RText } from "ui-kit/components/atoms";
import ChatBubble from "./ChatBubble";
import { useConfigChatBox } from "ui-kit/components/provider";
import { useSmScreen } from "ui-kit/hooks";
import { COLOR_NAMES } from "ui-kit/configs";
import MessageActionModal from "./MessageActionModal";
export interface ChatMessageProps extends ChatMessageItem {
  isMine?: boolean;
  onPressLink?: (url?: string) => void;
  onPressAttachment?: (item: AttachmentItem) => void;
  imageWidth?: number;
  style?: ViewStyle;
  messageItem: ChatMessageItem;
  messageActions?: MessageAction[];
}

const ChatMessage = (props: ChatMessageProps) => {
  const {
    style,
    user,
    message,
    timestamp,
    isMine,
    type,
    action,
    onPressLink,
    attachment,
    imageWidth,
    systemMessageType = "info",
    messageItem,
    messageActions,
  } = props;
  const configs = useConfigChatBox();
  const isSmScreen = useSmScreen();
  const modalRef = useRef<any>(null);
  const hasMessageAction = messageActions && messageActions.length > 0;

  const handleLongPressMessage = useCallback(() => {
    modalRef.current?.open();
  }, []);

  if (type === "date") {
    return (
      <View style={styles.dateHeader}>
        <RText
          bold
          type={isSmScreen ? "l3" : "l4"}
        >
          {moment(timestamp).format(configs.dateLabelFormat)}
        </RText>
      </View>
    );
  }
  if (type === "system") {
    return (
      <Box paddingBottom="4x">
        <AlertSection
          content={message}
          type={systemMessageType}
          hideCloseBtn
          size={isSmScreen ? "medium" : "small"}
          ctaBtn={action?.label ?
            <Button
              type="light"
              title={action?.label}
              backgroundColor={COLOR_NAMES.white}
              size="small"
              onPress={() => onPressLink?.(action?.url)}
              {...action?.buttonProps}
            />
          : undefined}
        />
      </Box>
    );
  }
  return (
    <View style={[styles.container, style, { flexDirection: isMine ? "row-reverse" : "row" }]}>
      {Boolean(user) && !isMine && (
        <Avatar
          name={user?.name}
          url={user?.avatar}
          backgroundColor={user?.avatarBgColor || configs.avatarBgColor}
        />
      )}
      <ChatBubble
        message={message}
        timestamp={timestamp}
        backgroundColor={isMine ? configs.myMessageBgColor : configs.otherMessageBgColor}
        alignItems={isMine ? "flex-end" : "flex-start"}
        attachment={attachment}
        onPressAttachment={props.onPressAttachment}
        imageWidth={imageWidth}
        onLongPressMessage={hasMessageAction ? handleLongPressMessage : undefined}
      />
      {hasMessageAction && (
        <MessageActionModal
          messageItem={messageItem}
          user={user}
          isMine={isMine}
          modalRef={modalRef}
          actions={messageActions}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginBottom: 16,
  },
  dateHeader: {
    alignItems: "center",
    paddingBottom: 16,
    paddingTop: 12,
  },
});

export default memo(ChatMessage);
