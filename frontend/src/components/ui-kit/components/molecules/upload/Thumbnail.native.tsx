import React, {
  useCallback, useMemo, memo, useRef,
} from "react";
import { Image, Pressable } from "react-native";
import ImageViewer from "../image-viewer";

interface Props {
  file: any;
  width?: number;
  height?: number;
}

const DEFAULT_IMAGE_TYPE = "image/jpeg";
const SUPPORTED_IMAGE_TYPES = ["image/jpeg", "image/png"];

const Thumbnail = memo((props: Props) => {
  const { file, width = 120, height = 180 } = props;
  const imageViewerRef = useRef<any>(null);

  const base64Image = useMemo(() => {
    try {
      let type = file.type;

      if (!SUPPORTED_IMAGE_TYPES.includes(file.type)) type = DEFAULT_IMAGE_TYPE;

      return `data:${type};base64,${file.file.base64}`;
    } catch (e) {
      console.log("Error reading uploaded image", e);
    }
  }, [file]);

  const openImageViewer = useCallback(() => {
    imageViewerRef.current?.open(base64Image);
  }, [base64Image]);

  const imgStyle = useMemo(() => ({
    width,
    height,
    borderRadius: 8,
  }), [width, height]);

  return (
    <>
      <Pressable onPress={openImageViewer}>
        <Image
          source={{ uri: file.uri }}
          style={imgStyle}
        />
      </Pressable>
      <ImageViewer ref={imageViewerRef} />
    </>
  );
});

export default memo(Thumbnail);
