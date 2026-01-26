import React, { MutableRefObject, ReactElement, memo, useCallback, useState, useMemo } from "react";
import { useDropzone } from "react-dropzone";
import { FileType, UploadFileType } from "./Upload";
import UploadBoxContent from "./UploadBoxContent";

interface Props {
  fileList: FileType[] | null;
  setFileList: (newFiles: FileType[] | null) => void;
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
  const action = false;

  const onDrop = useCallback((files: any) => {
    if (beforeUpload) {
      const result = beforeUpload();

      if (result === false) {
        setUploading(false);
        return;
      }
    }

    if (uploading) return;

    if (maxFiles) {
      const currentCount = fileList?.length || 0;
      const newCount = currentCount + files.length;
      
      if (newCount > maxFiles) {
        const errorMessage = `You can only upload up to ${maxFiles} image(s). You selected ${files.length} image(s), but only ${maxFiles - currentCount} more can be added.`;
        onError?.(errorMessage);
        setUploading(false);
        return;
      }
    }
    const modifiedFiles = files.map((file: any) => ({
      id: Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      file,
      uri: file.path,
      progress: 0,
    }));
    const newFiles = fileList ? [...fileList, ...modifiedFiles] : [...modifiedFiles];
    setFileList(newFiles);

    if (!action) {
      onUploadCompleted(modifiedFiles);
    }

    const newUploadFiles = modifiedFiles.map((file: any) => ({
      id: file.id,
      status: "pending",
    }));
    uploadFileListRef.current = newUploadFiles;
  }, [
    fileList, setFileList, setUploading, uploadFileListRef, uploading, beforeUpload,
    action, onUploadCompleted, onError, maxFiles,
  ]);

  const handledAccept = useMemo(() => {
    const data: { [key: string]: string[] } = {};

    if (accept?.includes("images")) {
      data["image/*"] = [];
    }

    if (accept?.includes("videos")) {
      data["video/*"] = [];
    }

    return data;
  }, [accept]);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    multiple,
    accept: handledAccept,
  });

  return (
    <div {...getRootProps()} style={{ width, height: width / 160 * 213, display: "flex" }}>
      <UploadBoxContent testID={testID}>
        {children}
      </UploadBoxContent>
      <input className="dz-hidden-input" type="file" {...getInputProps()} />
    </div>
  );
};

export default memo(UploadBox);
