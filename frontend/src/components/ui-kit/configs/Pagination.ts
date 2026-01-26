import { COLOR_NAMES } from "./Color";
import { PaginationConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const PAGINATION_SIZES = {
  small: {
    height: 36,
    paddingHorizontal: 14,
  },
  medium: {
    height: 40,
    paddingHorizontal: 16,
  },
};

export const DEFAULT_PAGINATION_CONFIGS: PaginationConfigType = {
  sizes: PAGINATION_SIZES,
  borderColor: COLOR_NAMES.borderPrimary,
  textColor: COLOR_NAMES.contentSecondary,
  activeTextColor: COLOR_NAMES.contentPrimary,
  backgroundColor: COLOR_NAMES.white,
  activeBackgroundColor: COLOR_NAMES.gray50,
  labelType: TYPO_VARIANT_NAMES.l3,
  borderRadius: 8,
};
