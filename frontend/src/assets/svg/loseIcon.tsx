import * as React from "react"
import Svg, { SvgProps, Rect, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
  //@ts-ignore
    xmlns="http://www.w3.org/2000/svg"
    width={19}
    height={18}
    fill="none"
    {...props}
  >
    <Rect width={18} height={18} x={0.5} fill="#FF5151" rx={8} />
    <Path fill="#fff" d="M7.118 13V4.082h1.235v7.839h4.433V13H7.118Z" />
  </Svg>
)
export default SvgComponent
