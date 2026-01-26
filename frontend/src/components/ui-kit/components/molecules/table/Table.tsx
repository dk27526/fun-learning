import { Box, LoadingIndicator, RTextProps } from "ui-kit/components/atoms";
import React, { ReactElement, useCallback, useMemo, useState } from "react";
import { ScrollView, StyleSheet, View, LayoutChangeEvent } from "react-native";
import TableRow from "./TableRow";
import TableHeader from "./TableHeader";

export interface ITableColumnProps {
  id: string,
  title?: string,
  flex?: number,
  width?: number,
  minWidth?: number,
  align?: "center" | "flex-start" | "flex-end",
  sort?: boolean,
  textProps?: RTextProps,
  render?: (record: any) => ReactElement,
}

interface ITableProps {
  columns: Array<ITableColumnProps>,
  data: Array<{ [key: string]: any }>,
  isLoading?: boolean,
  onPressSort?: (sortBy: string) => void,
  onPressRow?: (record: any) => void,
  currentSortBy?: string,
  titleProps?: RTextProps,
  renderRow?: (record: any, i: number) => ReactElement,
  testID?: string,
  headerType?: "transparent" | "colored",
}

const Table = (props: ITableProps) => {
  const { columns, data, isLoading, onPressSort, currentSortBy, titleProps, onPressRow, renderRow, testID, headerType = "colored" } = props;
  const [containerWidth, setContainerWidth] = useState(0);

  const isScroll = useMemo(() => {
    const minWidthRequired = columns.reduce((n, col) => n + (col.minWidth || col.width || 0), 0);
    return containerWidth <= minWidthRequired;
  }, [columns, containerWidth]);


  const rows = useMemo(() => {
    return (
      <>
        {data.map((row, i) => renderRow ? renderRow(row, i) : (
          <TableRow
            key={`row${i}`}
            rowIndex={i}
            columns={columns}
            rowData={row}
            onPress={onPressRow}
          />
        ))}
      </>
    );
  }, [columns, data, onPressRow, renderRow]);

  const onContainerLayout = useCallback((e: LayoutChangeEvent) => {
    setContainerWidth(e.nativeEvent.layout.width);
  }, []);

  const mainContent = useMemo(() => {
    return (
      <View>
        {headerType === "transparent" && (
          <TableHeader
            titleProps={titleProps}
            headerType="transparent"
            columns={columns}
            currentSortBy={currentSortBy}
            onPressSort={onPressSort}
          />
        )}
        <Box borderRadius="2x" overflow="hidden" borderWidth={1} testID={testID}>
          {headerType === "colored" && (
            <TableHeader
              titleProps={titleProps}
              headerType="colored"
              columns={columns}
              currentSortBy={currentSortBy}
              onPressSort={onPressSort}
            />
          )}
          {rows}
          {isLoading &&
            <Box alignItems="center" justifyContent="center" paddingVertical="10x">
              <LoadingIndicator color="primaryA" />
            </Box>
          }
        </Box>
      </View>
    );
  }, [headerType, titleProps, columns, currentSortBy, onPressSort, testID, rows, isLoading]);

  return (
    <View style={styles.container} onLayout={onContainerLayout}>
      {isScroll ?
        <ScrollView horizontal style={styles.container}>
          {mainContent}
        </ScrollView>
        :
        mainContent
      }
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default Table;
