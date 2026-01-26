import * as React from "react"
import Svg, { SvgProps } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
  //@ts-ignore
    xmlns="http://www.w3.org/2000/svg"
    width={500}
    height={726.667}
    viewBox="0 0 375 545"
    {...props}
  />
)
export default SvgComponent
