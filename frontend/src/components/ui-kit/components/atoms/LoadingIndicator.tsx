import React, { memo } from "react";
import { StyleSheet, View, ActivityIndicator, ActivityIndicatorProps } from "react-native";
import { ColorNameType, getHexColor } from "../../configs";
import { useConfigColors, useConfigLoadingIndicator } from "../provider";
import Space from "./Space";
import RText from "./RText";

interface Props {
  size?: ActivityIndicatorProps['size'];
  color?: ColorNameType;
  text?: string;
  textColor?: string;
  duration?: number;
  testID?: string;
}

const LoadingIndicator = ({ size = "small", color: colorProps, text, textColor, testID }: Props) => {
  const configs: any = useConfigLoadingIndicator();
  const color = colorProps || configs?.color;
  const colors = useConfigColors();
  const colorByName = color && !!colors?.[color] ? getHexColor(colors, color as ColorNameType) : color;

  return (
    <View style={styles.container} testID={testID} role="progressbar">
      <ActivityIndicator size={size} color={colorByName} />
      {!!text && (
        <>
          <Space size={'2x'} />
          <RText type={'l3'} color={textColor || configs?.textColor} fontWeight="medium">
            {text}
          </RText>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
});

export default memo(LoadingIndicator);
