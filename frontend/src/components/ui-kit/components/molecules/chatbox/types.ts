import { ButtonProps } from "ui-kit/components/atoms";
import { ColorNameType } from "ui-kit/configs";
import { ReactElement } from "react";

export interface ChatUserInfo {
  id: string;
  name?: string;
  avatar?: string;
  avatarBgColor?: ColorNameType;
  [key: string]: any;
}

export type ChatMessageItem = {
  messageId?: string;
  user?: ChatUserInfo;
  message?: string;
  timestamp: number; // timestamp in ms (moment.valueOf())
  type?: "user" | "system" | "attachment" | string;
  systemMessageType?: "warning" | "info" | "danger" | "success";
  action?: {
    label: string;
    url: string;
    buttonProps?: ButtonProps;
  };
  attachment?: AttachmentItem;
}

export type AttachmentItem = {
  type: "photo",
  url: string,
  [key: string]: any,
}

export type MessageAction = {
  text: string;
  icon?: ReactElement;
  onPress: (messageItem: ChatMessageItem) => void;
}
