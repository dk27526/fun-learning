import { Icon, RText, RTextProps, RView, Space } from "ui-kit/components/atoms";
import React, { useMemo } from "react";
import { Pressable, View } from "react-native";
import { COLOR_NAMES } from "ui-kit/configs";
import { useConfigColors } from "ui-kit/components/provider";
import { ITableColumnProps } from "./Table";

interface ITableHeaderProps {
  columns: Array<ITableColumnProps>,
  headerType?: "transparent" | "colored",
  titleProps?: RTextProps,
  onPressSort?: (sortBy: string) => void,
  currentSortBy?: string,
}

interface ITableHeaderItemProps {
  onPressSort?: (sortBy: string) => void,
  currentSortBy?: string,
  col: ITableColumnProps,
  index?: number,
  titleProps?: RTextProps,
  headerType?: "transparent" | "colored",
}

const TableHeaderItem = (props: ITableHeaderItemProps) => {
  const { currentSortBy, onPressSort, col, titleProps, headerType } = props;
  const colors = useConfigColors();
  const { id } = col;
  const isSortUp = currentSortBy === id;
  const isSortDown = currentSortBy === `${id}_desc`;

  const onPress = () => {
    if (!isSortUp && !isSortDown) onPressSort?.(id);
    if (isSortUp) onPressSort?.(`${id}_desc`);
    if (isSortDown) onPressSort?.(id);
  };
  const WrapComponent = col.sort ? Pressable : View;

  const cellStyle = useMemo(() => [
    {
      paddingHorizontal: 8,
      paddingVertical: 12,
      flex: col.flex,
      width: col.width,
      minWidth: col.minWidth,
      alignItems: col.align,
      backgroundColor: headerType === "colored" ? colors.black50 : undefined,
    },
  ], [col.align, col.flex, col.width, col.minWidth, colors, headerType]);

  const iconSort = useMemo(() => {
    if (isSortUp) return "sort-up";
    return isSortDown ? "sort-down" : "sort";
  }, [isSortDown, isSortUp]);

  return (
    <WrapComponent
      style={cellStyle}
      onPress={col.sort ? onPress : undefined}
      nativeID="table-header"
    >
      <RView alignItems="center" flexDirection="row">
        <RText type="l3" color={COLOR_NAMES.contentSecondary} {...titleProps}>{col.title || ""}</RText>
        {col.sort &&
          <>
            <Space size="1x" horizontal />
            <Icon name={iconSort} color="gray" />
          </>
        }
      </RView>
    </WrapComponent>
  );
};

const TableHeader = (props: ITableHeaderProps) => {
  const { columns, titleProps, onPressSort, currentSortBy, headerType } = props;
  return (
    <RView flexDirection="row">
      {columns.map((col, i) => (
        <TableHeaderItem
          index={i}
          key={`col${i}`}
          onPressSort={onPressSort}
          currentSortBy={currentSortBy}
          col={col}
          headerType={headerType}
          {...titleProps}
        />
      ))}
    </RView>
  );
};

export default TableHeader;
