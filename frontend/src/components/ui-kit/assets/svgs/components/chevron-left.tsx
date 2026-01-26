import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SVGIconProps } from "./types";

const SvgComponent = (props: SVGIconProps) => (
  <Svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M14.622 20.444L16 19.067l-6.344-6.345L16 6.378 14.622 5 6.9 12.722l7.722 7.722z"
      fill={props.fill || "#000"}
    />
  </Svg>
);

export default SvgComponent;
