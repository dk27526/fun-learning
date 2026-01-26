import { Absolute, Badge, Icon, RText, RView, Space } from "ui-kit/components/atoms";
import { useConfigColors, useConfigTabs } from "ui-kit/components/provider";
import { COLOR_NAMES, ColorNameType, TabSizeName, getHexColor } from "ui-kit/configs";
import React, { ReactElement, useMemo } from "react";
import cls from "classnames";
import { Pressable, PressableProps, StyleSheet, View } from "react-native";

export interface TabsItemProps {
  testID?: string;
  leftIcon?: string | ReactElement;
  rightIcon?: string | ReactElement;
  badge?: number;
  label?: string;
  hasDot?: boolean;
  showSort?: boolean;
}

export interface TabButtonProps extends PressableProps, TabsItemProps {
  size?: TabSizeName;
  showUnderline?: boolean;
  shortenUnderline?: boolean;
  isActive?: boolean;
  activeBackgroundColor?: ColorNameType;
  inactiveBackgroundColor?: ColorNameType;
  activeLabelColor?: ColorNameType;
  inactiveLabelColor?: ColorNameType;
  fullWidth?: boolean;
  tabSpacing?: number;
  disabled?: boolean;
}

const TabButton = (props: TabButtonProps) => {
  const {
    testID,
    leftIcon,
    rightIcon,
    label,
    badge,
    showSort,
    size = "medium",
    showUnderline,
    shortenUnderline,
    isActive,
    activeBackgroundColor,
    inactiveBackgroundColor,
    activeLabelColor,
    inactiveLabelColor,
    fullWidth,
    tabSpacing,
    hasDot,
    disabled,
    ...restProps
  } = props;
  const colors = useConfigColors();
  const configs = useConfigTabs();
  const styleBySize = configs?.variants?.[size];

  const containerStyle = useMemo(() => [
    fullWidth ? styles.tabItemFullWidth : { marginRight: tabSpacing },
    styles.container,
    {
      paddingVertical: styleBySize.paddingVertical,
      paddingHorizontal: styleBySize.paddingHorizontal,
      borderRadius: configs.borderRadius,
      borderBottomLeftRadius: !showUnderline ? configs.borderRadius : 0,
      borderBottomRightRadius: !showUnderline ? configs.borderRadius : 0,
      backgroundColor: isActive
        ? getHexColor(colors, activeBackgroundColor || configs.activeBackgroundColor)
        : getHexColor(colors, inactiveBackgroundColor || configs.inactiveBackgroundColor),
      opacity: disabled ? configs.disabledOpacity : 1,
    },
    shortenUnderline && {
      backgroundColor: "transparent",
    }
  ], [
    disabled,
    styleBySize, configs, showUnderline, isActive, colors, shortenUnderline,
    activeBackgroundColor, inactiveBackgroundColor, fullWidth, tabSpacing
  ]);

  const renderParts = useMemo(() => {
    const parts = [];
    if (leftIcon) {
      if (typeof leftIcon === "string") {
        parts.push(<Icon name={leftIcon} size={20} />);
      } else {
        parts.push(leftIcon);
      }
    }
    if (label) {
      parts.push(
        <View>
          <RText
            numberOfLines={1}
            type={styleBySize.labelType}
            fontWeight={isActive ? "medium" : "regular"}
            color={isActive
              ? (activeLabelColor || configs.activeLabelColor)
              : (inactiveLabelColor || configs.inactiveLabelColor)
            }
          >
            {label}
          </RText>
          {Boolean(hasDot) &&
            <Absolute top={0} right={-1}>
              <Badge type="dot" />
            </Absolute>
          }
        </View>
      );
    }
    if (badge !== undefined) {
      parts.push(
        <Badge type="text" label={String(badge)} />
      );
    }
    if (rightIcon) {
      if (typeof rightIcon === "string") {
        parts.push(<Icon name={rightIcon} size={20} />);
      } else {
        parts.push(rightIcon);
      }
    }
    if (showSort) {
      parts.push(
        <Icon name="sort" color={COLOR_NAMES.gray400} size={12} />
      );
    }
    return parts;
  }, [
    leftIcon, label, badge, rightIcon, showSort, styleBySize,
    isActive, activeLabelColor, configs, inactiveLabelColor, hasDot,
  ]);


  return (
    <Pressable testID={cls("tab-item", isActive && "active", testID)} style={containerStyle} accessibilityRole="button" {...restProps}>
      {renderParts.map((part, i) => {
        return (
          <RView key={`btn_part_${i}`} flexDirection="row" alignItems="center">
            {i !== 0 && <Space size="1x" horizontal />}
            {part}
          </RView>
        );
      })}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  tabItemFullWidth: {
    flex: 1,
    justifyContent: "center",
  },
});

TabButton.displayName = "TabButton";

export default TabButton;
