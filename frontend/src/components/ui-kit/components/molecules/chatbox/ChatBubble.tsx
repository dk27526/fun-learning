import React, { memo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Box, RText, Space } from "../../atoms";
import { COLOR_NAMES, ColorNameType } from "ui-kit/configs";
import moment from "moment";
import ImageItem from "./ImageItem";
import { useConfigChatBox } from "../../provider";
import { AttachmentItem } from "./types";
import { useSmScreen } from "ui-kit/hooks";
import SelectableMessage from "./SelectableMessage";

export interface ChatBubbleProps {
  message?: string;
  timestamp?: number;
  alignItems?: "flex-end" | "flex-start";
  backgroundColor?: ColorNameType;
  onPressAttachment?: (item: AttachmentItem) => void;
  attachment?: AttachmentItem;
  isMine?: boolean;
  imageWidth?: number;
  onLongPressMessage?: () => void;
}

const ChatBubble = (props: ChatBubbleProps) => {
  const configs = useConfigChatBox();
  const isSmScreen = useSmScreen();
  const {
    message,
    alignItems,
    backgroundColor,
    timestamp,
    attachment,
    onLongPressMessage,
  } = props;

  return (
    <View style={[styles.container, { alignItems }]}>
      <View style={!props.isMine ? styles.mainContent : undefined}>
        {attachment?.url ? (
          <ImageItem
            url={attachment?.url}
            backgroundColor={backgroundColor || COLOR_NAMES.black25}
            imageWidth={props.imageWidth}
            onPress={() => props.onPressAttachment?.(attachment)}
            onLongPress={onLongPressMessage}
          />
        ) : (
          <Pressable onLongPress={onLongPressMessage}>
            <Box
              paddingVertical="3x"
              paddingHorizontal="4x"
              backgroundColor={backgroundColor || COLOR_NAMES.black25}
            >
              {onLongPressMessage ? (
                <RText
                  type={isSmScreen ? "l2" : "l3"}
                  color={configs.messageLabelColor}
                >
                  {message}
                </RText>
              ) : (
                <SelectableMessage textMessage={message} />
              )}
            </Box>
          </Pressable>
        )}
        <Space size="1x" />
        <RText type={isSmScreen ? "l3" : "l4"} color={configs.timeLabelColor}>
          {moment(timestamp).format("HH:mm")}
        </RText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mainContent: {
    marginLeft: 8,
  },
});

export default memo(ChatBubble);
