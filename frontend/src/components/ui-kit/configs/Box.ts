import { COLORS } from "./Color";
import { BoxConfigType } from "./types";

export const DEFAULT_BOX_CONFIGS: BoxConfigType = {
  defaultBorderRadius: 8,
  shadowOffset: {
    width: 0,
    height: 8,
  },
  shadowRadius: 8,
  shadowColor: COLORS.shadowColorPrimary,
  shadowOpacity: 0.12,
  elevation: 8,
};
