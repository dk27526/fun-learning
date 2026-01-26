import React, {
  MutableRefObject, useCallback, useEffect, useMemo, memo, useState, forwardRef, useImperativeHandle, useRef,
} from "react";
import { View, StyleSheet, Pressable } from "react-native";
import axios from "axios";
import { Icon, RText, Space, Progress } from "ui-kit/components/atoms";
import { useConfigUpload, useConfigColors } from "ui-kit/components/provider";
import { isNativeApp } from "ui-kit/utils";
import { COLORS, getHexColor } from "ui-kit/configs";
import { humanFileSize } from "./utils";
import { FileType, UploadFileType } from "./Upload";
import Thumbnail from "./Thumbnail";

interface Props {
  fileList: FileType[] | null;
  setFileList: (newFiles: FileType[] | null) => void;
  uploadFileListRef: MutableRefObject<UploadFileType[] | null>;
  processUploadFiles: () => void;
  action?: string;
  method: string;
  errorText?: string;
  showDetailedError?: boolean;
  tryAgainText?: string;
  testID?: string;
  fileKey: string;
  uploadDataRef: MutableRefObject<any>;
  onUploadCompleted: (data?: any) => void;
  currentFiles: FileType[] | null;
  uploadCompleted?: boolean;
  setUploadCompleted: (value: boolean) => void;
  onRemove?: (id: number) => void;
}

const FileList = forwardRef((props: Props, ref) => {
  const {
    fileList,
    setFileList,
    uploadFileListRef,
    processUploadFiles,
    action,
    method,
    errorText,
    showDetailedError,
    tryAgainText,
    testID,
    fileKey,
    uploadDataRef,
    onUploadCompleted,
    currentFiles,
    uploadCompleted,
    setUploadCompleted,
    onRemove,
  } = props;
  const fileRefs = useRef<any>({});

  useImperativeHandle(ref, () => ({
    uploadFile: (id: number) => fileRefs.current[id]?.uploadFile?.(id),
  }));

  if (!fileList?.length) return null;

  return (
    <>
      {fileList.map((file: FileType, index) => (
        <File
          ref={r => fileRefs.current[file.id] = r}
          {...{
            file,
            fileList,
            setFileList,
            uploadFileListRef,
            processUploadFiles,
            action,
            method,
            errorText,
            showDetailedError,
            tryAgainText,
            testID,
            fileKey,
            uploadDataRef,
            index,
            onUploadCompleted,
            currentFiles,
            uploadCompleted,
            setUploadCompleted,
            onRemove,
          }}
          key={file.id}
        />
      ))}
    </>
  );
});

type FileProps = Props & {
  file: FileType;
  index: number;
}

