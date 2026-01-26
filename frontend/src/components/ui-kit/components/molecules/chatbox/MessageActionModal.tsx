import React, { useCallback } from "react";
import { ChatMessageItem, ChatUserInfo, MessageAction } from "./types";
import { Box, RText, RView, Space } from "ui-kit/components/atoms";
import { Modal } from "../modal";
import Avatar from "./Avatar";
import { useConfigChatBox } from "ui-kit/components/provider";
import SelectableMessage from "./SelectableMessage";
import ImageItem from "./ImageItem";
import { COLOR_NAMES, COLORS } from "ui-kit/configs";

const MessageActionModal = ({
  modalRef,
  messageItem,
  user,
  isMine,
  actions,
}: {
  messageItem: ChatMessageItem;
  user?: ChatUserInfo;
  isMine?: boolean;
  modalRef: any;
  actions?: MessageAction[];
}) => {
  const configs = useConfigChatBox();

  const handlePressAction = useCallback(
    (action: MessageAction) => {
      modalRef.current.close();
      action.onPress(messageItem);
    },
    [messageItem, modalRef]
  );

  return (
    <Modal
      ref={modalRef}
      backDropClosable
      backdropBackgroundColor={COLORS.backgroundDark}
      bodyBackgroundColor="transparent"
      type="empty"
    >
      <RView gap="3x">
        <Box flexDirection="row" gap="2x" alignItems="flex-start">
          {Boolean(user) && !isMine && (
            <Avatar
              name={user?.name}
              url={user?.avatar}
              backgroundColor={user?.avatarBgColor || configs.avatarBgColor}
            />
          )}
          <RView flex={0}>
            {messageItem.attachment?.url ? (
              <ImageItem
                url={messageItem.attachment?.url}
                backgroundColor={COLOR_NAMES.black25}
                imageWidth={200}
              />
            ) : (
              <Box
                justifyContent="flex-start"
                paddingHorizontal="3x"
                paddingVertical="4x"
                backgroundColor="white"
                maxWidth={230}
              >
                <SelectableMessage textMessage={messageItem.message} />
              </Box>
            )}
            <Space size="3x" />
            <RView gap="2x" flexDirection="row">
              {actions?.map((action) => (
                <Box
                  key={action.text}
                  justifyContent="center"
                  alignItems="center"
                  alignSelf="flex-start"
                  backgroundColor="white"
                  paddingHorizontal="3x"
                  paddingVertical="2x"
                  onPress={() => handlePressAction(action)}
                >
                  {Boolean(action.icon) && action.icon}
                  <RText type="l4" color="gray400">
                    {action.text}
                  </RText>
                </Box>
              ))}
            </RView>
          </RView>
        </Box>
      </RView>
    </Modal>
  );
};

export default MessageActionModal;
