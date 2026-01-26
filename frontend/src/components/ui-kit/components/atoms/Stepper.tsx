import React, { useCallback, useEffect, useMemo, useState } from "react";
import { View, StyleSheet, Pressable, ViewStyle } from "react-native";
import { get, isString } from "lodash";
import RText, { RTextProps } from "./RText";
import { Icon, Space } from "../atoms";
import { useConfigColors, useConfigStepper } from "../provider";
import { ColorNameType, getHexColor } from "../../configs";

type TItem = {
  title?: string;
  description?: string | React.ReactNode;
  titleProps?: RTextProps;
  descriptionProps?: RTextProps;
}

type SizeType = "small" | "medium" | "large";
type ThemeType = "light" | "mid" | "dark";
type SymbolType = "icon" | "number";

interface CustomColorType {
  incompleteBorderColor?: ColorNameType;
  activeBorderColor?: ColorNameType;
  completeBorderColor?: ColorNameType;
  incompleteIconColor?: ColorNameType;
  activeIconColor?: ColorNameType;
  completeIconColor?: ColorNameType;
  incompleteBackgroundColor?: ColorNameType;
  activeBackgroundColor?: ColorNameType;
  completeBackgroundColor?: ColorNameType;
  inCompleteOutlineColor?: ColorNameType;
  activeOutlineColor?: ColorNameType;
  completeOutlineColor?: ColorNameType;
  activeLineColor?: ColorNameType;
  inactiveLineColor?: ColorNameType;
}

export interface StepperProps extends CustomColorType {
  size?: SizeType;
  theme?: ThemeType;
  type?: SymbolType;
  testID?: string;
  current?: number;
  items?: TItem[];
  direction?: "vertical" | "horizontal";
  alwaysActive?: boolean;
  renderIndicatorElement?: (index: number, item: TItem) => React.ReactNode;
  onChange: (step: number) => void;
}

interface StepperItemProps extends CustomColorType {
  item: TItem;
  isVertical?: boolean;
  index: number;
  current: number;
  isLast: boolean;
  size: SizeType;
  theme: ThemeType;
  type: SymbolType;
  alwaysActive?: boolean;
  containerWidth: number;
  itemsLength: number;
  onPress?: (step: number) => void;
  renderIndicatorElement?: (index: number, item: TItem) => React.ReactNode;
}

