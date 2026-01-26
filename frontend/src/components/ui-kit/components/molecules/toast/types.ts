import { ReactElement } from "react";
import { ColorNameType } from "ui-kit/configs";

export type ToastPosition = "top" | "center" | "bottom";

export type ToastRef = {
  show: (params: ToastProps) => void;
  hide: () => void;
};

export type ToastOptions = {
  position?: ToastPosition;
  visibilityTime?: number;
  autoHide?: boolean;
  topOffset?: number;
  bottomOffset?: number;
};

export type ToastData = {
  title?: string | ReactElement;
  message?: string | ReactElement;
  action?: ReactElement | null;
  icon?: ReactElement | null;
  backgroundColor?: ColorNameType;
  titleColor?: ColorNameType;
  messageColor?: ColorNameType;
  hideCloseButton?: boolean;
  testID?: string;
  isInModal?: boolean;
};

export type ToastProps = ToastData & ToastOptions;
