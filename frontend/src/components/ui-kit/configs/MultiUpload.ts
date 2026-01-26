import { COLOR_NAMES } from "./Color";
import { MultiUploadConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const MULTI_UPLOAD_SIZES = {
  "small": {
    width: 64,
    height: 64,
    iconSize: 40,
    borderRadius: 8,
    labelType: TYPO_VARIANT_NAMES.l6,
  },
  "medium": {
    width: 80,
    height: 80,
    iconSize: 48,
    borderRadius: 12,
    labelType: TYPO_VARIANT_NAMES.l5,
  },
};

export const DEFAULT_MULTI_UPLOAD_CONFIGS: MultiUploadConfigType = {
  sizes: MULTI_UPLOAD_SIZES,
  borderColor: COLOR_NAMES.borderColor,
  activeBorderColor: COLOR_NAMES.purple,
  backgroundColor: COLOR_NAMES.backgroundPLight,
  addIconColor: COLOR_NAMES.purple,
  listPaddingHorizontal: 12,
  listPaddingVertical: 12,
  baseURL: undefined,
  disabledOpacity: 0.4,
};
