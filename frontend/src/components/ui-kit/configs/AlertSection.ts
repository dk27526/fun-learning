import { COLOR_NAMES } from "./Color";
import { TYPO_VARIANT_NAMES } from "./Typography";
import { AlertSectionConfigType } from "./types";

export const ALERT_SECTION_VARIANTS = {
  success: {
    iconName: "green-check-circle",
    lineColor: COLOR_NAMES.green300,
    backgroundColor: COLOR_NAMES.backgroundLight2,
  },
  info: {
    iconName: "info-circle",
    lineColor: COLOR_NAMES.blue300,
    backgroundColor: COLOR_NAMES.backgroundLight2,
  },
  warning: {
    iconName: "yellow-warning",
    lineColor: COLOR_NAMES.yellow300,
    backgroundColor: COLOR_NAMES.backgroundLight2,
  },
  danger: {
    iconName: "red-danger",
    lineColor: COLOR_NAMES.red300,
    backgroundColor: COLOR_NAMES.backgroundLight2,
  },
};

export const ALERT_SECTION_SIZES = {
  "small": {
    paddingHorizontal: 12,
    paddingVertical: 8,
    titleType: TYPO_VARIANT_NAMES.l4,
    messageType: TYPO_VARIANT_NAMES.l4,
    itemSpacing: 8,
    iconSize: 20,
    iconCloseSize: 16,
  },
  "medium": {
    paddingHorizontal: 16,
    paddingVertical: 12,
    height: 40,
    titleType: TYPO_VARIANT_NAMES.l3,
    messageType: TYPO_VARIANT_NAMES.l3,
    itemSpacing: 12,
    iconSize: 24,
    iconCloseSize: 20,
  },
  "large": {
    paddingHorizontal: 16,
    paddingVertical: 16,
    height: 44,
    titleType: TYPO_VARIANT_NAMES.l2,
    messageType: TYPO_VARIANT_NAMES.l3,
    itemSpacing: 16,
    iconSize: 32,
    iconCloseSize: 24,
  },
};

export const DEFAULT_ALERT_SECTION_CONFIGS: AlertSectionConfigType = {
  variants: ALERT_SECTION_VARIANTS,
  sizes: ALERT_SECTION_SIZES,
  borderRadius: 8,
};
