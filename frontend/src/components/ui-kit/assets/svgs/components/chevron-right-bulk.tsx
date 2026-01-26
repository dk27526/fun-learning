import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SVGIconProps } from "./types";

const SvgComponent = (props: SVGIconProps) => (
  <Svg
    width={12}
    height={12}
    viewBox="0 0 12 12"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path d="M6.615 4.26L4.09 6.155V8.96c0 .48.58.72.92.38L7.6 6.75a1.065 1.065 0 000-1.505l-.985-.985z" />
    <Path d="M4.09 3.04v3.115L6.615 4.26 5.01 2.655a.541.541 0 00-.92.385z" />
  </Svg>
);

export default SvgComponent;
