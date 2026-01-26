import { ColorNameType } from "ui-kit/configs";
import { ReactElement } from "react";

export type NumericInputType = {
  testID?: string;
  id?: string;
  name?: string;
  value?: number | string;
  placeholder?: string;
  inputColor?: ColorNameType;
  inputSize?: number;
  placeholderColor?: ColorNameType;
  keyTextColor?: ColorNameType
  keyBackgroundColor?: ColorNameType
  numpadBackgroundColor?: ColorNameType
  numpadTop?: ReactElement;
  numpadBottom?: ReactElement;
  onChange?: (value: number | string) => void;
  onPress?: (key: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  maxPrecision?: number;
  quickActions?: ReactElement;
  keyboardOffset?: number;
};
