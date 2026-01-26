import { PRIMITIVE_COLORS } from "./Color";
import { RadioConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const RADIO_VARIANTS = {
  small: {
    width: 16,
    height: 16,
    outline: 4,
    circleSize: 6,
    titleType: TYPO_VARIANT_NAMES.l3,
    descriptionType: TYPO_VARIANT_NAMES.l3,
  },
  medium: {
    width: 20,
    height: 20,
    outline: 4,
    circleSize: 8,
    titleType: TYPO_VARIANT_NAMES.l2,
    descriptionType: TYPO_VARIANT_NAMES.l3,
  },
};

export const DEFAULT_RADIO_CONFIGS: RadioConfigType = {
  variants: RADIO_VARIANTS,
  borderColor: PRIMITIVE_COLORS.gray200,
  activeBorderColor: PRIMITIVE_COLORS.purple600,
  activeBackgroundColor: PRIMITIVE_COLORS.purple50,
  hoverBackgroundColor: PRIMITIVE_COLORS.purple50,
  outlineColor: PRIMITIVE_COLORS.purple600,
  disabledOpacity: 0.4,
  circleColor: PRIMITIVE_COLORS.purple600,
};
