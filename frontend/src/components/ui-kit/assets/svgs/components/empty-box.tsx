import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SVGIconProps } from "./types";

function SvgComponent(props: SVGIconProps) {
  return (
    <Svg 
      width={47}
      height={40}
      viewBox="0 0 47 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M34.928 0H12.072L.643 22.857V40h45.714V22.857L34.93 0zM43.5 25.714v11.429h-40V25.714h7.04l5.717 8.572h14.486l5.715-8.572H43.5zM13.837 2.857l-10 20h8.233l5.716 8.572h11.428l5.715-8.572h8.233l-10-20H13.837z"
        fill={props.fill || "#A6A3A8"}
      />
    </Svg>
  );
}

export default SvgComponent;
