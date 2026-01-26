import React, { memo, useCallback, useRef } from "react";
import { Pressable } from "react-native";
import * as ImagePicker from 'expo-image-picker';
import { isAndroid, isIos } from "ui-kit/utils/platform";
import UploadBoxContent from "./UploadBoxContent";
import { MultiFileType } from "./MultiUpload";
import { formatBeforeUploadFileData } from "../upload/utils";
import SelectUploadOptions from "./SelectUploadOption";

interface Props {
  action?: string;
  fileList: MultiFileType[];
  disabled?: boolean;
  testID?: string;
  maxUploadFiles: number;
  uploadPhotosTitle?: string;
  uploadDocumentsTitle?: string;
  setFileList: (newFiles: MultiFileType[]) => void;
  onUpdate?: (data: any) => void;
  onError?: (error: any) => void;
  beforeUpload?: (item: any) => boolean;
  setUploadingIds: (data: number[]) => void;
  accept?: ("images" | "videos" | "docs")[];
}

const UploadBox = ({
  action,
  fileList,
  disabled,
  testID,
  maxUploadFiles,
  uploadPhotosTitle,
  uploadDocumentsTitle,
  onUpdate,
  setFileList,
  beforeUpload,
  setUploadingIds,
  accept,
  onError,
}: Props) => {
  const bottomSheetRef: any = useRef(null);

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

  const openSelectOption = () => {
    if (accept?.includes("docs") && accept?.includes("images")) {
      bottomSheetRef.current?.open();
    } else if (accept?.includes("images") || accept?.includes("videos")) {
      selectFiles("photos");
    } else if (accept?.includes("docs")) {
      selectFiles("docs");
    }
  };

  const selectFiles = useCallback(async (type: "photos" | "docs") => {
    try {
      let fileData: any;

      if (type === "docs") {
        // const opts: any = {
        //   type: [DocumentPicker.types.pdf],
        //   allowMultiSelection: true,
        //   mode: "open",
        // };

        // if (isAndroid) {
        //   opts.copyTo = "documentDirectory";
        // }
        // const docs = await DocumentPicker.pick(opts);

        // fileData = docs.map((doc: any) => ({
        //   filename: doc.name,
        //   size: doc.size,
        //   mime: doc.type,
        //   path: isAndroid ? doc.fileCopyUri : doc.uri,
        // }));
      } else {
        // Request permissions
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          onError?.('Permission to access media library was denied');
          return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.All,
          allowsMultipleSelection: true,
          allowsEditing: false,
          quality: 0.8,
          base64: true,
          selectionLimit: maxUploadFiles,
        });

        if (!result.canceled && result.assets) {
          fileData = result.assets;
        } else {
          return; // User canceled
        }
      }

      bottomSheetRef.current?.close();

      if (fileList.length + fileData.length > maxUploadFiles) {
        fileData = fileData.slice(0, maxUploadFiles - fileList.length);
      }

      if (beforeUpload) {
        const result = beforeUpload(formatBeforeUploadFileData(fileData));

        if (result === false) return;
      }

      const modifiedImageData: any = fileData.map(createImageObject);

      const newImagesData = fileList ? [...fileList, ...modifiedImageData] : [...modifiedImageData];

      setFileList(newImagesData);

      if (!action) {
        onUpdate?.(newImagesData);
      } else {
        const listIds = modifiedImageData.reduce((acc: any, cur: any) => [...acc, cur.id], []);
        setUploadingIds(listIds);
      }
    } catch (err: any) {
      onError?.(err);
      console.log("Error selecting media: ", err);
    }
  }, [
    onError,
    fileList,
    setFileList,
    createImageObject,
    action,
    onUpdate,
    beforeUpload,
    maxUploadFiles,
    setUploadingIds,
  ]);

  if (disabled) return <UploadBoxContent disabled />;

  return (
    <Pressable onPress={openSelectOption}>
      <SelectUploadOptions
        uploadPhotosTitle={uploadPhotosTitle}
        uploadDocumentsTitle={uploadDocumentsTitle}
        bottomSheetRef={bottomSheetRef}
        onSelect={selectFiles}
      />
      <UploadBoxContent
        {...{
          disabled,
          testID,
        }}
      />
    </Pressable>
  );
};

export default memo(UploadBox);
