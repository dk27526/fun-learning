import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"

const SvgComponent = (props: SvgProps) => (
  <Svg
    
    width={13}
    height={10}
    fill="none"
    {...props}
  >
    <Path
      fill="#6688CA"
      fillRule="evenodd"
      d="M4.907 9.541a.964.964 0 0 1-.684-.283L.803 5.841a.967.967 0 0 1 1.369-1.368l2.735 2.735 6.155-6.155a.967.967 0 0 1 1.368 1.368L5.59 9.262a.965.965 0 0 1-.683.279Z"
      clipRule="evenodd"
    />
  </Svg>
)
export default SvgComponent
