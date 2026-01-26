import { COLOR_NAMES } from "./Color";
import { TabsConfigType, TabSizeName } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const TAB_VARIANTS = {
  small: {
    labelType: TYPO_VARIANT_NAMES.l3,
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  medium: {
    labelType: TYPO_VARIANT_NAMES.l2,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  large: {
    labelType: TYPO_VARIANT_NAMES.l1,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  "extra-large": {
    labelType: TYPO_VARIANT_NAMES.h6,
    paddingVertical: 12,
    paddingHorizontal: 12,
  }
};

export const TAB_SIZE_NAMES = {
  small: "small" as TabSizeName,
  medium: "medium" as TabSizeName,
  large: "large" as TabSizeName,
  "extra-large": "extra-large" as TabSizeName,
};

export const DEFAULT_TABS_CONFIGS: TabsConfigType = {
  variants: TAB_VARIANTS,
  defaultSize: TAB_SIZE_NAMES.medium,
  borderRadius: 8,
  activeBackgroundColor: COLOR_NAMES.purple50,
  activeLabelColor: COLOR_NAMES.purple,
  underlineColor: COLOR_NAMES.purple,
  inactiveLabelColor: COLOR_NAMES.contentSecondary,
  inactiveBackgroundColor: COLOR_NAMES.transparent,
  underlineThickness: 2,
  disabledOpacity: 0.4
};
