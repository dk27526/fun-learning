import { COLOR_NAMES } from "./Color";
import { ChatBoxConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const DEFAULT_CHATBOX_CONFIGS: ChatBoxConfigType = {
  backgroundColor: COLOR_NAMES.white,
  inputButtonBgColor: COLOR_NAMES.purple50,
  sendIconColor: COLOR_NAMES.purple,
  galleryIconColor: COLOR_NAMES.purple,
  dateLabelFormat: "DD/MM/YYYY",
  avatarBgColor: COLOR_NAMES.gray,
  avatarLabelType: TYPO_VARIANT_NAMES.l2,
  avatarLabelColor: COLOR_NAMES.white,
  myMessageBgColor: COLOR_NAMES.blue50,
  otherMessageBgColor: COLOR_NAMES.black25,
  messageLabelColor: COLOR_NAMES.black,
  timeLabelColor: COLOR_NAMES.contentSecondary,
};
