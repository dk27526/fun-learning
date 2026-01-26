import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"

const SvgComponent = (props: SvgProps) => (
  <Svg
    width={26}
    height={19}
    fill="none"
    {...props}
  >
    <Path
      fill="#fff"
      fillRule="evenodd"
      d="M17.23 1.205a.907.907 0 0 0-1.288 1.276l6.534 6.534H.912a.9.9 0 0 0-.9.9.908.908 0 0 0 .9.915h21.564l-6.534 6.525a.925.925 0 0 0 0 1.29.9.9 0 0 0 1.289 0l8.08-8.084a.887.887 0 0 0 0-1.276l-8.081-8.08Z"
      clipRule="evenodd"
    />
  </Svg>
)
export default SvgComponent
