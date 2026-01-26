import Icon from "ui-kit/components/atoms/Icon";
import { useConfigColors } from "ui-kit/components/provider";
import React, { ReactElement, useMemo } from "react";
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from "react-native";

export interface EmptyBoxProps {
  renderIcon?: ReactElement;
  title?: string;
  btnTitle: string;
  style?: ViewStyle;
  onPress?(): void;
}

const defaultIcon = {
  name: "empty-box",
  size: 40,
};

const EmptyBox = (props: EmptyBoxProps) => {
  const { renderIcon, title, btnTitle, style = {}, onPress, ...restProps } = props;
  const colors = useConfigColors();

  const icon = React.useMemo(() => {
    if (renderIcon) {
      return renderIcon;
    }
    return <Icon name={defaultIcon.name} size={defaultIcon.size} />;
  }, [renderIcon]);

  const actionBtnStyle = useMemo(() => ([
    styles.actionBtn,
    {
      backgroundColor: colors?.purple,
    }
  ]), [colors]);

  const textBtnStyle = useMemo(() => ([
    styles.textBtn,
    {
      color: colors?.white,
    }
  ]), [colors]);

  return (
    <View style={[styles.container, style]} {...restProps}>
      <View style={styles.icon}>{icon}</View>
      <View style={styles.content}>
        <Text style={styles.text}>{title}</Text>
      </View>
      <TouchableOpacity onPress={onPress} style={actionBtnStyle}>
        <Text style={textBtnStyle}>{btnTitle}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    borderRadius: 4,
    padding: 16,
    alignItems: "center",
  },
  icon: {
    marginBottom: 16,
  },
  content: {
    justifyContent: "center",
    marginBottom: 16,
  },
  actionBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 4,
  },
  textBtn: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400",
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
    color: "#464346",
    textAlign: "center",
  },
});

export default EmptyBox;
