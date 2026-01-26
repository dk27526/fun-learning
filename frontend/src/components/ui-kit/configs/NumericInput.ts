import { COLOR_NAMES } from "./Color";
import { NumericInputConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const DEFAULT_NUMERIC_INPUT_CONFIGS: NumericInputConfigType = {
  inputTextColor: COLOR_NAMES.contentPrimary,
  keyTextColor: COLOR_NAMES.contentPrimary,
  placeholderTextColor: COLOR_NAMES.contentTertiary,
  keyBackgroundColor: COLOR_NAMES.white,
  numpadBackgroundColor: COLOR_NAMES.white,
  inputSize: 24,
  keyHeight: 46,
  keyBorderRadius: 4,
  backspaceSize: 23,
  keyInputType: TYPO_VARIANT_NAMES.h3,
};
