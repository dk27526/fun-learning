import { Box, RText, Row } from "ui-kit/components/atoms";
import React, { useCallback } from "react";
import { ITableColumnProps } from "./Table";
import { RowProps } from "ui-kit/components/atoms/Row";
import { StyleSheet, View } from "react-native";
import { useHover } from "ui-kit/hooks";

interface ITableRowProps extends RowProps {
  columns: Array<ITableColumnProps>,
  rowIndex: number,
  rowData?: any,
  onPress?: (record: any) => void,
}

const TableRow = (props: ITableRowProps) => {
  const { columns, rowData, rowIndex, onPress, ...restProps } = props;
  const [hoverProps = {}, isHovered] = useHover();

  const onPressRow = useCallback(() => {
    onPress?.(rowData);
  }, [rowData, onPress]);

  return (
    <Box
      {...hoverProps}
      {...restProps}
      squareCorner
      onPress={onPressRow}
      backgroundColor={isHovered ? "black25" : "white"}
      borderTopWidth={rowIndex > 0 ? 1 : 0}
    >
      <Row alignItems="center">
        {columns.map((col, j) => {
          let content = <RText></RText>;
          const renderValue = rowData?.[col.id];

          const cellStyle = [
            styles.cell,
            {
              flex: col.flex,
              width: col.width,
              minWidth: col.minWidth,
              alignItems: col.align,
            }
          ];

          if (col.render) content = col.render(rowData);
          else content = <RText>{renderValue}</RText>;

          return (
            <View style={cellStyle} key={`cell${rowIndex}${j}`}>
              {content}
            </View>
          );
        })}
      </Row>
    </Box>
  );
};

const styles = StyleSheet.create({
  cell: {
    paddingVertical: 24,
    paddingHorizontal: 8,
  }
});

export default TableRow;
