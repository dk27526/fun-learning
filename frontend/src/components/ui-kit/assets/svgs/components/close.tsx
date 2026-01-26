import * as React from "react";
import Svg, { Path } from "react-native-svg";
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
      <Path
        d="M6.225 18.825l-1.05-1.05L10.95 12 5.175 6.225l1.05-1.05L12 10.95l5.775-5.775 1.05 1.05L13.05 12l5.775 5.775-1.05 1.05L12 13.05l-5.775 5.775z"
        fill={props.fill || "#000"}
      />
    </Svg>
  );
};

export default SvgComponent;
