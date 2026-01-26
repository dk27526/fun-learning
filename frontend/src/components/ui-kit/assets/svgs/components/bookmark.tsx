import * as React from "react"
import Svg, { Path } from "react-native-svg"

function SvgComponent(props) {
  return (
    <Svg
      width={17}
      height={16}
      viewBox="0 0 17 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.3 1.333c2.262 0 3.56 1.12 3.56 3.07v9.69c0 .407-.21.773-.562.978-.35.205-.773.209-1.128.009l-3.973-2.245-4.01 2.25a1.124 1.124 0 01-1.126-.011 1.12 1.12 0 01-.561-.977V4.28c0-1.874 1.298-2.948 3.561-2.948h4.24zm0 1H6.062c-1.699 0-2.561.655-2.561 1.948v9.816c0 .062.036.096.066.114.03.018.077.032.132.001l4.255-2.387a.502.502 0 01.49.001l4.218 2.383a.125.125 0 00.133-.001.128.128 0 00.065-.115V4.327c-.005-.574-.116-1.994-2.558-1.994zm.293 3.486a.5.5 0 010 1H5.715a.5.5 0 010-1h4.878z"
        fill={props.fill || "#fff"}
      />
    </Svg>
  )
}

export default SvgComponent
