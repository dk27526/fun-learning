import { COLOR_NAMES } from "./Color";
import { ButtonConfigType, ButtonSizeName, ButtonTypeName } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const BUTTON_VARIANTS = {
  primary: {
    backgroundColor: COLOR_NAMES.primaryA,
    onHoverBackgroundColor: COLOR_NAMES.orange700,
    borderColor: COLOR_NAMES.transparent,
    titleColor: COLOR_NAMES.backgroundLight,
    hoverTitleColor: COLOR_NAMES.white,
    spinColor: COLOR_NAMES.backgroundLight,
    borderWidth: 0,
  },
  light: {
    backgroundColor: COLOR_NAMES.backgroundLight2,
    onHoverBackgroundColor: COLOR_NAMES.orange700,
    borderColor: COLOR_NAMES.gray200,
    titleColor: COLOR_NAMES.contentPrimary,
    hoverTitleColor: COLOR_NAMES.contentPrimary,
    spinColor: COLOR_NAMES.primaryA,
    borderWidth: 0,
  },
  text: {
    backgroundColor: COLOR_NAMES.transparent,
    onHoverBackgroundColor: COLOR_NAMES.gray50,
    borderColor: COLOR_NAMES.transparent,
    titleColor: COLOR_NAMES.gray500,
    hoverTitleColor: COLOR_NAMES.gray700,
    spinColor: COLOR_NAMES.primaryA,
    borderWidth: 0,
  },
  link: {
    backgroundColor: COLOR_NAMES.transparent,
    onHoverBackgroundColor: COLOR_NAMES.transparent,
    borderColor: COLOR_NAMES.transparent,
    titleColor: COLOR_NAMES.gray600,
    hoverTitleColor: COLOR_NAMES.gray700,
    spinColor: COLOR_NAMES.primaryA,
    borderWidth: 0,
  },
};

export const BUTTON_SIZES = {
  "extra-small": {
    paddingHorizontal: 12,
    height: 32,
    titleType: TYPO_VARIANT_NAMES.l4,
    iconPaddingHorizontal: 6,
  },
  "small": {
    paddingHorizontal: 14,
    height: 36,
    titleType: TYPO_VARIANT_NAMES.l3,
    iconPaddingHorizontal: 8,
  },
  "medium": {
    paddingHorizontal: 16,
    height: 40,
    titleType: TYPO_VARIANT_NAMES.l3,
    iconPaddingHorizontal: 10,
  },
  "large": {
    paddingHorizontal: 18,
    height: 44,
    titleType: TYPO_VARIANT_NAMES.l2,
    iconPaddingHorizontal: 12,
  },
  "extra-large": {
    paddingHorizontal: 20,
    height: 48,
    titleType: TYPO_VARIANT_NAMES.l2,
    iconPaddingHorizontal: 14,
  },
  "ultra-large": {
    paddingHorizontal: 28,
    height: 58,
    titleType: TYPO_VARIANT_NAMES.l1,
    iconPaddingHorizontal: 16,
  }
};

export const BUTTON_SIZE_NAMES = {
  "ultra-small": "ultra-small" as ButtonSizeName,
  "extra-small": "extra-small" as ButtonSizeName,
  "small": "small" as ButtonSizeName,
  "medium": "medium" as ButtonSizeName,
  "large": "large" as ButtonSizeName,
  "extra-large": "extra-large" as ButtonSizeName,
};

export const BUTTON_TYPE_NAMES = {
  primary: "primary" as ButtonTypeName,
  light: "light" as ButtonTypeName,
  text: "text" as ButtonTypeName,
};

export const DEFAULT_BUTTON_CONFIGS: ButtonConfigType = {
  variants: BUTTON_VARIANTS,
  sizes: BUTTON_SIZES,
  defaultSize: BUTTON_SIZE_NAMES.large,
  defaultType: BUTTON_TYPE_NAMES.primary,
  loadingOpacity: 0.68,
  disableOpacity: 0.4,
  borderRadius: 8,
};
