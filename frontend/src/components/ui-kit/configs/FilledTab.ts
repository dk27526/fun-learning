import { COLOR_NAMES } from "./Color";
import { FilledTabConfigType } from "./types";

export const DEFAULT_FILLED_TAB_CONFIGS: FilledTabConfigType = {
  activeTabBackgroundColor: COLOR_NAMES.purple50,
  inactiveTabBackgroundColor: COLOR_NAMES.white,
  activeTabBorderColor: COLOR_NAMES.gray100,
  inactiveTabBorderColor: COLOR_NAMES.gray100,
  activeTextColor: COLOR_NAMES.purple,
  inactiveTextColor: COLOR_NAMES.text600,
  spaceSize: "3x",
};
