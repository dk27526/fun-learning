import { COLOR_NAMES } from "./Color";
import { UnderlineTabConfigType, UnderlineTabSizeName } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const UNDERLINE_TAB_VARIANTS = {
  small: {
    labelType: TYPO_VARIANT_NAMES.l3,
    tabPaddingVertical: 10,
  },
  medium: {
    labelType: TYPO_VARIANT_NAMES.l3,
    tabPaddingVertical: 12,
  },
  large: {
    labelType: TYPO_VARIANT_NAMES.l2,
    tabPaddingVertical: 12,
  }
};

export const UNDERLINE_TAB_SIZE_NAMES = {
  small: "small" as UnderlineTabSizeName,
  medium: "medium" as UnderlineTabSizeName,
  large: "large" as UnderlineTabSizeName,
};

export const DEFAULT_UNDERLINE_TAB_CONFIGS: UnderlineTabConfigType = {
  variants: UNDERLINE_TAB_VARIANTS,
  defaultSize: UNDERLINE_TAB_SIZE_NAMES.medium,
  tabSpacing: 20,
  activeColor: COLOR_NAMES.primaryA,
  inactiveColor: COLOR_NAMES.text600,
  borderBottomColor: COLOR_NAMES.gray300,
  disabledOpacity: 0.4,
  underlineThickness: 2,
};
