import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SVGIconProps } from "./types";

function SvgComponent(props: SVGIconProps) {
  return (
    <Svg
      width={10}
      height={10}
      viewBox="0 0 10 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.227 4.5c-.863 0-1.32-1.02-.748-1.664L4.253.84a1 1 0 011.494 0l1.774 1.995c.573.645.115 1.664-.748 1.664H3.227zM6.773 5.5c.863 0 1.32 1.02.748 1.664L5.747 9.16a1 1 0 01-1.494 0L2.479 7.164C1.906 6.52 2.364 5.5 3.227 5.5h3.546z"
        fill={props.fill || "#707A8A"}
      />
    </Svg>
  );
}

export default SvgComponent;
