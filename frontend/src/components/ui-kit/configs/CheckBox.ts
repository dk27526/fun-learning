import { COLOR_NAMES, PRIMITIVE_COLORS } from "./Color";
import { CheckBoxConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const CHECKBOX_VARIANTS = {
  small: {
    width: 16,
    height: 16,
    outline: 4,
    iconSize: 12,
    titleType: TYPO_VARIANT_NAMES.l3,
    descriptionType: TYPO_VARIANT_NAMES.l3,
  },
  medium: {
    width: 20,
    height: 20,
    outline: 4,
    iconSize: 14,
    titleType: TYPO_VARIANT_NAMES.l2,
    descriptionType: TYPO_VARIANT_NAMES.l3,
  },
};

export const DEFAULT_CHECKBOX_CONFIGS: CheckBoxConfigType = {
  variants: CHECKBOX_VARIANTS,
  roundBorderRadius: 4,
  borderColor: PRIMITIVE_COLORS.gray200,
  activeBorderColor: PRIMITIVE_COLORS.purple600,
  activeBackgroundColor: PRIMITIVE_COLORS.purple50,
  hoverBackgroundColor: PRIMITIVE_COLORS.purple50,
  circleActiveBackgroundColor: PRIMITIVE_COLORS.purple600,
  circleHoverBackgroundColor: PRIMITIVE_COLORS.purple600,
  outlineColor: PRIMITIVE_COLORS.purple600,
  disabledOpacity: 0.4,
  checkIconColor: COLOR_NAMES.purple600,
  circleCheckIconColor: COLOR_NAMES.white,
};
