import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SVGIconProps } from "./types";

const SvgComponent = (props: SVGIconProps) => (
  <Svg
    width={48}
    height={48}
    viewBox="0 0 48 48"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path d="M36 25.5H12c-.82 0-1.5-.68-1.5-1.5s.68-1.5 1.5-1.5h24c.82 0 1.5.68 1.5 1.5s-.68 1.5-1.5 1.5z" />
    <Path d="M24 37.5c-.82 0-1.5-.68-1.5-1.5V12c0-.82.68-1.5 1.5-1.5s1.5.68 1.5 1.5v24c0 .82-.68 1.5-1.5 1.5z" />
  </Svg>
);

export default SvgComponent;
