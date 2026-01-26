import React, {
  useCallback, useEffect, useMemo, memo, useState, useRef,
} from "react";
import { StyleSheet, Image, Pressable } from "react-native";
import { ImageViewer } from "../../molecules";
import { useConfigMultiUpload, useConfigColors } from "ui-kit/components/provider";
import { useSmScreen } from "ui-kit/hooks/useScreen";
import { getHexColor, COLOR_NAMES } from "ui-kit/configs";

interface Props {
  file: any;
}

const Thumbnail = memo((props: Props) => {
  const { file } = props;
  const [imageBase64, setImageBase64] = useState<string>("");
  const imageViewerRef = useRef<any>(null);
  const configs = useConfigMultiUpload();
  const isSmScreen = useSmScreen();
  const colors = useConfigColors();
  const styleBySize = isSmScreen ? configs?.sizes.medium : configs?.sizes.small;

  const convertImageToBase64 = useCallback((file: any) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
  }), []);

  const parseImageBase64 = useCallback(async (file: any) => {
    try {
      const result: any = await convertImageToBase64(file);
      setImageBase64(result);
    } catch (e) {
      console.log("Error reading uploaded image", e);
    }
  }, [convertImageToBase64]);

  useEffect(() => {
    if (file.file) {
      parseImageBase64(file.file);
    }
  }, [file.file, parseImageBase64]);

  const openImageViewer = useCallback(() => {
    if (!imageBase64) return;

    imageViewerRef.current?.open(imageBase64);
  }, [imageBase64]);

  const imageWrapperStyle = useMemo(() => ([
    styles.image,
    {
      borderColor: getHexColor(colors, COLOR_NAMES.borderPrimary),
      borderRadius: styleBySize?.borderRadius,
    }
  ]), [colors, styleBySize]);

  const imgStyle = useMemo(() => ({
    width: styleBySize?.width,
    height: styleBySize?.height,
  }), [styleBySize]);

  if (!imageBase64) return null;

  return (
    <>
      <Pressable style={imageWrapperStyle} onPress={openImageViewer}>
        <Image
          source={{ uri: imageBase64 }}
          style={imgStyle}
        />
      </Pressable>
      <ImageViewer ref={imageViewerRef} />
    </>
  );
});

const styles = StyleSheet.create({
  image: {
    borderWidth: 1,
    overflow: "hidden",
  },
});

export default memo(Thumbnail);
