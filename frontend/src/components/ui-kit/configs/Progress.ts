import { COLOR_NAMES } from "./Color";
import { ProgressConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const DEFAULT_PROGRESS_CONFIGS: ProgressConfigType = {
  backgroundColor: COLOR_NAMES.gray50,
  gradientBackgroundColor: "rgba(255, 255, 255, 0.35)",
  activeColor: COLOR_NAMES.primaryA,
  borderRadius: 4,
  labelType: TYPO_VARIANT_NAMES.l3,
  labelColor: COLOR_NAMES.contentPrimary,
  height: 6,
};
