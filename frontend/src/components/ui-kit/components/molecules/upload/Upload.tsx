import React, { ReactElement, memo, useCallback, useEffect, useRef, useState } from "react";
import UploadBox from "./UploadBox";
import Thumbnail from "./Thumbnail";
import { Icon } from "@/components/ui-kit";
import { RView, Box, Space } from "../../atoms";
import { Pressable, StyleSheet } from "react-native";

interface Props {
  children?: ReactElement | ReactElement[];
  testID?: string;
  onComplete?: (data: any) => void;
  beforeUpload?: () => boolean;
  onError?: (error: any) => void;
  accept?: ("images" | "videos")[];
  width?: number;
  fileList?: FileType[] | null;
  multiple?: boolean;
  maxImages?: number;
}

export type UploadStatusType = "pending" | "uploading" | "done";

export type FileType = {
  id: number;
  name: string;
  size: number;
  file: File;
  type: string;
  uri: string;
}

export type UploadFileType = {
  id: number;
  status: UploadStatusType;
}

const Upload = ({
  children,
  testID,
  onComplete,
  beforeUpload,
  onError,
  accept = ["images"],
  width = 160,
  fileList: fileListProp,
  multiple = false,
  maxImages,
}: Props) => {
  const [fileList, setFileList] = useState<FileType[] | null>(fileListProp || null);
  const [uploading, setUploading] = useState<boolean>(false);
  const uploadFileListRef = useRef<UploadFileType[] | null>(null);

  useEffect(() => {
    setFileList(fileListProp || null);
  }, [fileListProp]);

  const onUploadCompleted = useCallback((data: any) => {
    setUploading(false);
    if (onComplete) {
      onComplete(data);
    }
  }, [onComplete, maxImages, fileList, onError]);

  const removeFile = useCallback((id: number) => {
    const newFileList = fileList?.filter((file) => file.id !== id) || null;
    setFileList(newFileList);
    onComplete?.(newFileList);
  }, [fileList, onComplete]);

  const beforeUploadCheck = useCallback(() => {
    if (maxImages && fileList && fileList.length >= maxImages) {
      return false;
    }
    if (beforeUpload) {
      return beforeUpload();
    }
    return true;
  }, [maxImages, fileList, beforeUpload]);

  if (fileList?.length > 0) {
    return (
      <RView>
        <Thumbnail file={fileList[0]} width={width} height={width / 160 * 213} />
        <Pressable style={styles.trash} onPress={() => removeFile(fileList[0].id)}>
          <Icon name="trash" size={20} color={"red"} />
        </Pressable>
      </RView>
    );
  }
  return (
    <UploadBox
      {...{
        accept,
        fileList,
        setFileList,
        testID,
        uploading,
        setUploading,
        uploadFileListRef,
        beforeUpload: beforeUploadCheck,
        multiple,
        onUploadCompleted,
        onError,
        width,
        maxFiles: maxImages,
      }}>
      {children}
    </UploadBox>
  );
};

const styles = StyleSheet.create({
  trash: {
    position: "absolute",
    top: 10,
    right: 10,
    padding: 6,
  },
});

export default memo(Upload);
