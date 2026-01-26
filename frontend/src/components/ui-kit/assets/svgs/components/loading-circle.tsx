import * as React from "react";
import Svg, { G, Path } from "react-native-svg";
import { SVGIconProps } from "./types";

function SvgComponent(props: SVGIconProps) {
  return (
    <Svg
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G fillRule="evenodd" clipRule="evenodd">
        <Path
          d="M16 4a12 12 0 100 24 12 12 0 000-24zm16 12A16 16 0 11.002 16 16 16 0 0132 16z"
          fill="#F4F6F7"
        />
        <Path d="M14 2a2 2 0 012-2 16 16 0 0116 16 2 2 0 11-4 0A12 12 0 0016 4a2 2 0 01-2-2z" />
      </G>
    </Svg>
  );
}

export default SvgComponent;
