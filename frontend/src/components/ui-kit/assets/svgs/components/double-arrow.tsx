import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SVGIconProps } from "./types";

const SvgComponent = (props: SVGIconProps) => {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path d="M6.375 17.975l-1.05-1.05 4.95-4.95-4.95-4.95 1.05-1.05 6 6-6 6zm6.325 0l-1.05-1.05 4.95-4.95-4.95-4.95 1.05-1.05 6 6-6 6z" />
    </Svg>
  );
};

export default SvgComponent;
