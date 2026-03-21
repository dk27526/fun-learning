import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"

function SvgComponent(props) {
  return (
    <Svg
      width={42}
      height={42}
      viewBox="0 0 42 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G clipPath="url(#clip0_582_194)">
        <Path
          d="M40.462 15.87 27.188 2.596a8.764 8.764 0 00-12.376 0L1.54 15.871A5.21 5.21 0 000 19.582v17.18a5.25 5.25 0 005.25 5.25h31.5a5.25 5.25 0 005.25-5.25v-17.18a5.211 5.211 0 00-1.538-3.711ZM26.25 38.513h-10.5v-6.884a5.25 5.25 0 1110.5 0v6.884Zm12.25-1.75a1.75 1.75 0 01-1.75 1.75h-7v-6.884a8.75 8.75 0 10-17.5 0v6.884h-7a1.75 1.75 0 01-1.75-1.75v-17.18c.002-.463.186-.908.513-1.237l13.274-13.27a5.264 5.264 0 017.427 0L37.987 18.35c.326.328.51.77.513 1.232v17.18Z"
          fill={props.fill}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_582_194">
          <Path fill="#fff" d="M0 0h42v42H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default SvgComponent
