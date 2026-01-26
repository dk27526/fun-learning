import { COLORS, COLOR_NAMES } from "./Color";
import { SegmentTabConfigType, SegmentTabSizeName } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const SEGMENT_TAB_VARIANTS = {
  small: {
    labelType: TYPO_VARIANT_NAMES.l4,
    itemPaddingHorizontal: 8,
    itemPaddingVertical: 4,
    itemRoundedPaddingHorizontal: 12,
    itemRoundedPaddingVertical: 8,
  },
  medium: {
    labelType: TYPO_VARIANT_NAMES.l3,
    itemPaddingHorizontal: 12,
    itemPaddingVertical: 4,
    itemRoundedPaddingHorizontal: 14,
    itemRoundedPaddingVertical: 8,
  },
  large: {
    labelType: TYPO_VARIANT_NAMES.l2,
    itemPaddingHorizontal: 12,
    itemPaddingVertical: 6,
    itemRoundedPaddingHorizontal: 18,
    itemRoundedPaddingVertical: 10,
  }
};

export const SEGMENT_TAB_SIZE_NAMES = {
  small: "small" as SegmentTabSizeName,
  medium: "medium" as SegmentTabSizeName,
  large: "large" as SegmentTabSizeName,
};

export const DEFAULT_SEGMENT_TAB_CONFIGS: SegmentTabConfigType = {
  variants: SEGMENT_TAB_VARIANTS,
  defaultSize: SEGMENT_TAB_SIZE_NAMES.medium,
  containerBackgroundColor: COLOR_NAMES.gray50,
  innerBackgroundColor: COLOR_NAMES.white,
  activeTextColor: COLOR_NAMES.primaryA,
  textColor: COLOR_NAMES.contentSecondary,
  shadowColor: COLORS.black,
  containerBorderRadius: 8,
  tabBorderRadius: 6,
  containerRoundedBorderRadius: 99,
  tabRoundedBorderColor: COLOR_NAMES.black200,
};
