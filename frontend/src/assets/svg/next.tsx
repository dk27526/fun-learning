import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
    <Svg
        //@ts-ignore
        xmlns="http://www.w3.org/2000/svg"
        width={8}
        height={14}
        fill="none"
        {...props}
    >
        <Path
            fill="#313131"
            fillRule="evenodd"
            d="M6.11 6.993.436 12.666l.945.945L8 6.993 1.42.414l-.945.945L6.11 6.993Z"
            clipRule="evenodd"
        />
    </Svg>
)
export default SvgComponent
