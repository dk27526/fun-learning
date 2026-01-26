import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SVGIconProps } from "./types";

const SvgComponent = (props: SVGIconProps) => (
  <Svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M8.378 19.444L7 18.067l6.344-6.345L7 5.378 8.378 4l7.722 7.722-7.722 7.722z"
      fill={props.fill || "#000"}
    />
  </Svg>
);

export default SvgComponent;
