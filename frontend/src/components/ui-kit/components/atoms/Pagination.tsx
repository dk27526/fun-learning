import React, { memo, useCallback, useEffect, useMemo, useState } from "react";
import { View, StyleSheet, Pressable, ViewStyle } from "react-native";
import { useConfigPagination, useConfigColors } from "../provider";
import { getHexColor } from "../../configs";
import RText from "./RText";
import Icon from "./Icon";
import Space from "./Space";

type PositionType = "center" | "left";

interface Props {
  type?: "list" | "label";
  count: number;
  size?: "small" | "medium";
  visiblePageCount?: number;
  label?: {
    position?: PositionType;
    text?: string;
  };
  prevString?: string;
  nextString?: string;
  page?: number;
  onChange?: (page: number) => void;
  testID?: string;
}

const VISIBLE_PAGE_COUNT = 5;

const Pagination = (props : Props) => {
  const {
    type = "list",
    count,
    size = "medium",
    visiblePageCount = VISIBLE_PAGE_COUNT,
    label: {
      position: labelPosition = "center",
      text: labelText, // String template e.g `Page {{current}}/{{total}}`
    } = {},
    prevString,
    nextString,
    page: pageProp,
    onChange,
    testID,
  } = props;
  const [currentPage, setCurrentPage] = useState(0);
  const paginationArr = Array.from(Array(count).keys());
  const prevDisabled = currentPage === 0;
  const nextDisabled = currentPage === count - 1;
  const colors = useConfigColors();
  const configs = useConfigPagination();
  const configBySize = configs?.sizes?.[size] || configs?.sizes?.["medium"];

  useEffect(() => {
    if (!pageProp && pageProp !== 0) return;

    setCurrentPage(pageProp - 1);
  }, [pageProp]);

  const goPrev = useCallback(() => {
    if (prevDisabled) return;

    if (onChange) onChange(currentPage + 1 - 1);
    else setCurrentPage(currentPage - 1);
  }, [currentPage, prevDisabled, onChange]);

  const goNext = useCallback(() => {
    if (nextDisabled) return;

    if (onChange) onChange(currentPage + 1 + 1);
    else setCurrentPage(currentPage + 1);
  }, [currentPage, nextDisabled, onChange]);

  const goToPage = useCallback((page: number) => {
    if (currentPage === page) return;

    if (onChange) onChange(page + 1);
    else setCurrentPage(page);
  }, [currentPage, onChange]);

  const paginationStyle = useMemo(() => ([
    styles.pagination,
    {
      height: configBySize?.height,
      borderWidth: type === "list" ? 1 : 0,
      borderRadius: configs?.borderRadius,
      borderColor: getHexColor(colors, configs?.borderColor),
      backgroundColor: getHexColor(colors, configs?.backgroundColor),
      width: type === "list" ? "auto" : "100%",
    }
  ]), [configs, colors, type, configBySize]);

  const dividerStyle = useMemo(() => ([
    styles.divider,
    {
      backgroundColor: getHexColor(colors, configs?.borderColor),
    },
  ]), [configs, colors]);

  const navigationStyle = useMemo(() => ([
    styles.item,
    {
      borderWidth: type === "label" ? 1 : 0,
      borderColor: getHexColor(colors, configs?.borderColor),
      borderRadius: configs?.borderRadius,
      paddingHorizontal: configBySize?.paddingHorizontal,
    },
  ]), [colors, configs, type, configBySize]);

  const prevNavigationStyle = useMemo(() => ([
    navigationStyle,
    {
      borderTopRightRadius: labelPosition === "left" ? 0 : configs.borderRadius,
      borderBottomRightRadius: labelPosition === "left" ? 0 : configs.borderRadius,
    },
    prevDisabled && styles.disabled,
  ]), [configs, labelPosition, navigationStyle, prevDisabled]);

  const nextNavigationStyle = useMemo(() => ([
    navigationStyle,
    {
      borderTopLeftRadius: labelPosition === "left" ? 0 : configs.borderRadius,
      borderBottomLeftRadius: labelPosition === "left" ? 0 : configs.borderRadius,
      marginLeft: labelPosition === "left" ? -1 : 0,
    },
    nextDisabled && styles.disabled,
  ]), [configs, labelPosition, navigationStyle, nextDisabled]);

  const labelTextStr = labelText
      ? labelText.replace("{{current}}", `${currentPage + 1}`)
        .replace("{{total}}", `${count}`)
      : "";

  return (
    <View style={paginationStyle as any} testID={testID}>
      {type === "label" && labelPosition === "left" && !!labelTextStr && (
        <View style={styles.label}>
          <RText type={configs.labelType} color="contentPrimary">
            {labelTextStr}
          </RText>
        </View>
      )}
      <Pressable
        style={prevNavigationStyle}
        onPress={goPrev}
        testID="pagination-prev"
      >
        <Icon name="arrow-left" color="contentPrimary" size={20} />
        {prevString && (
          <>
            <Space size="2x" horizontal />
            <RText
              type={configs.labelType}
              color="contentPrimary"
              fontWeight="semibold"
            >
              {prevString}
            </RText>
          </>
        )}
      </Pressable>
      {type === "list" && (
        <>
          <View style={dividerStyle} />
          {paginationArr.map((page) => (
            <PaginationItem
              {...{
                currentPage,
                page,
                goToPage,
                count,
                size,
                visiblePageCount,
                dividerStyle,
              }}
              key={page}
            />
          ))}
        </>
      )}
      {type === "label" && labelPosition === "center" && !!labelTextStr && (
        <View style={styles.label}>
          <RText type={configs.labelType} color="contentPrimary" align="center">
            {labelTextStr}
          </RText>
        </View>
      )}
      <Pressable
        style={nextNavigationStyle}
        onPress={goNext}
        testID="pagination-next"
      >
        {nextString && (
          <>
            <RText
              type={configs.labelType}
              color="contentPrimary"
              fontWeight="semibold"
            >
              {nextString}
            </RText>
            <Space size="2x" horizontal />
          </>
        )}
        <Icon name="arrow-right" color="contentPrimary" size={20} />
      </Pressable>
    </View>
  );
};

