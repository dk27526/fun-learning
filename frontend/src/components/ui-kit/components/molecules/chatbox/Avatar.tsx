import React, { memo, useMemo } from "react";
import { Image, StyleSheet, View } from "react-native";
import { RText } from "../../atoms";
import { ColorNameType, COLOR_NAMES, getHexColor } from "ui-kit/configs";
import { useConfigChatBox, useConfigColors } from "../../provider";

export interface AvatarProps {
  name?: string;
  backgroundColor?: ColorNameType;
  url?: string;
  size?: number;
}

const Avatar = (props: AvatarProps) => {
  const configs = useConfigChatBox();
  const colors = useConfigColors();
  const width = props.size || 32;

  const containerStyle = useMemo(() => [
    {
      width,
      height: width,
      borderRadius: width / 2,
      backgroundColor: getHexColor(colors, props.backgroundColor || COLOR_NAMES.purple300),
    },
    styles.container
  ], [colors, props.backgroundColor, width]);

  const imgStyle = useMemo(() => [
    {
      width,
      height: width,
      borderRadius: width / 2,
    }
  ], [width]);

  if (props.url) {
    return (
      <View style={containerStyle}>
        <Image source={{ uri: props.url }} style={imgStyle} resizeMode="cover" />
      </View>
    );
  }
  return (
    <View style={containerStyle}>
      <RText
        fontWeight="bold"
        type={configs.avatarLabelType}
        color={configs.avatarLabelColor}
      >
        {props.name?.[0]?.toUpperCase()}
      </RText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
});

export default memo(Avatar);
