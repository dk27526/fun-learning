import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
    <Svg
        //@ts-ignore
        xmlns="http://www.w3.org/2000/svg"
        width={7}
        height={14}
        fill="none"
        {...props}
    >
        <Path
            fill="#999"
            d="M.334 4.991h6a.334.334 0 0 0 .274-.523l-3-4.333c-.124-.18-.424-.18-.548 0l-3 4.333a.333.333 0 0 0 .274.523ZM.334 8.324h6a.334.334 0 0 1 .274.523l-3 4.334c-.124.18-.424.18-.548 0l-3-4.334a.333.333 0 0 1 .274-.523Z"
        />
    </Svg>
)
export default SvgComponent
