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
      <G clipPath="url(#clip0_2375_939)" fill={props.fill || "#685A75"}>
        <Path d="M14.25 10.5a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5zm0-3a.75.75 0 110 1.5.75.75 0 010-1.5z" />
        <Path d="M19.5 3h-15A1.5 1.5 0 003 4.5v15A1.5 1.5 0 004.5 21h15a1.5 1.5 0 001.5-1.5v-15A1.5 1.5 0 0019.5 3zm0 16.5h-15V15l3.75-3.75 4.193 4.193a1.5 1.5 0 002.114 0l1.193-1.193L19.5 18v1.5zm0-3.623l-2.692-2.692a1.5 1.5 0 00-2.115 0L13.5 14.377l-4.193-4.192a1.5 1.5 0 00-2.115 0L4.5 12.877V4.5h15v11.377z" />
      </G>
    </Svg>
  );
};

export default SvgComponent;
