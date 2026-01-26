import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SVGIconProps } from "./types";

const SvgComponent = (props: SVGIconProps) => {
  return (
    <Svg
      width={10}
      height={10}
      viewBox="0 0 10 10"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.773 2.75c.863 0 1.32 1.02.748 1.664L5.747 6.41a1 1 0 01-1.494 0L2.479 4.414c-.573-.645-.115-1.664.748-1.664h3.546z"
        fill={props.fill || "#707A8A"}
        />
    </Svg>
  );
};

export default SvgComponent;
