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
      <Path d="M6.525 21c-.4 0-.75-.15-1.05-.45-.3-.3-.45-.65-.45-1.05V5.25H4v-1.5h4.7V3h6.6v.75H20v1.5h-1.025V19.5c0 .4-.15.75-.45 1.05-.3.3-.65.45-1.05.45H6.525zm10.95-15.75H6.525V19.5h10.95V5.25zm-8.3 12.1h1.5V7.375h-1.5v9.975zm4.15 0h1.5V7.375h-1.5v9.975zm-6.8-12.1V19.5 5.25z" />
    </Svg>
  );
};

export default SvgComponent;
