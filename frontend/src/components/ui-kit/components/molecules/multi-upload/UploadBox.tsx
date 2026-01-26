import React, { memo, useCallback, useMemo } from "react";
import { useDropzone } from "react-dropzone";
import UploadBoxContent from "./UploadBoxContent";
import { MultiFileType } from "./MultiUpload";
import { formatBeforeUploadFileData } from "../upload/utils";

interface Props {
  action?: string;
  fileList: MultiFileType[];
  disabled?: boolean;
  testID?: string;
  maxUploadFiles: number;
  setFileList: (newFiles: MultiFileType[]) => void;
  onUpdate?: (data: any) => void;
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
  onUpdate,
  setFileList,
  beforeUpload,
  setUploadingIds,
  accept,
}: Props) => {
  const onDrop = useCallback((files: any) => {
    if (!files.length) return;

    if (fileList.length + files.length > maxUploadFiles) {
      files = files.slice(0, maxUploadFiles - fileList.length);
    }

    if (beforeUpload) {
      const result = beforeUpload(formatBeforeUploadFileData(files));

      if (result === false) return;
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
      onUpdate?.(newFiles);
    } else {
      const listIds = modifiedFiles.reduce((acc: any, cur: any) => [...acc, cur.id], []);
      setUploadingIds(listIds);
    }
  }, [fileList, setFileList, action, onUpdate, beforeUpload, maxUploadFiles, setUploadingIds]);

  const handledAccept = useMemo(() => {
    const data: { [key: string]: string[] } = {};

    if (accept?.includes("images")) {
      data["image/*"] = [];
    }

    if (accept?.includes("videos")) {
      data["video/*"] = [];
    }

    if (accept?.includes("docs")) {
      data["application/pdf"] = [".pdf"];
    }

    return data;
  }, [accept]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: maxUploadFiles > 1,
    accept: handledAccept,
    maxFiles: maxUploadFiles,
  });

  if (disabled) return <UploadBoxContent disabled />;

  return (
    <>
      <div {...getRootProps()}>
        <UploadBoxContent
          {...{
            isDragActive,
            disabled,
            testID,
          }}
        />
        <input className="dz-hidden-input" type="file" {...getInputProps()} />
      </div>
    </>
  );
};

export default memo(UploadBox);
