import React, { ReactElement, memo, useMemo } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { useConfigColors } from "../provider";
import { Icon, Space, RText } from "../atoms";
import { useConfigTag } from "../provider";
import { ColorNameType, getHexColor } from "../../configs";

export interface TagProps {
  text: string;
  size?: "small" | "medium" | "large";
  shape?: "rounded" | "circle";
  borderColor?: ColorNameType;
  textColor?: ColorNameType;
  backgroundColor?: ColorNameType;
  icon?: ReactElement;
  check?: ReactElement;
  checkColor?: ColorNameType;
  closeIconColor?: ColorNameType;
  onClose?: () => void;
  onPress?: () => void;
  testID?: string;
}

const Tag = ({
  text,
  size = "medium",
  shape = "rounded",
  borderColor,
  textColor,
  backgroundColor,
  icon,
  check,
  closeIconColor,
  onClose,
  onPress,
  testID,
}: TagProps) => {
  const colors = useConfigColors();
  const configs = useConfigTag();
  const configBySize = configs?.variants?.[size];

  const Container: any = onPress ? Pressable : View;

  const containerStyle = useMemo(() => ([
    styles.container,
    {
      backgroundColor: getHexColor(colors, backgroundColor || configs?.backgroudColor),
      borderColor: getHexColor(colors, borderColor || configs?.borderColor),
      borderRadius: shape === "rounded" ? configs?.borderRadius : 100,
      height: configBySize?.height,
      paddingHorizontal: configBySize?.paddingHorizontal,
    }
  ]), [colors, configs, configBySize, backgroundColor, borderColor, shape]);

  return (
    <Container style={containerStyle} onPress={onPress} testID={testID}>
      {check && (
        <>
          {check}
          <Space size={configBySize?.elementSpacing} horizontal />
        </>
      )}
      {icon && (
        <>
          {icon}
          <Space size={configBySize?.elementSpacing} horizontal />
        </>
      )}
      <RText type={configBySize?.textType} color={textColor || configs?.textColor}>{text}</RText>
      {onClose && (
        <>
          <Space size={configBySize?.elementSpacing} horizontal />
          <Pressable onPress={onClose} style={styles.close}>
            <Icon name="close" size={configBySize?.closeIconSize} color={closeIconColor || configs?.closeIconColor} />
          </Pressable>
        </>
      )}
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1
  },
  rounded: {
    borderRadius: 16
  },
  squareCorner: {
    borderRadius: 0,
  },
  hasBorder: {
    backgroundColor: "transparent"
  },
  close: {
    padding: 3,
    marginRight: -3,
    marginLeft: -3,
  },
});

export default memo(Tag);
