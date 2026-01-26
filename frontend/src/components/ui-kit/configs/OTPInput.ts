import { COLOR_NAMES } from "./Color";
import { OTPInputConfigType } from "./types";

export const DEFAULT_OTP_INPUT_CONFIGS: OTPInputConfigType = {
  borderRadius: 8,
  borderWidth: 1,
  borderColor: COLOR_NAMES.gray200,
  backgroundColor: COLOR_NAMES.backgroundGray,
  onFocusBorderColor: COLOR_NAMES.primaryA,
  onErrorBorderColor: COLOR_NAMES.red500,
  itemWidth: 50,
  itemHeight: 50,
};