const StepperItem = ({
  item,
  index,
  current,
  isVertical,
  isLast,
  size,
  theme: themeProp,
  type,
  alwaysActive = false,
  onPress,
  incompleteBorderColor,
  activeBorderColor,
  completeBorderColor,
  incompleteIconColor,
  activeIconColor,
  completeIconColor,
  incompleteBackgroundColor,
  activeBackgroundColor,
  completeBackgroundColor,
  inCompleteOutlineColor,
  activeOutlineColor,
  completeOutlineColor,
  activeLineColor,
  inactiveLineColor,
  containerWidth,
  itemsLength,
  renderIndicatorElement,
}: StepperItemProps) => {
  const [contentSize, setContentSize] = useState({ width: 0, height: 0 });
  const [contentReady, setContentReady] = useState(isVertical ? true : false);
  const colors = useConfigColors();
  const configs = useConfigStepper();
  const configsBySize = configs.sizeVariants[size];
  const theme = type === "number" ? "mid" : themeProp;
  const configsByTheme = configs.themeVariants[theme];
  const active = current === index + 1;
  const behind = current > index + 1;
  const shouldRenderContent = isVertical || !!containerWidth;

  useEffect(() => {
    if (shouldRenderContent) {
      setTimeout(() => {
        setContentReady(true);
      }, 50);
    }
  }, [shouldRenderContent]);

  const stepIndicatorStyles = useMemo(() => [
    styles.stepIndicator,
    {
      width: configsBySize?.size,
      height: configsBySize?.size,
      borderRadius: configsBySize?.size,
      backgroundColor: getHexColor(colors, incompleteBackgroundColor || configsByTheme?.incompleteBackgroundColor),
      borderColor: getHexColor(colors, incompleteBorderColor || configsByTheme?.incompleteBorderColor),
      borderWidth: configs?.borderWidth,
    },
    active && {
      backgroundColor: getHexColor(colors, activeBackgroundColor || configsByTheme?.activeBackgroundColor),
      borderColor: getHexColor(colors, activeBorderColor || configsByTheme?.borderColor),
    },
    (behind || alwaysActive) && {
      backgroundColor: getHexColor(colors, completeBackgroundColor || configsByTheme?.completeBackgroundColor),
      borderColor: getHexColor(colors, completeBorderColor || configsByTheme?.borderColor),
    },
  ], [
    active, behind, colors, configsBySize, configsByTheme, configs, incompleteBackgroundColor, incompleteBorderColor,
    activeBackgroundColor, activeBorderColor, completeBackgroundColor, completeBorderColor, alwaysActive,
  ]);

  const outlineStyle: ViewStyle[] = useMemo(() => ([
    styles.outline,
    {
      width: configsBySize?.size + 8,
      height: configsBySize?.size + 8,
      borderRadius: configsBySize?.size + 8,
      backgroundColor: active
        ? (getHexColor(colors, activeOutlineColor) || configs?.activeOutlineColor)
        : behind
          ? (getHexColor(colors, completeOutlineColor) || configs?.outlineColor)
          : (getHexColor(colors, inCompleteOutlineColor) || configs?.outlineColor),
    }
  ]), [configsBySize, configs, active, activeOutlineColor, colors, behind, completeOutlineColor, inCompleteOutlineColor]);

  const verticalLineStyle = useMemo(() => [
    styles.verticalLine,
    {
      backgroundColor: getHexColor(colors, inactiveLineColor || configs.stepIndicatorInactiveColor),
      left: configsBySize?.size / 2 - 1,
    },
    behind && {
      backgroundColor: getHexColor(colors, activeLineColor || configs.stepIndicatorActiveColor),
    },
  ], [configs, behind, colors, configsBySize, activeLineColor, inactiveLineColor]);

  const activeIconStyle = useMemo(() => ({
    width: configsBySize?.activeIconSize,
    height: configsBySize?.activeIconSize,
    borderRadius: configsBySize?.activeIconSize,
    backgroundColor: active || behind
      ? getHexColor(colors, activeIconColor || configsByTheme?.iconColor)
      : getHexColor(colors, incompleteIconColor || configsByTheme?.incompleteIconColor),
  }), [colors, configsBySize, configsByTheme, active, behind, incompleteIconColor, activeIconColor]);

  const onLayout = (e: any) => {
    const width = get(e, "nativeEvent.layout.width");
    const height = get(e, "nativeEvent.layout.height");
    setContentSize({ width, height });
  };

  const stepItemStyle = useMemo(() => ([
    isVertical && styles.stepItemVertical,
    !isVertical && {
      ...styles.stepItemHorizontal,
      paddingBottom: contentSize.height + 20,
    },
  ]), [isVertical, contentSize]);

  const contentBoxStyle = useMemo(() => ([
    isVertical && {
      flex: 1,
    },
    !isVertical && {
      ...styles.horizontalContentBox,
      top: configsBySize.size + 16,
      marginLeft: -contentSize.width / 2 + configsBySize.size / 2,
      width: containerWidth ? containerWidth / (itemsLength || 1) : "auto",
    },
  ]), [isVertical, contentSize, configsBySize, containerWidth, itemsLength]);

  const IndicatorElement = onPress ? Pressable : View;

  const renderIndicator = () => {
    if (renderIndicatorElement){
      return renderIndicatorElement(index, item);
    }

    return (
      <View style={styles.indicatorWrapper}>
        <IndicatorElement
          style={stepIndicatorStyles}
          onPress={() => onPress?.(index + 1)}
        >
          {behind ? (
            <Icon name="check" color={completeIconColor || configsByTheme.iconColor} size={configsBySize?.completeIconSize} />
          ) : (
            <>
              {type === "number" ? (
                <RText
                  type={configsBySize.descriptionType}
                  color={(
                    alwaysActive || active || behind
                      ? activeIconColor || configsByTheme?.iconColor
                      : incompleteIconColor || configsByTheme?.incompleteIconColor
                  )}
                >
                  {index + 1}
                </RText>
              ) : (
                <View style={activeIconStyle} />
              )}
            </>
          )}
        </IndicatorElement>
        <View style={outlineStyle} />
      </View>
    );
  };

  return (
    <View style={stepItemStyle}>
      {renderIndicator()}
      {isVertical && <Space size={configsBySize?.verticalSpacing} horizontal />}
      {!isLast && isVertical && (
        <View style={verticalLineStyle} />
      )}
      <View style={contentBoxStyle} onLayout={onLayout}>
        {!!item.title && contentReady && (
          <RText
            type={configsBySize?.titleType}
            color={active ? configs?.activeContentColor : configs?.contentColor}
            fontWeight="semibold"
            align={isVertical ? "left" : "center"}
            {...item.titleProps}
          >
            {item.title}
          </RText>
        )}
        {!!item.title && !!item.description && <Space size="1x" /> }
        {!!item.description && contentReady && (
          <>
            {isString(item.description) ? (
              <RText
                type={configsBySize?.descriptionType}
                color={active ? configs?.activeContentColor : configs?.contentColor}
                align={isVertical ? "left" : "center"}
                {...item.descriptionProps}
              >
                {item.description}
              </RText>
            ) : item.description}
          </>
        )}
      </View>
    </View>
  );
};

