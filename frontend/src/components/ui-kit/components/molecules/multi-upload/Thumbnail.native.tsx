import React, {
  useCallback, useMemo, memo, useRef,
} from "react";
import { Image, Pressable, StyleSheet } from "react-native";
import { ImageViewer } from "../../molecules";
import { useSmScreen } from "ui-kit/hooks/useScreen";
import { getHexColor, COLOR_NAMES } from "ui-kit/configs";
import { useConfigMultiUpload, useConfigColors } from "ui-kit/components/provider";

interface Props {
  file: any;
}

const DEFAULT_IMAGE_TYPE = "image/jpeg";
const SUPPORTED_IMAGE_TYPES = ["image/jpeg", "image/png"];

const Thumbnail = memo((props: Props) => {
  const { file } = props;
  const imageViewerRef = useRef<any>(null);
  const configs = useConfigMultiUpload();
  const isSmScreen = useSmScreen();
  const styleBySize = isSmScreen ? configs?.sizes.medium : configs?.sizes.small;
  const colors = useConfigColors();

  const base64Image = useMemo(() => {
    try {
      let type = file.type;

      if (!SUPPORTED_IMAGE_TYPES.includes(file.type)) type = DEFAULT_IMAGE_TYPE;

      return `data:${type};base64,${file.file.data}`;
    } catch (e) {
      console.log("Error reading uploaded image", e);
    }
  }, [file]);

  const openImageViewer = useCallback(() => {
    imageViewerRef.current?.open(base64Image);
  }, [base64Image]);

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

  return (
    <>
      <Pressable style={imageWrapperStyle} onPress={openImageViewer}>
        <Image
          source={{ uri: base64Image }}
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
