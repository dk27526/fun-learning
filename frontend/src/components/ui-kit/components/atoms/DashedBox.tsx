import React, { useMemo } from "react";
import { View, StyleSheet } from "react-native";
import Box, { BoxProps } from "./Box";
import DashedLine, { DashedLineProps } from "./DashedLine";

export interface DashedBoxProps extends BoxProps {
  lineProps?: DashedLineProps;
  flex?: number;
}

const DashedBox: React.FC<DashedBoxProps> = (props) => {
  const {
    borderWidth,
    borderColor,
    lineProps,
    children,
    flex,
    ...validBoxProps
  } = props;

  const combineLineProps = {
    thickness: borderWidth || 0.5,
    color: borderColor || "purple",
    ...lineProps,
  };

  const containerStyle = useMemo(() => [
    flex ? { flex } : styles.flexGrow
  ], [flex]);

  return (
    <View style={styles.column}>
      <DashedLine {...combineLineProps} />
      <View style={styles.row}>
        <DashedLine {...combineLineProps} isHorizontal={false} />
        <View style={containerStyle}>
          <Box
            squareCorner
            {...validBoxProps}
          >
            {children}
          </Box>
        </View>
        <DashedLine {...combineLineProps} isHorizontal={false} />
      </View>
      <DashedLine {...combineLineProps} />
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
  },
  column: {
    flexDirection: "column",
  },
  flexGrow: {
    flexGrow: 1,
  },
});

export default DashedBox;