const Stepper = ({
  size = "medium",
  theme = "mid",
  type = "icon",
  testID,
  items = [],
  current = 1,
  direction,
  alwaysActive,
  onChange,
  incompleteBorderColor,
  activeBorderColor,
  completeBorderColor,
  incompleteIconColor,
  activeIconColor,
  completeIconColor,
  incompleteBackgroundColor,
  activeBackgroundColor,
  completeBackgroundColor,
  inCompleteOutlineColor,
  activeOutlineColor,
  completeOutlineColor,
  activeLineColor,
  inactiveLineColor,
  renderIndicatorElement
}: StepperProps) => {
  const isVertical = useMemo(() => direction === "vertical", [direction]);
  const configs = useConfigStepper();
  const colors = useConfigColors();
  const configsBySize = configs.sizeVariants[size];
  const [containerWidth, setContainerWidth] = useState(0);

  const handleContainerLayout = useCallback((event: any) => {
    const { width } = event.nativeEvent.layout;
    setContainerWidth(width);
  }, []);

  const horizontalLineStyle = useMemo(() => [
    styles.horizontalLineInner,
    {
      width: `${100 / (items.length - 1) * ((current > items.length ? items.length : current) - 1)}%`,
      backgroundColor: getHexColor(colors, activeLineColor || configs.stepIndicatorActiveColor),
    }], [current, items.length, configs, colors, activeLineColor]
  );
  const horizontalLineContainer = useMemo(() => [
    styles.horizontalLine,
    {
      backgroundColor: getHexColor(colors, inactiveLineColor || configs.stepIndicatorInactiveColor),
      top: configsBySize?.size / 2,
    }
  ], [configs, colors, configsBySize, inactiveLineColor]);

  return (
    <View style={styles.container} testID={testID} onLayout={handleContainerLayout}>
      <View style={[styles.stepsBox, isVertical && styles.stepsBoxVertical]}>
        {!isVertical && (
          <View style={horizontalLineContainer}>
            <View style={horizontalLineStyle} />
          </View>
        )}
        {items.map((item, index) => (
          <StepperItem
            key={index}
            isVertical={isVertical}
            isLast={index + 1 === items.length}
            onPress={onChange}
            renderIndicatorElement={renderIndicatorElement}
            {...{
              item,
              index,
              current,
              size,
              theme,
              type,
              alwaysActive,
              incompleteBorderColor,
              activeBorderColor,
              completeBorderColor,
              incompleteIconColor,
              activeIconColor,
              completeIconColor,
              incompleteBackgroundColor,
              activeBackgroundColor,
              completeBackgroundColor,
              inCompleteOutlineColor,
              activeOutlineColor,
              completeOutlineColor,
              activeLineColor,
              inactiveLineColor,
              containerWidth,
              itemsLength: items.length,
            }}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%"
  },
  stepsBox: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  stepsBoxVertical: {
    flexDirection: "column"
  },
  stepItemVertical: {
    flexDirection: "row",
    marginBottom: 32,
  },
  stepItemHorizontal: {
    alignItems: "center",
  },
  stepIndicator: {
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1
  },
  horizontalContentBox: {
    position: "absolute",
    left: 0,
    alignSelf: "center",
    alignItems: "center",
    paddingHorizontal: 6,
  },
  verticalcontentBox: {
    flex: 1,
  },
  horizontalLine: {
    position: "absolute",
    height: 2,
    left: 0,
    right: 0,
  },
  horizontalLineInner: {
    height: 2
  },
  verticalLine: {
    position: "absolute",
    width: 2,
    top: 28,
    bottom: -42,
  },
  outline: {
    position: "absolute",
    top: -4,
    left: -4,
  },
  indicatorWrapper: {
    zIndex: 1,
  }
});

export default Stepper;
