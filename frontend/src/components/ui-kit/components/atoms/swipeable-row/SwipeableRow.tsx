import React, { ReactElement } from "react";
import { View } from "react-native";

interface SwipeableRowProps {
  testID?: string;
  children?: ReactElement;
}

const SwipeableRow = ({ testID, children }: SwipeableRowProps) => {
  return <View testID={testID}>{children}</View>;
};

export default SwipeableRow;
