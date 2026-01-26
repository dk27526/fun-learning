import { COLOR_NAMES } from "./Color";
import { LoadingIndicatorConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const LOADING_INDICATOR_VARIANTS = {
  small: {
    size: 32,
    textType: TYPO_VARIANT_NAMES.l3,
    spacing: "4x",
  },
  medium: {
    size: 48,
    textType: TYPO_VARIANT_NAMES.l3,
    spacing: "4x",
  },
  large: {
    size: 56,
    textType: TYPO_VARIANT_NAMES.l1,
    spacing: "4x",
  },
  "extra-large": {
    size: 64,
    textType: TYPO_VARIANT_NAMES.l1,
    spacing: "5x",
  },
};

export const DEFAULT_LOADING_INDICATOR_CONFIGS: LoadingIndicatorConfigType = {
  variants: LOADING_INDICATOR_VARIANTS,
  color: COLOR_NAMES.primaryA,
  textColor: COLOR_NAMES.contentPrimary,
};
