import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SVGIconProps } from "./types";

function SvgComponent(props: SVGIconProps) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M12 13.488l5.207 5.207a1.06 1.06 0 001.488 0 1.06 1.06 0 000-1.488L13.488 12l5.207-5.207a1.06 1.06 0 000-1.488 1.06 1.06 0 00-1.488 0L12 10.512 6.793 5.305a1.06 1.06 0 00-1.488 0 1.06 1.06 0 000 1.488L10.512 12l-5.207 5.207a1.06 1.06 0 000 1.488 1.06 1.06 0 001.488 0L12 13.488z"
        fill={props.fill || "#fff"}
      />
    </Svg>
  );
}

export default SvgComponent;
