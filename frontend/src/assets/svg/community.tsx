import * as React from "react"
import Svg, { Path } from "react-native-svg"

const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path
      stroke={props.fill}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="m13.413 15-2.87-4.066c-.458-.648-.687-.972-.968-1.081a1 1 0 0 0-.76.015c-.277.12-.493.453-.923 1.119l-3.635 5.617a2.101 2.101 0 0 0-.177.3 1 1 0 0 0-.064.22C4 17.209 4 17.297 4 17.472L4 20h16v-2.54c0-.17 0-.257-.013-.34a1.004 1.004 0 0 0-.062-.215c-.032-.077-.078-.15-.169-.295l-.966-1.54c-.854-1.36-1.28-2.04-1.835-2.289a2 2 0 0 0-1.533-.042c-.567.218-1.03.874-1.957 2.187l-.052.074Zm0 0 3.541 5m3.047-14a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"
    />
  </Svg>
)
export default SvgComponent
