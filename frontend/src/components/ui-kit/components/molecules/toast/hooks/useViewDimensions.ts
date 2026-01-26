import { useCallback, useState } from "react";
import { LayoutChangeEvent } from "react-native";

type UseViewDimensionsParams = {
  heightOffset?: number;
  widthOffset?: number;
};

const getLayoutValue = (key: "height" | "width") => (event: LayoutChangeEvent) =>
  event?.nativeEvent?.layout?.[key] ?? 0;

export const useViewDimensions = ({
  heightOffset = 0,
  widthOffset = 0
}: UseViewDimensionsParams = {}) => {
  const [height, setHeight] = useState(0);
  const [width, setWidth] = useState(0);

  const computeViewDimensions = useCallback(
    (event: LayoutChangeEvent) => {
      const h = getLayoutValue("height")(event);
      const w = getLayoutValue("width")(event);
      setHeight(h + heightOffset);
      setWidth(w + widthOffset);
    },
    [heightOffset, widthOffset]
  );

  return {
    computeViewDimensions,
    height,
    width
  };
};
