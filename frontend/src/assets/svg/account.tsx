import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"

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
        d="M13.726 12.129c0 2.197-3.013 2.451-5.279 2.451h-.162c-1.444-.004-5.119-.095-5.119-2.465 0-2.152 2.893-2.44 5.141-2.45h.302c1.444.003 5.117.094 5.117 2.464zm-5.279-1.465c-2.84 0-4.28.488-4.28 1.451 0 .972 1.44 1.465 4.28 1.465 2.84 0 4.28-.488 4.28-1.451 0-.972-1.44-1.465-4.28-1.465zm0-9.33a3.543 3.543 0 013.54 3.54 3.543 3.543 0 01-3.54 3.538h-.021a3.533 3.533 0 01-3.52-3.54 3.544 3.544 0 013.541-3.539zm0 .951a2.591 2.591 0 00-2.589 2.588 2.582 2.582 0 002.57 2.588l.02.476v-.476a2.59 2.59 0 002.586-2.588 2.59 2.59 0 00-2.587-2.588z"
        fill={props.fill}
      />
    </Svg>
  )
}

export default SvgComponent