type PaginationItemType = Props & {
  currentPage: number;
  page: number;
  visiblePageCount: number;
  dividerStyle: ViewStyle[];
  goToPage: (page: number) => void;
};

const PaginationItem = memo(({
  currentPage,
  page,
  count,
  size = "medium",
  visiblePageCount,
  dividerStyle,
  goToPage,
}: PaginationItemType) => {
  const colors = useConfigColors();
  const configs = useConfigPagination();
  const halfLowerVisibleCount = Math.floor(visiblePageCount / 2);
  const isActive = currentPage === page;
  const configBySize = configs?.sizes?.[size] || configs?.sizes?.["medium"];

  const itemStyle = useMemo(() => ({
    backgroundColor: getHexColor(colors, isActive ? configs?.activeBackgroundColor : configs?.backgroundColor),
    cursor: isActive ? "default" : "pointer",
    paddingHorizontal: configBySize?.paddingHorizontal,
  }), [isActive, configs, colors, configBySize]);

  const ellipsisStyle = useMemo(() => ({
    ...styles.item,
    paddingHorizontal: configBySize?.paddingHorizontal,
  }), [configBySize]);

  const pageNumber = page + 1;
  const currentPageNumber = currentPage + 1;
  const leftEllipsisVisible = count > visiblePageCount
    && currentPageNumber >= visiblePageCount - halfLowerVisibleCount + 1
    && currentPageNumber > 3;
  const rightEllipsisVisible = count > visiblePageCount && currentPageNumber <= count - halfLowerVisibleCount - 1;

  if (leftEllipsisVisible && rightEllipsisVisible
    && ((pageNumber > 1 && pageNumber < currentPage)
      || (pageNumber < count && pageNumber > currentPage + 2))) return null;

  if (leftEllipsisVisible
    && currentPageNumber >= count - halfLowerVisibleCount
    && pageNumber < currentPageNumber - 1
    && pageNumber < count - visiblePageCount + 3 && pageNumber > 1) return null;

  if (rightEllipsisVisible
    && currentPageNumber <= halfLowerVisibleCount + 1
    && pageNumber > currentPageNumber + 1
    && pageNumber > visiblePageCount - 2 && pageNumber < count) return null;

  return (
    <>
      {(rightEllipsisVisible && page === count - 1) && (
        <>
          <View style={ellipsisStyle}>
            <RText
              type="l3"
              color="contentSecondary"
              fontWeight="semibold"
            >
              ...
            </RText>
          </View>
          <View style={dividerStyle} />
        </>
      )}
      <Pressable
        style={[styles.item, itemStyle] as any}
        onPress={() => goToPage(page)}
        key={page}
      >
        <RText
          type="l3"
          color={currentPage === page ? "contentPrimary" : "contentSecondary"}
          fontWeight="semibold"
        >
          {`${page + 1}`}
        </RText>
      </Pressable>
      <View style={dividerStyle} />
      {(leftEllipsisVisible && page === 0) && (
        <>
          <View style={ellipsisStyle}>
            <RText
              type="l3"
              color="contentSecondary"
              fontWeight="semibold"
            >
              ...
            </RText>
          </View>
          <View style={dividerStyle} />
        </>
      )}
    </>
  );
});

const styles = StyleSheet.create({
  pagination: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    overflow: "hidden",
    userSelect: "none",
  },
  item: {
    height: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  divider: {
    width: 1,
    height: "100%",
  },
  disabled: {
    opacity: 0.4,
    // cursor: "default",
  },
  label: {
    flex: 1,
  }
});

export default memo(Pagination);
