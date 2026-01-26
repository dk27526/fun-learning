import React, {
  useCallback, useEffect, useMemo, memo, useState, useRef,
} from "react";
import { Image, Pressable } from "react-native";
import ImageViewer from "../image-viewer";

interface Props {
  file: any;
  width?: number;
  height?: number;
}

const Thumbnail = memo((props: Props) => {
  const { file, width = 64, height = 64 } = props;
  const [imageBase64, setImageBase64] = useState<string>("");
  const imageViewerRef = useRef<any>(null);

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

  const imgStyle = useMemo(() => ({
    width,
    height,
    borderRadius: 8,
  }), [width, height]);

  if (!imageBase64) return null;

  return (
    <>
      <Pressable onPress={openImageViewer}>
        <Image
          source={{ uri: imageBase64 }}
          style={imgStyle}
        />
      </Pressable>
      <ImageViewer ref={imageViewerRef} />
    </>
  );
});

export default memo(Thumbnail);
