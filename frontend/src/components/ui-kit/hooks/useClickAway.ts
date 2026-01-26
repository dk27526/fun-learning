import { useEffect, RefObject } from "react";

import { isNativeApp } from "../utils/platform";

export const useClickAway = (ref: RefObject<any>, callback?: () => void, enable = true) => {
  useEffect(() => {
    if (!enable) return;

    if (isNativeApp) return;

    const handleClickAway = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target) && callback) {
        callback();
      }
    };

    document.addEventListener("click", handleClickAway, { capture: true });

    return () => {
      document.removeEventListener("click", handleClickAway, { capture: true });
    };
  }, [enable, ref, callback]);
};
