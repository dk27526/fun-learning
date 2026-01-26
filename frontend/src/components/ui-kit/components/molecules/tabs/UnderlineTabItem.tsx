import React, { useMemo } from "react";
import { RText } from "ui-kit/components/atoms";
import { Pressable, PressableProps, StyleProp, StyleSheet } from "react-native";
import cls from "classnames";
import { ColorNameType } from "ui-kit/configs/types";
import { useConfigUnderlineTab } from "ui-kit/components/provider";

export interface TabItemType {
  name?: string;
  badge?: number;
  testID?: string,
  disabled?: boolean;
  [key: string]: any;
}

export interface TabItemProps extends PressableProps {
  data: TabItemType;
  size?: "small" | "medium" | "large";
  inactiveColor?: ColorNameType;
  activeColor?: ColorNameType;
  isSelected?: boolean;
  fullWidth?: boolean;
  tabSpacing?: number;
  [key: string]: any;
}

const UnderlineTabItem = (props: TabItemProps) => {
  const {
    data,
    size,
    inactiveColor,
    isSelected,
    activeColor,
    style,
    fullWidth,
    tabSpacing,
    ...restNativeProps
  } = props;
  const configs = useConfigUnderlineTab();
  const configsBySize = configs?.variants?.[size || configs?.defaultSize];
  const disabled = data?.disabled;

  const tabItemStyle: StyleProp<any>[] = [
    fullWidth ? styles.tabItemFullWidth : { marginRight: tabSpacing },
    {
      paddingVertical: configsBySize?.tabPaddingVertical,
    },
    disabled && { opacity: configs?.disabledOpacity },
    style,
  ];

  const displayName = useMemo(() => {
    const name = data.name;
    const badge = data.badge ? `(${data.badge})` : undefined;
    return [name, badge].filter(Boolean).join(" ");
  }, [data.badge, data.name]);

  return (
    <Pressable
      style={tabItemStyle}
      testID={cls("tab-item", data.testID, { active: isSelected, disabled })}
      disabled={disabled}
      {...restNativeProps}
    >
      <RText
        bold
        type={configsBySize?.labelType}
        color={isSelected ? activeColor : inactiveColor}
      >
        {displayName}
      </RText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  tabItemFullWidth: {
    flex: 1,
    alignItems: "center",
  },
});

export default React.memo(UnderlineTabItem);
