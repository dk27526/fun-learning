import { COLORS } from "./Color";
import { SwitchConfigType } from "./types";

export const SWITCH_VARIANTS = {
  small: {
    width: 36,
    height: 20,
    thumbSize: 16,
    paddingHorizontal: 2,
    outline: 4,
  },
  medium: {
    width: 44,
    height: 24,
    thumbSize: 20,
    paddingHorizontal: 2,
    outline: 4,
  },
};

export const DEFAULT_SWITCH_CONFIGS: SwitchConfigType = {
  variants: SWITCH_VARIANTS,
  backgroundActiveColor: '#FFAC33',
  backgroundInactiveColor: COLORS.gray100,
  hoverBackgroundColor: COLORS.gray200,
  disabledBackgroundColor: COLORS.gray50,
  thumbColor: COLORS.white,
};
