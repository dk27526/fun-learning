import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
  //@ts-ignore
    xmlns="http://www.w3.org/2000/svg"
    width={8}
    height={14}
    fill="none"
    {...props}
  >
    <Path
      fill="#313131"
      fillRule="evenodd"
      d="m2.208 7.031 5.674-5.673-.945-.945L.318 7.031l6.58 6.579.945-.945L2.208 7.03Z"
      clipRule="evenodd"
    />
  </Svg>
)
export default SvgComponent
