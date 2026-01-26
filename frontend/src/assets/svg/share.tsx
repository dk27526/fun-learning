import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    //@ts-ignore
    xmlns="http://www.w3.org/2000/svg"
    width={14}
    height={12}
    fill="none"
    {...props}
  >
    <Path
      fill="#fff"
      d="M13.471 5.529 8.138.195A.667.667 0 0 0 7 .667V3.03a7.343 7.343 0 0 0-6.667 7.303v1a.666.666 0 0 0 1.19.413A7.64 7.64 0 0 1 6.78 9.047c.033-.004.116-.01.219-.017v2.303a.667.667 0 0 0 1.138.472L13.47 6.47a.667.667 0 0 0 0-.942ZM8.333 9.724v-1.39a.667.667 0 0 0-.666-.667c-.17 0-.864.033-1.042.056A9.333 9.333 0 0 0 1.701 9.69a6.009 6.009 0 0 1 5.966-5.356.667.667 0 0 0 .666-.666V2.276L12.057 6 8.333 9.724Z"
    />
  </Svg>
)
export default SvgComponent
