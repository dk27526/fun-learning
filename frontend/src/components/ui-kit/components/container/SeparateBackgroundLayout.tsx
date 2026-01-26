import {
  View,
  ViewProps,
} from "react-native";
import React, { ReactElement } from "react";
import { Box } from "../atoms";
import { ColorNameType } from "../../configs";

export type SeparateBackgroundLayoutProps = {
  upper: ReactElement;
  testID?: string;
  backgroundColor?: ColorNameType;
  overlapSize?: string;
  paddingHorizontal?: string;
} & Pick<ViewProps, "children">;

const SeparateBackgroundLayout = (props: SeparateBackgroundLayoutProps) => {
  const {
    upper,
    children,
    testID,
    backgroundColor = "purple950",
    overlapSize = "4x",
    paddingHorizontal = "4x",
  } = props;
  return (
    <View testID={testID}>
      <Box
        squareCorner
        backgroundColor={backgroundColor}
        paddingHorizontal={paddingHorizontal}
      >
        {upper}
      </Box>
      <Box
        paddingBottom={overlapSize}
        squareCorner
        backgroundColor={backgroundColor}
      />
      <Box
        moveUp={overlapSize}
        paddingHorizontal={paddingHorizontal}
        paddingVertical="0x"
        backgroundColor="transparent"
      >
        {children}
      </Box>
    </View>
  );
};

export default SeparateBackgroundLayout;
