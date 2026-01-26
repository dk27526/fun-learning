import { COLOR_NAMES, COLORS, PRIMITIVE_COLORS } from "./Color";
import { BottomSheetConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const DEFAULT_BOTTOM_SHEET_CONFIGS: BottomSheetConfigType = {
  headerBackgroundColor: COLOR_NAMES.backgroundLight,
  headerBorderColor: COLORS.borderPrimary,
  bodyBackgroundColor: COLOR_NAMES.backgroundLight,
  footerBackgroundColor: COLOR_NAMES.white,
  titleType: TYPO_VARIANT_NAMES.l2,
  btnCloseColor: COLOR_NAMES.gray,
  btnCloseSize: 24,
  backdropBackgroundColor: "rgba(34, 36, 42, 0.7)",
  borderRadius: 12,
};
