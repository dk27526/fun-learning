import React, { MutableRefObject, ReactElement, memo, useCallback, useEffect, useState } from "react";
import { Pressable } from "react-native";
import * as ImagePicker from 'expo-image-picker';
import { isIos } from "../../../utils/platform";
import { FileType, UploadFileType, UploadStatusType } from "./Upload";
import UploadBoxContent from "./UploadBoxContent";

interface Props {
  fileList: FileType[] | null;
  setFileList: (newFiles: FileType[] | null) => void;
  processUploadFiles: () => void;
  children?: ReactElement | ReactElement[];
  testID?: string;
  uploading: boolean;
  setUploading: (state: boolean) => void;
  uploadFileListRef: MutableRefObject<UploadFileType[] | null>;
  beforeUpload?: () => boolean;
  multiple: boolean;
  onUploadCompleted: (data?: any) => void;
  onError?: (error: any) => void;
  accept?: ("images" | "videos")[];
  width?: number;
  maxFiles?: number;
}

const UploadBox = ({
  fileList,
  setFileList,
  processUploadFiles,
  children,
  testID,
  uploading,
  setUploading,
  uploadFileListRef,
  beforeUpload,
  multiple,
  onUploadCompleted,
  onError,
  accept,
  width,
  maxFiles,
}: Props) => {
  const [dropped, setDropped] = useState(false);
  const action = false;

  const getFileName = useCallback((uri: string) => {
    if (isIos) {
      // For iOS, extract filename from URI
      const pathParts = uri.split('/');
      return pathParts[pathParts.length - 1];
    }

    // For Android, extract filename from URI
    const name = uri.substring(uri.lastIndexOf("/") + 1);
    return name;
  }, []);

  const createImageObject = useCallback((asset: ImagePicker.ImagePickerAsset) => ({
    id: Math.random(),
    name: getFileName(asset.uri),
    size: asset.fileSize || 0,
    type: asset.type || 'image/jpeg',
    file: asset,
    uri: asset.uri,
    progress: 0,
  }), [getFileName]);

  const selectFiles = useCallback(async () => {
    try {
      if (beforeUpload) {
        const result = beforeUpload();

        if (result === false) {
          setUploading(false);
          return;
        }
      }

      if (uploading) return;

      // Request permissions
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        onError?.('Permission to access media library was denied');
        return;
      }

      // Determine media types
      let mediaTypes: ImagePicker.MediaTypeOptions = ImagePicker.MediaTypeOptions.All;
      if (accept?.includes("images") && !accept?.includes("videos")) {
        mediaTypes = ImagePicker.MediaTypeOptions.Images;
      } else if (accept?.includes("videos") && !accept?.includes("images")) {
        mediaTypes = ImagePicker.MediaTypeOptions.Videos;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes,
        allowsMultipleSelection: multiple,
        allowsEditing: false,
        quality: 0.8,
        base64: true,
      });

      if (!result.canceled && result.assets) {
        const imageData = result.assets;

        if (maxFiles) {
          const currentCount = fileList?.length || 0;
          const selectedCount = multiple ? imageData.length : 1;
          const newCount = currentCount + selectedCount;
          
          if (newCount > maxFiles) {
            const errorMessage = `You can only upload up to ${maxFiles} image(s). You selected ${selectedCount} image(s), but only ${maxFiles - currentCount} more can be added.`;
            onError?.(errorMessage);
            setUploading(false);
            return; 
          }
        }

        const modifiedImageData: any = multiple
          ? imageData.map(createImageObject)
          : [createImageObject(imageData[0])];

        const newFiles = fileList ? [...fileList, ...modifiedImageData] : [...modifiedImageData];
        setFileList(newFiles);

        if (!action) {
          onUploadCompleted(modifiedImageData);
        }

        const newUploadFiles = modifiedImageData.map((file: any) => ({
          id: file.id,
          status: "pending" as UploadStatusType,
        }));
        uploadFileListRef.current = newUploadFiles;
        if (action) setUploading(true);
        setDropped(true);
      }
    } catch (err) {
      console.log("Error selecting media: ", err);
      onError?.(err);
    }
  }, [
    accept, fileList, setFileList, uploading, setUploading, uploadFileListRef, beforeUpload, multiple,
    createImageObject, action, onUploadCompleted, onError,
  ]);

  useEffect(() => {
    if (dropped) {
      if (action) processUploadFiles();
      setDropped(false);
    }
  }, [dropped, processUploadFiles, action]);

  return (
    <Pressable onPress={selectFiles} style={{ width, height: width / 160 * 213 }}>
      <UploadBoxContent testID={testID}>{children}</UploadBoxContent>
    </Pressable>
  );
};

export default memo(UploadBox);
