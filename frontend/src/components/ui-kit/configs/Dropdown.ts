import { COLOR_NAMES } from "./Color";
import { DropdownConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const DROPDOWN_VARIANTS = {
  small: {
    height: 28,
    labelType: TYPO_VARIANT_NAMES.l3,
    paddingHorizontal: 8,
    iconSize: 16,
    iconBigSize: 16,
    arrowSize: 12,
    arrowBigSize: 16,
  },
  medium: {
    height: 40,
    labelType: TYPO_VARIANT_NAMES.l3,
    paddingHorizontal: 12,
    iconSize: 20,
    iconBigSize: 20,
    arrowSize: 14,
    arrowBigSize: 20,
  },
  large: {
    height: 48,
    labelType: TYPO_VARIANT_NAMES.l2,
    paddingHorizontal: 16,
    iconSize: 20,
    iconBigSize: 24,
    arrowSize: 16,
    arrowBigSize: 24,
  }
};

export const DEFAULT_DROPDOWN_CONFIGS: DropdownConfigType = {
  variants: DROPDOWN_VARIANTS,
  borderRadius: 8,
  borderColor: COLOR_NAMES.gray200,
  toggleLabelColor: COLOR_NAMES.contentPrimary,
  onErrorColor: COLOR_NAMES.red500,
  disabledOpacity: 0.4,
  errorTextFontSize: TYPO_VARIANT_NAMES.l4,
  selectedOptionBgColor: COLOR_NAMES.backgroundGray,
  iconCheckedColor: COLOR_NAMES.green600,
  iconArrowColor: COLOR_NAMES.gray,
  borderWidth: 1,
};
