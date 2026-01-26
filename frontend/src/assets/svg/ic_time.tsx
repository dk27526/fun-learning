import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"

const SvgComponent = (props: SvgProps) => (
  <Svg
    
    width={13}
    height={14}
    fill="none"
    {...props}
  >
    <Path
      fill={props.fill ? props.fill : "#A5A5A5"}
      fillRule="evenodd"
      d="M6.5.828a6.3 6.3 0 1 0 0 12.6 6.3 6.3 0 0 0 0-12.6Zm0 11.372a5.077 5.077 0 1 1 5.078-5.075A5.077 5.077 0 0 1 6.5 12.2Zm1.57-2.648a.307.307 0 0 0 .43-.066l.477-.658a.3.3 0 0 0-.07-.428l-1.7-1.234v-3.6a.306.306 0 0 0-.3-.3h-.813a.306.306 0 0 0-.3.3v4.17c0 .096.046.187.124.245L8.07 9.552Z"
      clipRule="evenodd"
    />
  </Svg>
)
export default SvgComponent
