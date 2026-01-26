import { COLOR_NAMES } from "./Color";
import { TYPO_VARIANT_NAMES } from "./Typography";
import { CountdownTimerConfigType, InlineSelectItemSizeName } from "./types";

export const COUNTDOWN_TIMER_SIZES = {
  small: {
    size: 24,
    textType: TYPO_VARIANT_NAMES.l3,
    itemBorderRadius: 4,
  },
  medium: {
    size: 32,
    textType: TYPO_VARIANT_NAMES.l1,
    itemBorderRadius: 8,
  },
  large: {
    size: 40,
    textType: TYPO_VARIANT_NAMES.h6,
    itemBorderRadius: 8,
  },
};

export const COUNTDOWN_TIMER_SIZE_NAMES = {
  medium: "medium" as InlineSelectItemSizeName,
  large: "large" as InlineSelectItemSizeName,
};

export const DEFAULT_COUNTDOWN_TIMER_CONFIGS: CountdownTimerConfigType = {
  sizes: COUNTDOWN_TIMER_SIZES,
  itemSpacing: "1x",
  itemBackgroundColor: COLOR_NAMES.primaryA,
  itemTextFontWeight: "semibold",
};
