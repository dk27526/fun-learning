import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import axios from "axios";
import { useConfigMultiUpload, useConfigColors } from "ui-kit/components/provider";
import { Icon, RText, Space, Progress, Absolute, Box, RView } from "ui-kit/components/atoms";
import { useSmScreen } from "ui-kit/hooks/useScreen";
import { getHexColor, COLOR_NAMES, KEY_COLORS } from "ui-kit/configs";
import { isNativeApp } from "ui-kit/utils";
import { MultiFileType } from "./MultiUpload";
import Thumbnail from "./Thumbnail";

interface Props {
  item: MultiFileType;
  action?: string;
  method?: "POST" | "PUT";
  fileKey: string;
  testID?: string;
  fileList: MultiFileType[];
  uploadData: any;
  index: number;
  errorText?: string;
  uploadingIds: number[];
  setFileList: (newFiles: MultiFileType[]) => void;
  onUpdate?: (data: any) => void;
  setUploadData: (data: any) => void;
  setUploadingIds: (data: number[]) => void;
}

const fileTypesIconMapping: any = {
  pdf: "documentPDF-outline",
  video: "documentVideo-outline",
  heic: "image",
};

const UnpreviewableThumbnail = ({ style, name, format }: any) => {
  return (
    <View style={style}>
      <Icon name={fileTypesIconMapping[format]} size={24} color={COLOR_NAMES.white} />
      <Absolute left={0} bottom={0} right={0}>
        <Box paddingHorizontal="1x">
          <RText
            type="l6"
            fontWeight="medium"
            color={COLOR_NAMES.white}
            align="center"
            numberOfLines={1}
          >
            {name}
          </RText>
          <Space size="2x" />
        </Box>
      </Absolute>
    </View>
  );
};

