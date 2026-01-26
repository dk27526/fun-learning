import * as React from "react";
import Svg, { Ellipse, Path } from "react-native-svg";
const SVGComponent = (props) => (
  <Svg
    width={56}
    height={56}
    viewBox="0 0 56 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Ellipse cx={27.5} cy={28} rx={27.5} ry={28} fill="#FFAC33" />
    <Path
      d="M28 38.5V17.5M38.5 28H17.5"
      stroke="white"
      strokeWidth={4}
      strokeLinecap="round"
    />
  </Svg>
);
export default SVGComponent;
