import { COLOR_NAMES } from "./Color";
import { TooltipConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const DEFAULT_TOOLTIP_CONFIGS: TooltipConfigType = {
  backgroundColor: "#FFFFFF",
  borderRadius: 8,
  titleLabelType: TYPO_VARIANT_NAMES.l3,
  messageLabelType: TYPO_VARIANT_NAMES.l4,
  closeIconColor: COLOR_NAMES.black,
  shadowStyle: {
    shadowColor: "rgb(16, 24, 40)",
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: {
      width: 0,
      height: 12,
    },
  }
};
