import { COLOR_NAMES, PRIMITIVE_COLORS } from "./Color";
import { StatusConfigType, StatusSizeName } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const STATUS_VARIANTS = {
  small: {
    height: 20,
    textType: TYPO_VARIANT_NAMES.l4,
    paddingHorizontal: 4,
  },
  medium: {
    height: 24,
    textType: TYPO_VARIANT_NAMES.l3,
    paddingHorizontal: 6,
  },
};

export const STATUS_TYPES = {
  default: {
    backgroundColor: PRIMITIVE_COLORS.purple50,
    textColor: COLOR_NAMES.purple800
  },
  running: {
    backgroundColor: PRIMITIVE_COLORS.purple50,
    textColor: COLOR_NAMES.purple
  },
  completed: {
    backgroundColor: PRIMITIVE_COLORS.green100,
    textColor: COLOR_NAMES.green500
  },
  error: {
    backgroundColor: PRIMITIVE_COLORS.red100,
    textColor: COLOR_NAMES.red500
  },
  info: {
    backgroundColor: PRIMITIVE_COLORS.blue100,
    textColor: COLOR_NAMES.blue500
  },
  pending: {
    backgroundColor: PRIMITIVE_COLORS.yellow100,
    textColor: COLOR_NAMES.yellow500
  },
  cancelled: {
    backgroundColor: PRIMITIVE_COLORS.gray50,
    textColor: COLOR_NAMES.gray500
  },
};

export const STATUS_SIZE_NAMES: { [key in StatusSizeName]: StatusSizeName } = {
  small: "small",
  medium: "medium",
};

export const DEFAULT_STATUS_CONFIGS: StatusConfigType = {
  variants: STATUS_VARIANTS,
  defaultSize: STATUS_SIZE_NAMES.medium,
  types: STATUS_TYPES,
  borderRadius: 4,
};
