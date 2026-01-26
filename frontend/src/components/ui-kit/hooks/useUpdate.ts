import { useRef, useEffect, EffectCallback, DependencyList } from "react";

export const useUpdate = (fn: EffectCallback, deps: DependencyList) => {
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
    } else {
      fn();
    }
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
};
