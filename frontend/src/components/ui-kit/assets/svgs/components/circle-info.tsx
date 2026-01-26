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
        opacity={0.2}
        d="M8 14.667A6.667 6.667 0 108 1.333a6.667 6.667 0 000 13.334z"
        fill="#707A8A"
      />
      <Path
        d="M8 11.163c.273 0 .5-.226.5-.5V7.33c0-.273-.227-.5-.5-.5s-.5.227-.5.5v3.333c0 .274.227.5.5.5zM8.613 5.243a.77.77 0 00-.14-.22.77.77 0 00-.22-.14.667.667 0 00-.506 0 .77.77 0 00-.22.14.77.77 0 00-.14.22.664.664 0 00-.054.254c0 .086.02.173.054.253.033.087.08.153.14.22a.77.77 0 00.22.14c.08.033.166.053.253.053s.173-.02.253-.053a.77.77 0 00.22-.14.688.688 0 00.14-.22.664.664 0 00.054-.253.664.664 0 00-.054-.254z"
        fill="#22242A"
      />
    </Svg>
  )
}

export default SvgComponent;