const UploadItem = ({
  item,
  action,
  method,
  fileKey,
  testID,
  fileList,
  uploadData,
  index,
  errorText,
  uploadingIds,
  setFileList,
  onUpdate,
  setUploadData,
  setUploadingIds,
}: Props) => {
  const configs = useConfigMultiUpload();
  const isSmScreen = useSmScreen();
  const styleBySize = isSmScreen ? configs?.sizes.medium : configs?.sizes.small;
  const { baseURL } = configs;
  const uploadedRef = useRef(false);
  const [progress, setProgress] = useState(1);
  const [isError, setError] = useState(false);

  const unpreviewableFormat = useMemo(() => {
    const isVideo = item?.type?.includes("video");
    const isPdf = item?.type === "application/pdf";
    const isHeic = item?.type === "image/heic" && !isNativeApp; // heic is not natively supported in web
    if (isVideo) return "video";
    if (isPdf) return "pdf";
    if (isHeic) return "heic";
  }, [item]);

  const colors = useConfigColors();

  useEffect(() => {
    if (action) return;

    const timeout = setTimeout(() => {
      setProgress(10);
      setTimeout(() => {
        setProgress(50);
      }, 100);
      setTimeout(() => {
        setProgress(99);
      }, 200);
      setTimeout(() => {
        setProgress(100);
      }, 500);
    }, 250);

    return () => {
      clearTimeout(timeout);
    };
  }, [action]);

  const uploadFile = useCallback(async () => {
    if (uploadedRef.current) return;

    try {
      uploadedRef.current = true;
      setError(false);

      const formData = new FormData();
      const fileObject: any = {
        name: item.name,
        type: item.type,
        uri: item.uri,
      };
      formData.append(fileKey, isNativeApp ? fileObject : item.file);

      const response = await axios({
        method,
        url: action,
        baseURL,
        data: formData,
        headers: {
          "Content-Type": "multipart/form-data"
        },
        withCredentials: true,
        onUploadProgress: (progressEvent) => {
          if (!progressEvent.total) return;

          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setProgress(progress);
        },
      });

      const responseData = response.data;
      if (responseData) responseData.fileId = item.id;
      const newData = responseData ? [...uploadData, responseData] : [];
      setUploadData(newData);

      if (uploadingIds.length) {
        const newUploadingIds = uploadingIds.filter(id => id !== item.id);
        setUploadingIds(newUploadingIds);

        if (newUploadingIds.length === 0) {
          onUpdate?.(newData);
        }
      }
    } catch (e) {
      console.log("Error uploading file: ", item.name, e);
      setError(true);
      if (uploadingIds.length) {
        const newUploadingIds = uploadingIds.filter(id => id !== item.id);
        setUploadingIds(newUploadingIds);

        if (newUploadingIds.length === 0) {
          onUpdate?.(uploadData);
        }
      }
    }
  }, [
    action, baseURL, fileKey, item, method, uploadData, uploadingIds, setUploadData, onUpdate, setUploadingIds,
  ]);

  useEffect(() => {
    if (action && item && uploadingIds.length) {
      if (item.id === uploadingIds[0]) {
        uploadFile();
      }
    }
  }, [action, item, uploadFile, uploadingIds]);

  const retryUploading = useCallback(() => {
    uploadedRef.current = false;
    uploadFile();
  }, [uploadFile]);

  const removeItem = useCallback(() => {
    const fileData = uploadData.find((file: any) => file.fileId === item.id);
    const removedId = fileData ? fileData.fileId : item.id;
    const newFileList = fileList.filter(file => file.id !== removedId);
    setFileList(newFileList);

    if (action) {
      const newData = uploadData.filter((file: any) => file.fileId !== item.id);
      setUploadData(newData);
      onUpdate?.(newData);
    } else {
      onUpdate?.(newFileList);
    }
  }, [fileList, item, action, uploadData, setFileList, onUpdate, setUploadData]);

  const backdropStyle = useMemo(() => ([
    styles.backdrop,
    {
      borderRadius: styleBySize?.borderRadius,
    }
  ]), [styleBySize]);

  const itemStyle = useMemo(() => ({
    width: styleBySize?.width,
    height: styleBySize?.height,
    borderColor: getHexColor(colors, COLOR_NAMES.borderPrimary),
    borderRadius: styleBySize?.borderRadius,
  }), [colors, styleBySize]);

  const pdfStyle = useMemo(() => ([
    styles.itemStyle,
    itemStyle,
    {
      backgroundColor: getHexColor(colors, COLOR_NAMES.purple800),
    },
  ]), [colors, itemStyle]);

  const errorStyle = useMemo(() => ([
    styles.itemStyle,
    itemStyle,
    {
      backgroundColor: "rgba(0, 0, 0, 0.7)",
    },
  ]), [itemStyle]);

  return (
    <RView
      testID={testID ? `${testID}-item-${index + 1}` : undefined}
      onPress={isError ? retryUploading : undefined}
    >
      {isError ? (
        <View style={errorStyle}>
          <Box
            paddingHorizontal="1x"
            alignItems="center"
          >
            <Icon
              name="rotate-left-outline"
              size={24}
              color={COLOR_NAMES.white}
            />
            <Space />
            <RText
              type="l6"
              fontWeight="medium"
              color={COLOR_NAMES.white}
              numberOfLines={1}
            >
              {errorText || "Error uploading"}
            </RText>
          </Box>
        </View>
      ) : (
        <>
          {unpreviewableFormat ? (
            <UnpreviewableThumbnail name={item.name} format={unpreviewableFormat} style={pdfStyle} />
          ) : (
            <>
              <Thumbnail file={item} />
              {progress < 100 && (
                <View style={backdropStyle}>
                  <View style={styles.progress}>
                    <Progress percent={progress} />
                  </View>
                </View>
              )}
            </>
          )}
        </>
      )}
      <Pressable style={styles.closeBtn} onPress={removeItem}>
      <Icon
          name="close-clear-outline"
          size={14}
          color={COLOR_NAMES.gray}
        />
      </Pressable>
    </RView>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
  },
  progress: {
    position: "absolute",
    bottom: 16,
    left: 0,
    paddingHorizontal: 8,
    width: "100%",
  },
  closeBtn: {
    position: "absolute",
    top: -6,
    right: -6,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: KEY_COLORS.borderPrimary,
    borderRadius: 100,
  },
  itemStyle: {
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default memo(UploadItem);
