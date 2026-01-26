import { COLOR_NAMES } from "./Color";
import { BadgeConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const BADGE_VARIANTS = {
  "ultra-small": {
    height: 14,
    paddingHorizontal: 4,
    labelType: TYPO_VARIANT_NAMES.l6,
    iconSpacing: 2,
  },
  "extra-small": {
    height: 18,
    paddingHorizontal: 8,
    labelType: TYPO_VARIANT_NAMES.l5,
    iconSpacing: 3,
  },
  small: {
    height: 20,
    paddingHorizontal: 8,
    labelType: TYPO_VARIANT_NAMES.l4,
    iconSpacing: 3,
  },
  medium: {
    height: 24,
    paddingHorizontal: 10,
    labelType: TYPO_VARIANT_NAMES.l3,
    iconSpacing: 4,
  },
  large: {
    height: 28,
    paddingHorizontal: 12,
    labelType: TYPO_VARIANT_NAMES.l3,
    iconSpacing: 6,
  },
};

export const RIBBON_VARIANTS = {
  medium: {
    height: 16,
    paddingHorizontal: 8,
    labelType: TYPO_VARIANT_NAMES.l4,
  },
  large: {
    height: 20,
    paddingHorizontal: 8,
    labelType: TYPO_VARIANT_NAMES.l3,
  },
};

export const DEFAULT_BADGE_CONFIGS: BadgeConfigType = {
  variants: BADGE_VARIANTS,
  ribbonVariants: RIBBON_VARIANTS,
  dotSize: 6,
  dotBackgroundColor: COLOR_NAMES.red600,
  labelColor: COLOR_NAMES.contentPrimary,
  backgroundColor: COLOR_NAMES.backgroundGray,
  circleBorderRadius: 16,
  roundedBorderRadius: 4,
  ribbonBorderRadius: 4,
};
