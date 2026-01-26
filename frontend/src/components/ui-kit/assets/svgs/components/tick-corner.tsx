import * as React from "react";
import Svg, { Path } from "react-native-svg";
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
      <Path d="M0 0h16a8 8 0 018 8v16L0 0z" fill={props.fill || "#9C3CE8"} />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19.197 5.47a.75.75 0 010 1.06l-3.667 3.667a.75.75 0 01-1.06 0L12.803 8.53a.75.75 0 111.06-1.06L15 8.606l3.136-3.136a.75.75 0 011.061 0z"
        fill="#fff"
      />
    </Svg>
  );
};

export default SvgComponent;
