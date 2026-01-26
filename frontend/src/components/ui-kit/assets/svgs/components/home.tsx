import * as React from "react"
import Svg, { Path } from "react-native-svg"

function SvgComponent(props) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M10.377 3.202a2.497 2.497 0 013.183-.057l.002.001 6.659 5.28h0c.431.359.68.886.68 1.441v8.711c0 .748-.3 1.466-.836 1.996a2.863 2.863 0 01-2.02.826h-1.962a.632.632 0 01-.446-.184.614.614 0 01-.18-.439v-3.061a2.01 2.01 0 00-.595-1.426 2.03 2.03 0 00-1.43-.588H10.56a2.019 2.019 0 00-2.024 2.014v2.623l-.024.009-.003.43a.632.632 0 01-.636.622H5.956C4.375 21.4 3.1 20.13 3.1 18.57V9.88a1.874 1.874 0 01.733-1.44l.009-.007 6.518-5.217.008-.007.009-.007z"
        stroke="#fff"
        strokeWidth={1.2}
      />
    </Svg>
  )
}

export default SvgComponent