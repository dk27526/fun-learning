import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SVGIconProps } from "./types";

function SvgComponent(props: SVGIconProps) {
  return (
    <Svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13.805 3.529c.26.26.26.682 0 .942L6.47 11.805a.667.667 0 01-.942 0L2.195 8.47a.667.667 0 11.943-.942L6 10.39l6.862-6.861c.26-.26.682-.26.943 0z"
      />
    </Svg>
  );
}

export default SvgComponent;
