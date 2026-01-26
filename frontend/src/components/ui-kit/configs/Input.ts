import { COLOR_NAMES } from "./Color";
import { InputConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const INPUT_VARIANTS = {
  "extra-small": {
    height: 32,
    textType: TYPO_VARIANT_NAMES.l3,
    iconSize: 16,
    paddingHorizontal: 12,
    horizontalSpacing: "2x",
  },
  small: {
    height: 36,
    textType: TYPO_VARIANT_NAMES.l3,
    iconSize: 20,
    paddingHorizontal: 12,
    horizontalSpacing: "3x",
  },
  medium: {
    height: 40,
    textType: TYPO_VARIANT_NAMES.l3,
    iconSize: 20,
    paddingHorizontal: 12,
    horizontalSpacing: "2x",
  },
  large: {
    height: 48,
    textType: TYPO_VARIANT_NAMES.l2,
    iconSize: 24,
    paddingHorizontal: 12,
    horizontalSpacing: "3x",
  }
};

export const DEFAULT_INPUT_CONFIGS: InputConfigType = {
  variants: INPUT_VARIANTS,
  borderRadius: 8,
  textColor: COLOR_NAMES.contentPrimary,
  borderColor: COLOR_NAMES.gray200,
  borderWidth: 1,
  backgroundColor: COLOR_NAMES.backgroundLight2,
  onFocusBorderColor: COLOR_NAMES.primaryA,
  onErrorColor: COLOR_NAMES.red500,
  disabledBackgroundColor: COLOR_NAMES.black600,
  disabledOpacity: 0.4,
  errorTextFontSize: TYPO_VARIANT_NAMES.l4,
  labelType: TYPO_VARIANT_NAMES.l3,
  labelColor: COLOR_NAMES.contentSecondary,
  maxLengthLabelType: TYPO_VARIANT_NAMES.l3,
  maxLengthLabelColor: COLOR_NAMES.contentSecondary,
  placeholderColor: COLOR_NAMES.contentTertiary,
  infoBackgroundColor: COLOR_NAMES.purple950,
  infoTextType: TYPO_VARIANT_NAMES.l4,
  infoTextColor: COLOR_NAMES.white,
  fontFamily: "IBM Plex Sans",
};
