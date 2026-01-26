import { useState, useEffect } from "react";
import { Dimensions } from "react-native";

import { isNativeApp } from "../utils/platform";

const isPortrait = () => {
  const dim = Dimensions.get(isNativeApp ? "screen" : "window");
  return dim.height >= dim.width;
};

export const useOrientation = () => {
  const [orientation, setOrientation] = useState<"PORTRAIT" | "LANDSCAPE">(
    isPortrait() ? "PORTRAIT" : "LANDSCAPE",
  );

  useEffect(() => {
    const onChange = () => setOrientation(isPortrait() ? "PORTRAIT" : "LANDSCAPE");

    const unsubcription: any = Dimensions.addEventListener("change", onChange);

    return () => {
      if (typeof unsubcription?.remove === "function") {
        unsubcription.remove();
      } else if (typeof unsubcription === "function") {
        unsubcription();
      }
    };
  }, []);

  return orientation;
};
