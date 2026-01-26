import { COLOR_NAMES } from "./Color";
import { TagConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const TAG_VARIANTS = {
  small: {
    height: 24,
    textType: TYPO_VARIANT_NAMES.l4,
    paddingHorizontal: 4,
    elementSpacing: "1x",
    closeIconSize: 12,
  },
  medium: {
    height: 28,
    textType: TYPO_VARIANT_NAMES.l3,
    paddingHorizontal: 8,
    elementSpacing: "1x",
    closeIconSize: 14,
  },
  large: {
    height: 32,
    textType: TYPO_VARIANT_NAMES.l2,
    paddingHorizontal: 8,
    elementSpacing: "2x",
    closeIconSize: 16,
  },
};

export const DEFAULT_TAG_CONFIGS: TagConfigType = {
  variants: TAG_VARIANTS,
  backgroudColor: COLOR_NAMES.white,
  borderColor: COLOR_NAMES.borderPrimary,
  borderRadius: 4,
  textColor: COLOR_NAMES.contentPrimary,
  closeIconColor: COLOR_NAMES.gray,
};
