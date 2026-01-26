import { useConfigColors } from "ui-kit/components/provider";
import { ColorNameType, getHexColor } from "ui-kit/configs";
import React, { useEffect, useMemo, useState } from "react";
import { Image, Pressable, StyleSheet } from "react-native";

interface ImageItemProps {
  url?: string;
  backgroundColor?: ColorNameType;
  imageWidth?: number;
  onPress?: () => void;
  onLongPress?: () => void;
}

const ImageItem = (props: ImageItemProps) => {
  const colors = useConfigColors();
  const [ratio, setRatio] = useState(1);
  const maxWidth = props.imageWidth || 200;

  useEffect(() => {
    if (!props.url) return;
    Image.getSize(props.url, (width, height) => {
      setRatio(width / height);
    });
  }, [props.url]);

  const containerStyle = useMemo(() => [
    styles.container,
    {
      backgroundColor: getHexColor(colors, props.backgroundColor),
      borderColor: colors.borderColor,
      borderWidth: 1,
    }
  ], [colors, props.backgroundColor]);

  const imgStyle = useMemo(() => ([
    {
      aspectRatio: ratio,
      width: maxWidth,
    }
  ]), [ratio, maxWidth]);

  return (
    <Pressable onPress={props.onPress} onLongPress={props.onLongPress} style={containerStyle}>
      <Image
        source={{ uri: props.url }}
        resizeMode="contain"
        style={imgStyle}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    overflow: "hidden",
  },
});

export default ImageItem;
