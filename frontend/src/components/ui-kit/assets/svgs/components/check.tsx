import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SVGIconProps } from "./types";

function SvgComponent(props: SVGIconProps) {
  return (
    <Svg
      width={14}
      height={14}
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.374 2.793a1 1 0 010 1.414l-6.417 6.417a1 1 0 01-1.414 0L1.626 7.707A1 1 0 113.04 6.293l2.21 2.21 5.71-5.71a1 1 0 011.414 0z"
      />
    </Svg>
  );
}

export default SvgComponent;
