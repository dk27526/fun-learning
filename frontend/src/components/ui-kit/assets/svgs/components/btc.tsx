import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SVGIconProps } from "./types";

function SvgComponent(props: SVGIconProps) {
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
        d="M16.2 6.4c-.8-3.2-3.2-4.8-6.4-4.8-4.8 0-8.8 4-8.8 8.8s4 8.8 8.8 8.8c3.2 0 5.6-1.6 6.4-4.8h2.4c-.8 4.8-5.6 8-10.4 8C3.6 22.4 0 18.8 0 14.4S3.6 6.4 8 6.4c4.8 0 9.6 3.2 10.4 8h-2.2zm-6.4 2.4h2.4v1.6h-2.4v1.6h2.4v1.6h-2.4v-4.8zm0-1.6v1.6h-1.6v-1.6h1.6zm4 0v1.6h1.6v-1.6h-1.6z"
        fill={props.fill || "#000"}
      />
    </Svg>
  );
}

export default SvgComponent;
