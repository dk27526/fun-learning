import { useCallback, useEffect, useState } from "react";

import { useTimeout } from "./useTimeout";
import { ToastProps } from "../types";
import { useModalContext } from "ui-kit/components/provider";

const DEFAULT_OPTIONS: ToastProps = {
  position: "bottom",
  autoHide: true,
  visibilityTime: 3000,
  topOffset: 40,
  bottomOffset: 40,
};

type UseToastParams = {
  defaultOptions: Omit<ToastProps, "config">;
};

export const useToast = ({ defaultOptions }: UseToastParams) =>{
  const [isVisible, setIsVisible] = useState(false);
  const [data, setData] = useState({});
  const { getIsModalShowing, getIsClosingModal } = useModalContext();
  const initialOptions = mergeIfDefined(DEFAULT_OPTIONS, defaultOptions) as Required<ToastProps>;
  const [options, setOptions] = useState<Required<ToastProps>>(initialOptions);

  const onAutoHide = useCallback(() => {
    setIsVisible(false);
  }, []);

  const { startTimer, clearTimer } = useTimeout(onAutoHide, options.visibilityTime);

  const hide = () => {
    setIsVisible(false);
    clearTimer();
  };

  const show = useCallback((params: ToastProps) => {
    const {
      title,
      message,
      action,
      icon,
      backgroundColor,
      titleColor,
      messageColor,
      position = initialOptions.position,
      autoHide = initialOptions.autoHide,
      visibilityTime = initialOptions.visibilityTime,
      topOffset = initialOptions.topOffset,
      bottomOffset = initialOptions.bottomOffset,
      hideCloseButton,
      testID,
      isInModal,
    } = params;
    setData({
      title,
      message,
      action,
      icon,
      backgroundColor,
      titleColor,
      messageColor,
      hideCloseButton,
      testID,
      isInModal: isInModal || (getIsModalShowing?.() && !getIsClosingModal?.()),
    });
    setOptions(
      mergeIfDefined(initialOptions, {
        position,
        autoHide,
        visibilityTime,
        topOffset,
        bottomOffset,
      }) as Required<ToastProps>
    );
    setIsVisible(true);
  }, [initialOptions, getIsModalShowing, getIsClosingModal]);

  useEffect(() => {
    if (!isVisible) return;

    const { autoHide, position } = options;

    if (autoHide || position === "center") startTimer();
    else clearTimer();
  }, [isVisible, options, startTimer, clearTimer]);

  return {
    isVisible,
    data,
    options,
    show,
    hide
  };
};

const mergeIfDefined = (
  obj1: Record<string, unknown>,
  obj2: Record<string, unknown>
) => {
  const newObj = {
    ...obj1
  };
  Object.entries(obj2).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      newObj[key] = value;
    }
  });
  return newObj;
};
