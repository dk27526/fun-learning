import { COLOR_NAMES } from "./Color";

export const BOX_SHADOW_TYPES = {
  "default": {
    shadowColor: COLOR_NAMES.shadowColorPrimary,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 4,
  },
  "purple-medium": {
    shadowColor: COLOR_NAMES.gray500,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 4,
  },
  "purple-large": {
    shadowColor: COLOR_NAMES.gray500,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 40,
    elevation: 4,
  },
};
