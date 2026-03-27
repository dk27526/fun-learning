import * as React from "react"
import Svg, { Path } from "react-native-svg"

function SvgComponent(props) {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={64}
      height={64}
      viewBox="0 0 32 32"
      fill="none"
      {...props}
    >
      <Path
        d="M16 7C9.925 7 5 10.925 5 17s4.925 10 11 10 11-3.925 11-10S22.075 7 16 7zm0 18c-5.299 0-9-3.29-9-8s3.701-8 9-8c.623 0 1.221.049 1.796.137.127.262.204.553.204.863a2.002 2.002 0 0 1-3.414 1.414l-1.415 1.415A4 4 0 0 0 20 10c0-.096-.021-.186-.028-.28C23.054 10.932 25 13.59 25 17c0 4.71-3.701 8-9 8zm-4-8h2v2h-2v-2zm6 0h2v2h-2v-2z"
        fill={props.fill || "#111918"}
      />
    </Svg>
  )
}

export default SvgComponent
