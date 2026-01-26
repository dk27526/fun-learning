import { COLOR_NAMES } from "./Color";
import { SearchBarConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const SEARCH_BAR_VARIANTS = {
  small: {
    height: 32,
    textType: TYPO_VARIANT_NAMES.l3,
    searchIconSize: 16,
    iconSize: 20,
    paddingHorizontal: 12,
    horizontalSpacing: "2x",
  },
  medium: {
    height: 36,
    textType: TYPO_VARIANT_NAMES.l3,
    searchIconSize: 20,
    iconSize: 20,
    paddingHorizontal: 12,
    horizontalSpacing: "3x",
  },
};

export const DEFAULT_SEARCH_BAR_CONFIGS: SearchBarConfigType = {
  variants: SEARCH_BAR_VARIANTS,
  borderRadius: 8,
  textColor: COLOR_NAMES.contentPrimary,
  borderColor: COLOR_NAMES.black200,
  borderWidth: 1,
  backgroundColor: COLOR_NAMES.white,
  onFocusBorderColor: COLOR_NAMES.primaryA,
  onValuedBorderColor: COLOR_NAMES.contentSecondary,
  placeholderColor: COLOR_NAMES.contentTertiary,
  fontFamily: "IBM Plex Sans",
};
