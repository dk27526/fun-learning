import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"

const SvgComponent = (props: SvgProps) => (
  <Svg
    
    width={12}
    height={21}
    fill="none"
    {...props}
  >
    <Path
      fill="#fff"
      fillRule="evenodd"
      d="M9.537 20.583.292 11.446a.975.975 0 0 1 0-1.392L9.537.917a1.456 1.456 0 0 1 2.041 0 1.415 1.415 0 0 1 0 2.016L3.67 10.75l7.91 7.815a1.417 1.417 0 0 1 0 2.017 1.456 1.456 0 0 1-2.042 0"
      clipRule="evenodd"
    />
  </Svg>
)
export default SvgComponent
