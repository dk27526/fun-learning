import { COLOR_NAMES } from "./Color";
import { InlineSelectConfigType, InlineSelectItemSizeName } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const INLINE_SELECT_ITEM_SIZES = {
  small: {
    labelType: TYPO_VARIANT_NAMES.l3,
    paddingVertical: 8,
    paddingHorizontal: 14,
    cornerTagSize: 24,
    iconSpacing: "2x",
  },
  medium: {
    labelType: TYPO_VARIANT_NAMES.l3,
    paddingVertical: 10,
    paddingHorizontal: 16,
    cornerTagSize: 24,
    iconSpacing: "2x",
  },
  large: {
    labelType: TYPO_VARIANT_NAMES.l2,
    paddingVertical: 10,
    paddingHorizontal: 18,
    cornerTagSize: 24,
    iconSpacing: "2x",
  },
  "extra-large": {
    labelType: TYPO_VARIANT_NAMES.l2,
    paddingVertical: 12,
    paddingHorizontal: 20,
    cornerTagSize: 24,
    iconSpacing: "2x",
  },
  "ultra-large": {
    labelType: TYPO_VARIANT_NAMES.l1,
    paddingVertical: 16,
    paddingHorizontal: 28,
    cornerTagSize: 28,
    iconSpacing: "3x",
  },
};

export const INLINE_SELECT_ITEM_SIZE_NAMES = {
  small: "small" as InlineSelectItemSizeName,
  medium: "medium" as InlineSelectItemSizeName,
  large: "large" as InlineSelectItemSizeName,
  "extra-large": "extra-large" as InlineSelectItemSizeName,
  "ultra-large": "ultra-large" as InlineSelectItemSizeName,
};

export const DEFAULT_INLINE_SELECT_CONFIGS: InlineSelectConfigType = {
  sizes: INLINE_SELECT_ITEM_SIZES,
  itemSpacing: "3x",
  itemSize: INLINE_SELECT_ITEM_SIZE_NAMES.medium,
  itemBorderWidth: 1,
  itemBorderRadius: 8,
  itemAlign: "center",
  selectedColor: COLOR_NAMES.primaryA,
  selectedBackgroundColor: COLOR_NAMES.backgroundLight,
  unselectedBackgroundColor: COLOR_NAMES.backgroundLight2,
  unselectedBorderColor: COLOR_NAMES.borderColor,
};
