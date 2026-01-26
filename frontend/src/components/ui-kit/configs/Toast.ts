import { COLOR_NAMES } from "./Color";
import { ToastConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

type DirectionType = "row" | "column" | "row-reverse" | "column-reverse" | undefined;

export const TOAST_POSITIONS = {
  top: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    titleType: TYPO_VARIANT_NAMES.l3,
    messageType: TYPO_VARIANT_NAMES.l3,
    iconSize: 24,
    direction: "row" as DirectionType,
    maxWidth: "100%",
    minWidth: 350,
  },
  bottom: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    titleType: TYPO_VARIANT_NAMES.l3,
    messageType: TYPO_VARIANT_NAMES.l3,
    iconSize: 24,
    direction: "row" as DirectionType,
    maxWidth: "100%",
    minWidth: 350,
  },
  center: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    titleType: TYPO_VARIANT_NAMES.l2,
    messageType: TYPO_VARIANT_NAMES.l3,
    iconSize: 48,
    direction: "column" as DirectionType,
    maxWidth: 250,
    minWidth: 250,
  },
};

export const DEFAULT_TOAST_CONFIGS: ToastConfigType = {
  positions: TOAST_POSITIONS,
  backgroundColor: COLOR_NAMES.purple950,
  borderRadius: 12,
  titleColor: COLOR_NAMES.white,
  messageColor: COLOR_NAMES.purple50,
};
