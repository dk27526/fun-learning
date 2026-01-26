import { isWeb } from "../utils";
import { COLOR_NAMES } from "./Color";
import { TypographyConfigType, TypoVariantName } from "./types";

export const TYPO_VARIANTS = {
  d1: {
    fontSize: 96,
    lineHeight: 128,
    lineHeightAndroid: 99.008,
    fontWeight: 400,
  },
  d2: {
    fontSize: 72,
    lineHeight: 108,
    lineHeightAndroid: 86.256,
    fontWeight: 400,
  },
  d3: {
    fontSize: 56,
    lineHeight: 80,
    lineHeightAndroid: 63.088,
    fontWeight: 400,
  },
  d4: {
    fontSize: 44,
    lineHeight: 64,
    lineHeightAndroid: 50.712,
    fontWeight: 400,
  },
  h1: {
    fontSize: 40,
    lineHeight: 52,
    lineHeightAndroid: 40,
    fontWeight: 400,
  },
  h2: {
    fontSize: 36,
    lineHeight: 44,
    lineHeightAndroid: 36,
    fontWeight: 400,
  },
  h3: {
    fontSize: 32,
    lineHeight: 40,
    lineHeightAndroid: 32,
    fontWeight: 400,
  },
  h4: {
    fontSize: 28,
    lineHeight: 36,
    lineHeightAndroid: 28,
    fontWeight: 400,
  },
  h5: {
    fontSize: 24,
    lineHeight: 32,
    lineHeightAndroid: 24.752,
    fontWeight: 400,
  },
  h6: {
    fontSize: 20,
    lineHeight: 28,
    lineHeightAndroid: 21.96,
    fontWeight: 400,
  },
  l1: {
    fontSize: 18,
    lineHeight: 26,
    lineHeightAndroid: 20.564,
    fontWeight: 400,
  },
  l2: {
    fontSize: 16,
    lineHeight: 24,
    lineHeightAndroid: 19.168,
    fontWeight: 400,
  },
  l3: {
    fontSize: 14,
    lineHeight: 20,
    lineHeightAndroid: 15.772,
    fontWeight: 400,
  },
  l4: {
    fontSize: 12,
    lineHeight: 16,
    lineHeightAndroid: 12.376,
    fontWeight: 400,
  },
  l5: {
    fontSize: 10,
    lineHeight: 14,
    lineHeightAndroid: 10.98,
    fontWeight: 400,
  },
  l6: {
    fontSize: 8,
    lineHeight: 8,
    lineHeightAndroid: 8,
    fontWeight: 400,
  },
};

export const TYPO_VARIANT_NAMES: { [key in TypoVariantName]: TypoVariantName } = {
  d1: "d1",
  d2: "d2",
  d3: "d3",
  d4: "d4",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  l1: "l1",
  l2: "l2",
  l3: "l3",
  l4: "l4",
  l5: "l5",
  l6: "l6",
};

export const TYPO_FONT_WEIGHTS = {
  regular: "400",
  medium: "500",
  semibold: isWeb ? "500" : "600",
  bold: isWeb ? "600" : "700",
};

export const TYPO_FONT_FAMILY_BY_WEIGHTS = {
  regular: "IBMPlexSans-Regular",
  medium: "IBMPlexSans-Medium",
  semibold: "IBMPlexSans-SemiBold",
  bold: "IBMPlexSans-Bold",
  regular_italic: "IBMPlexSans-Italic",
  medium_italic: "IBMPlexSans-MediumItalic",
  semibold_italic: "IBMPlexSans-SemiBoldItalic",
  bold_italic: "IBMPlexSans-BoldItalic",
};

export const OPACITY_VARIANTS = {
  low: 0.4,
  high: 0.8,
};

export const DEFAULT_TYPO_CONFIGS: TypographyConfigType = {
  variants: TYPO_VARIANTS,
  fontFamily: "Inter, sans-serif",
  fontFamilies: TYPO_FONT_FAMILY_BY_WEIGHTS,
  defaultColor: COLOR_NAMES.contentPrimary,
  defaultType: TYPO_VARIANT_NAMES.l3,
  disableFontWeightProps: false,
  fontWeights: TYPO_FONT_WEIGHTS,
  opacityVariants: OPACITY_VARIANTS,
};
