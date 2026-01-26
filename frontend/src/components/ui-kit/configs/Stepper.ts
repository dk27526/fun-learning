import { COLOR_NAMES, PRIMITIVE_COLORS } from "./Color";
import { StepperConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const STEPPER_THEME_VARIANTS = {
  light: {
    borderColor: COLOR_NAMES.purple50,
    incompleteBorderColor: COLOR_NAMES.gray50,
    incompleteBackgroundColor: COLOR_NAMES.gray50,
    activeBackgroundColor: COLOR_NAMES.purple50,
    completeBackgroundColor: COLOR_NAMES.purple100,
    iconColor: COLOR_NAMES.primaryA,
    incompleteIconColor: COLOR_NAMES.gray200,
  },
  mid: {
    borderColor: COLOR_NAMES.primaryA,
    incompleteBorderColor: COLOR_NAMES.gray200,
    incompleteBackgroundColor: COLOR_NAMES.white,
    activeBackgroundColor: COLOR_NAMES.purple100,
    completeBackgroundColor: COLOR_NAMES.purple100,
    iconColor: COLOR_NAMES.primaryA,
    incompleteIconColor: COLOR_NAMES.gray200,
  },
  dark: {
    borderColor: COLOR_NAMES.primaryA,
    incompleteBorderColor: COLOR_NAMES.gray100,
    incompleteBackgroundColor: COLOR_NAMES.gray100,
    activeBackgroundColor: COLOR_NAMES.primaryA,
    completeBackgroundColor: COLOR_NAMES.purple700,
    iconColor: COLOR_NAMES.white,
    incompleteIconColor: COLOR_NAMES.white,
  },
};

export const STEPPER_SIZE_VARIANTS = {
  small: {
    size: 24,
    activeIconSize: 8,
    completeIconSize: 12,
    titleType: TYPO_VARIANT_NAMES.l3,
    descriptionType: TYPO_VARIANT_NAMES.l4,
    verticalSpacing: "3x",
  },
  medium: {
    size: 32,
    activeIconSize: 10,
    completeIconSize: 16,
    titleType: TYPO_VARIANT_NAMES.l2,
    descriptionType: TYPO_VARIANT_NAMES.l3,
    verticalSpacing: "4x",
  },
  large: {
    size: 40,
    activeIconSize: 12,
    completeIconSize: 20,
    titleType: TYPO_VARIANT_NAMES.h6,
    descriptionType: TYPO_VARIANT_NAMES.l2,
    verticalSpacing: "4x",
  },
};

export const DEFAULT_STEPPER_CONFIGS: StepperConfigType = {
  themeVariants: STEPPER_THEME_VARIANTS,
  sizeVariants: STEPPER_SIZE_VARIANTS,
  stepIndicatorActiveColor: COLOR_NAMES.primaryA,
  stepIndicatorInactiveColor: COLOR_NAMES.gray200,
  outlineColor: PRIMITIVE_COLORS.white,
  activeOutlineColor: "#F4EBFF",
  borderWidth: 2,
  contentColor: COLOR_NAMES.contentPrimary,
  activeContentColor: COLOR_NAMES.primaryA,
};
