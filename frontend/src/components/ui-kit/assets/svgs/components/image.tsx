import * as React from "react"
import Svg, { Path } from "react-native-svg"

function SvgComponent(props) {
  const { fill, otherProps } = props;
  return (
    <Svg
      width={56}
      height={56}
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...otherProps}
    >
      <Path
        d="M48.83 23.31C33.406 21.191 20.106 32.643 21 47.833m-5.834-29.166a4.667 4.667 0 109.335 0 4.667 4.667 0 00-9.335 0zM7 30.487c6.487-.898 12.308 2.236 15.456 7.234"
        stroke={fill || "#fff"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M7 21.933c0-5.226 0-7.84 1.017-9.837a9.333 9.333 0 014.079-4.079C14.093 7 16.706 7 21.933 7h12.134c5.226 0 7.84 0 9.837 1.017a9.333 9.333 0 014.079 4.079C49 14.093 49 16.706 49 21.933v12.134c0 5.226 0 7.84-1.017 9.837a9.333 9.333 0 01-4.079 4.079C41.907 49 39.294 49 34.067 49H21.933c-5.226 0-7.84 0-9.837-1.017a9.333 9.333 0 01-4.079-4.079C7 41.907 7 39.294 7 34.067V21.933z"
        stroke={fill || "#fff"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default SvgComponent
