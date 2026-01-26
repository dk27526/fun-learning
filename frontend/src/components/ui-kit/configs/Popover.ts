import { COLOR_NAMES } from "./Color";
import { PopoverConfigType } from "./types";

export const DEFAULT_POPOVER_CONFIGS: PopoverConfigType = {
  backgroundColor: COLOR_NAMES.white,
  minHeight: 80,
  shadowStyle: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  borderRadius: 12,
};
