import * as React from "react";
import Svg, { G, Path } from "react-native-svg";
import { SVGIconProps } from "./types";

const SvgComponent = (props: SVGIconProps) => {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G clipPath="url(#clip0_2139_9267)">
        <Path
          d="M20.587 11.332l-16.5-8.25a.75.75 0 00-.81.09.75.75 0 00-.247.75l1.988 7.328H13.5v1.5H5.018L3 20.055a.75.75 0 00.75.945.75.75 0 00.338-.082l16.5-8.25a.75.75 0 000-1.335z"
          fill={props.fill || "#9B59B6"}
        />
      </G>
    </Svg>
  );
};

export default SvgComponent;