const File = forwardRef((props: FileProps, ref) => {
  const {
    file,
    fileList,
    setFileList,
    uploadFileListRef,
    action,
    method,
    errorText,
    showDetailedError,
    tryAgainText,
    testID,
    fileKey,
    uploadDataRef,
    processUploadFiles,
    index,
    onUploadCompleted,
    uploadCompleted,
    setUploadCompleted,
    onRemove,
  } = props;
  const colors = useConfigColors();
  const configs = useConfigUpload();
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const uploading = useRef(false);

  const { baseURL } = configs;

  useEffect(() => {
    if (action) return;

    const timeout = setTimeout(() => {
      setProgress(10);
      setTimeout(() => {
        setProgress(50);
      }, 100);
      setTimeout(() => {
        setProgress(100);
      }, 200);
    }, 500);

    return () => {
      clearTimeout(timeout);
    };
  }, [action]);


  const uploadFile = useCallback(async (id: number) => {
    try {
      if (uploading.current) return;
      if (file.id !== id) return;
      uploading.current = true;
      setProgress(0);
      setError(false);
      setUploadCompleted(true);
      const currentUploadFile = uploadFileListRef.current?.find(item => item.id === file.id);

      const formData = new FormData();
      const fileObject: any = {
        name: file.name,
        type: file.type,
        uri: file.uri,
      };
      formData.append(fileKey, isNativeApp ? fileObject : file.file);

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
          if (!progressEvent.total || !fileList) return;

          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setProgress(progress);

          if (progress === 100) {
            const newUploadFileList = uploadFileListRef.current?.map(item => {
              if (item.id === currentUploadFile?.id) item.status = "done";

              return item;
            }) || [];

            uploadFileListRef.current = newUploadFileList;
            processUploadFiles();
          }
        },
      });

      const responseData = response.data;
      responseData.fileId = file.id;
      uploadDataRef.current = [...uploadDataRef.current, responseData];

      const lastFile = fileList?.[fileList.length - 1];
      if (file.id === lastFile?.id) {
        onUploadCompleted(uploadDataRef.current);
      }
    } catch (e) {
      console.log("Error uploading file: ", file.name, e);
      setError(true);
      setErrorMessage((e as any)?.response?.data?.error);
      processUploadFiles();
    } finally {
      uploading.current = false;
    }
  }, [
    file, fileList, method, baseURL, action, fileKey, uploadFileListRef,
    uploadDataRef, processUploadFiles, onUploadCompleted, setUploadCompleted,
  ]);

  useImperativeHandle(ref, () => ({
    uploadFile,
  }));

  const uploadAgain = useCallback(() => {
    uploadFile(file.id);
  }, [uploadFile, file]);

  const removeFile = useCallback((id?: number) => {
    if (!id) return;

    const newFiles = fileList?.filter((file) => file.id !== id) || null;
    setFileList(newFiles);

    const fileData = uploadDataRef.current?.find((item: any) => item.fileId === id);
    const removedId = fileData ? fileData.id : id;
    onRemove?.(removedId);

    uploadDataRef.current = uploadDataRef.current?.filter((item: any) => item.id !== removedId);

    setUploadCompleted(false);
  }, [fileList, setFileList, setUploadCompleted, onRemove, uploadDataRef]);

  const uploadFileStyle = useMemo(() => ([
    styles.uploadFile,
    {
      borderColor: error ? getHexColor(colors, configs?.errorBorderColor) : getHexColor(colors, configs?.borderColor),
      borderRadius: configs?.borderRadius,
      // paddingVertical: configs?.listPaddingVertical,
      // paddingHorizontal: configs?.listPaddingHorizontal,
      backgroundColor: error ? getHexColor(colors, configs?.errorBackgroundColor) : getHexColor(colors, configs?.backgroundColor),
    }
  ]), [configs, colors, error]);

  const uploadThumbnailIcon = useMemo(() => {
    if (file.type.includes("image")) return configs.uploadThumbnailImageIcon;
    if (file.type.includes("video")) return configs.uploadThumbnailVideoIcon;

    return configs.uploadThumbnailFileIcon;
  }, [configs, file]);

  const uploadThumbnailIconName = useMemo(() => {
    if (file.type.includes("image")) return "image";
    if (file.type.includes("video")) return "video";

    return "file";
  }, [file]);

  return (
    <View testID={testID ? `${testID}-upload-list` : ""}>
      {index > 0 && <Space size="4x" />}
      <View style={uploadFileStyle}>
        <Thumbnail file={file} />
        <Space size="4x" horizontal />
        {/* <View style={styles.fileContent}>
          {!!error && (
            <>
              <RText
                type={configs?.fileNameType}
                color={configs?.errorTextColor}
                fontWeight="medium"
              >
                {errorText || "Upload failed, please try again"}
              </RText>
              {showDetailedError && errorMessage && <RText
                type={configs?.fileNameType}
                color={configs?.errorTextColor}
                fontWeight="medium"
              >
                {errorMessage}
              </RText>}
            </>
          )}
          <View style={styles.fileName}>
            <RText
              type={configs?.fileNameType}
              fontWeight={configs?.errorTextColor ? "regular" : "medium"}
              color={error ? configs?.errorTextColor : configs?.fileNameColor}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {file.name}
            </RText>
          </View>
          {!error && <RText
            type={configs?.fileSizeType}
            color={configs?.fileSizeColor}
          >
            {humanFileSize(file.size)}
          </RText>}
          {error && <RText
            type={configs?.fileSizeType}
            fontWeight="medium"
            color={configs?.errorTextColor}
            onPress={() => uploadAgain()}
          >
            {tryAgainText || "Try again"}
          </RText>}
          {!error && progress > 0 && (
            <>
              <Space size="1x" />
              <Progress percent={progress} labelVisible />
            </>
          )}
        </View> */}
        <Pressable style={styles.trash} onPress={() => removeFile(file.id)}>
          {error ? (
            <>
              {configs.trashIconError || (
                <Icon name="trash" size={20} color={"red500"} />
              )}
            </>
          ) : (
            <>
              {configs.trashIcon || (
                <Icon name="trash" size={20} color={"red"} />
              )}
            </>
          )}
        </Pressable>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  uploadFile: {
    alignItems: "flex-start",
  },
  fileContent: {
    flex: 1,
    paddingRight: 36,
  },
  fileName: {
    width: "100%",
    paddingRight: 36,
  },
  trash: {
    position: "absolute",
    top: 10,
    right: 10,
    padding: 6,
  },
 
  checkIcon: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 16,
    height: 16,
    backgroundColor: COLORS.primaryA,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  }
});

export default memo(FileList);
