import { COLOR_NAMES } from "./Color";
import { EmptyConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const EMPTY_SIZE_VARIANTS = {
  small: {
    iconSize: 96,
    titleType: TYPO_VARIANT_NAMES.l2,
    descriptionType: TYPO_VARIANT_NAMES.l4,
    iconSpacing: "4x",
    ctaSpacing: "6x",
  },
  medium: {
    iconSize: 120,
    titleType: TYPO_VARIANT_NAMES.l1,
    descriptionType: TYPO_VARIANT_NAMES.l3,
    iconSpacing: "6x",
    ctaSpacing: "6x",
  },
  large: {
    iconSize: 200,
    titleType: TYPO_VARIANT_NAMES.h5,
    descriptionType: TYPO_VARIANT_NAMES.l2,
    iconSpacing: "8x",
    ctaSpacing: "8x",
  },
};

export const DEFAULT_EMPTY_CONFIGS: EmptyConfigType = {
  variants: EMPTY_SIZE_VARIANTS,
  titleColor: COLOR_NAMES.contentPrimary,
  circleColor: COLOR_NAMES.purple100,
  circleColorOpacity: "rgba(244,232,255,0)",
};
