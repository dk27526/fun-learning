import { useCallback, useEffect, useRef } from "react";

export const useTimeout = (cb: () => void, delayMs = 0) => {
  const ref = useRef<NodeJS.Timeout>();

  const clearTimer = useCallback(() => {
    if (ref.current) {
      clearTimeout(ref.current);
      ref.current = undefined;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimer();
    ref.current = setTimeout(() => {
      cb();
      ref.current = undefined;
    }, delayMs);
  }, [clearTimer, delayMs, cb]);

  useEffect(() => () => clearTimer(), [clearTimer]);

  return {
    startTimer,
    clearTimer,
    isActive: ref.current !== undefined
  };
};
