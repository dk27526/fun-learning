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
    >
      <Path
        d="M13.625 4l-.978.733c-.231.173-.512.267-.8.267H9.608a1.052 1.052 0 00-.666 1.866l1.333 1.09a4 4 0 011.443 3.538l-.013.12c-.053.477-.17.945-.349 1.391l-.398.995M2.292 7l2.158-.36a1.333 1.333 0 011.535 1.535l-.09.538a2.227 2.227 0 001.2 2.355 1.666 1.666 0 01.872 1.897l-.342 1.368"
        stroke={props.fill || "#fff"}
        strokeWidth={1.3}
      />
      <Path
        d="M8.625 14.333a6.333 6.333 0 100-12.666 6.333 6.333 0 000 12.666z"
        stroke={props.fill || "#fff"}
        strokeWidth={1.3}
      />
    </Svg>
  )
}

export default SvgComponent
