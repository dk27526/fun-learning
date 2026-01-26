import * as React from "react"
import Svg, { SvgProps, Rect, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    //@ts-ignore
    xmlns="http://www.w3.org/2000/svg"
    width={19}
    height={18}
    fill="none"
    {...props}
  >
    <Rect width={18} height={18} x={0.5} fill="#999" rx={8} />
    <Path
      fill="#fff"
      d="M5.618 13V4.082h3.328c.936 0 1.733.156 2.392.468a3.23 3.23 0 0 1 1.508 1.456c.355.65.533 1.495.533 2.535 0 1.023-.178 1.863-.533 2.522a3.299 3.299 0 0 1-1.508 1.469c-.659.312-1.456.468-2.392.468H5.618Zm1.235-1.066H8.92c.494 0 .936-.06 1.326-.182a2.68 2.68 0 0 0 1.001-.585c.277-.26.485-.594.624-1.001.147-.416.221-.91.221-1.482v-.26c0-.59-.074-1.088-.221-1.495a2.4 2.4 0 0 0-.624-1.014 2.436 2.436 0 0 0-.988-.572 4.229 4.229 0 0 0-1.339-.195H6.853v6.786Z"
    />
  </Svg>
)
export default SvgComponent
