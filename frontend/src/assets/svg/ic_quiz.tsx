import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"

const SvgComponent = (props: SvgProps) => (
  <Svg
    
    width={40}
    height={40}
    fill="none"
    {...props}
  >
    <Path
      fill="#345FB4"
      fillRule="evenodd"
      d="M23.722.5v5.863h-2.314a2.314 2.314 0 0 0 0 4.629h2.314v5.786h6.943v-3.471a1.157 1.157 0 0 1 2.314 0v3.472H40V.5H23.722ZM5.746 24.879a2.314 2.314 0 1 0 4.629 0v-2.314h5.246v-5.786h-2.314a1.157 1.157 0 1 1 0-2.314h2.314V7.521H.5v15.044h5.246v2.314ZM27.81 24.879v-2.314a2.315 2.315 0 0 0-4.628 0v2.314h-5.246v2.932a4.629 4.629 0 0 1 0 9.258v2.932H32.98V24.879h-5.17Z"
      clipRule="evenodd"
    />
    <Path
      fill="#345FB4"
      fillRule="evenodd"
      d="M17.936 34.754a2.314 2.314 0 1 0 0-4.629h-2.315v-5.246h-2.932a4.629 4.629 0 0 1-9.258 0H.5V40h15.121v-5.246h2.315Z"
      clipRule="evenodd"
    />
  </Svg>
)
export default SvgComponent
