import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SVGIconProps } from "./types";

const SvgComponent = (props: SVGIconProps) => {
  return (
    <Svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path d="M7.333 14A6.676 6.676 0 01.667 7.333 6.676 6.676 0 017.333.667 6.676 6.676 0 0114 7.333 6.676 6.676 0 017.333 14zm0-12.358a5.697 5.697 0 00-5.69 5.691 5.697 5.697 0 005.69 5.691 5.697 5.697 0 005.691-5.69 5.697 5.697 0 00-5.69-5.692z" fill={props.fill || "#000"} />
      <Path d="M14.478 15.333a.85.85 0 01-.607-.251l-2.289-2.288a.862.862 0 010-1.212.864.864 0 011.213 0l2.29 2.287a.862.862 0 010 1.213.85.85 0 01-.607.251z" fill={props.fill || "#000"} />
    </Svg>
  );
};

export default SvgComponent;
