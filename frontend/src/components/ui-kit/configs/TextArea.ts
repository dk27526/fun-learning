import { DEFAULT_INPUT_CONFIGS } from "./Input";
import { TYPO_VARIANT_NAMES } from "./Typography";
import { TextAreaConfigType } from "./types";

export const TEXT_AREA_VARIANTS = {
  "extra-small": {
    labelType: TYPO_VARIANT_NAMES.l4,
    errorTextFontSize: TYPO_VARIANT_NAMES.l5,
    maxLengthLabelType: TYPO_VARIANT_NAMES.l5,
    padding: 10,
    textType: TYPO_VARIANT_NAMES.l3,
  },
  small: {
    labelType: TYPO_VARIANT_NAMES.l3,
    errorTextFontSize: TYPO_VARIANT_NAMES.l4,
    maxLengthLabelType: TYPO_VARIANT_NAMES.l4,
    padding: 12,
    textType: TYPO_VARIANT_NAMES.l2,
  },
  medium: {
    labelType: TYPO_VARIANT_NAMES.l2,
    errorTextFontSize: TYPO_VARIANT_NAMES.l3,
    maxLengthLabelType: TYPO_VARIANT_NAMES.l3,
    padding: 16,
    textType: TYPO_VARIANT_NAMES.l1,
  },
};

export const DEFAULT_TEXT_AREA_CONFIGS : TextAreaConfigType = {
  ...DEFAULT_INPUT_CONFIGS,
  variants: TEXT_AREA_VARIANTS,
};
