import React, { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import ToastUI from "./ToastUI";
import { ToastProps, ToastRef } from "./types";
import { useToast } from "./hooks";

const Toast = (props: ToastProps) => {
  const toastRef = useRef<ToastRef | null>(null);

  const setRef = useCallback((ref: ToastRef | null) => {
    if (ref) {
      toastRef.current = ref;
      addNewRef(ref);
    } else {
      removeOldRef(toastRef.current);
    }
  }, []);

  return (
    <ToastRoot ref={setRef} {...props} />
  );
};

const ToastRoot = forwardRef((props: ToastProps, ref) => {
  const { ...defaultOptions } = props;
  const { show, hide, isVisible, options, data } = useToast({ defaultOptions });

  useImperativeHandle(ref, useCallback(() => ({
    show,
    hide
  }), [hide, show]));

  return (
    <ToastUI
      isVisible={isVisible}
      options={options}
      data={data}
      hide={hide}
    />
  );
});

type ToastRefObj = {
  current: ToastRef | null;
};

let refs: ToastRefObj[] = [];

const addNewRef = (newRef: ToastRef) => {
  refs.push({ current: newRef });
};

const removeOldRef = (oldRef: ToastRef | null) => {
  refs = refs.filter((r) => r.current !== oldRef);
};

const getRef = () => {
  const reversePriority = [...refs].reverse();
  const activeRef = reversePriority.find((ref) => ref?.current !== null);
  if (!activeRef) {
    return null;
  }
  return activeRef.current;
};

Toast.show = (params: ToastProps) => {
  getRef()?.show(params);
};

Toast.hide = () => {
  getRef()?.hide();
};

export default Toast;
