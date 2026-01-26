import React, { useState } from "react";
import { Row, Col } from "ui-kit/components/atoms";
import UploadBox from "./UploadBox";
import UploadItem from "./UploadItem";

interface Props {
  action?: string;
  method?: "POST" | "PUT";
  fileKey?: string;
  errorText?: string;
  testID?: string;
  maxUploadFiles?: number;
  disabled?: boolean;
  uploadPhotosTitle?: string;
  uploadDocumentsTitle?: string;
  onUpdate?: (data: any) => void;
  onError?: (error: any) => void;
  beforeUpload?: (item: any) => boolean;
  accept?: ("images" | "videos" | "docs")[];
}

export type MultiFileType = {
  id: number;
  name: string;
  size: number;
  file: File;
  type: string;
  uri: string;
}

const MultiUpload = ({
  action,
  method = "POST",
  fileKey = "file",
  errorText,
  testID,
  maxUploadFiles = 10,
  disabled,
  uploadPhotosTitle,
  uploadDocumentsTitle,
  onUpdate,
  beforeUpload,
  accept = ["images", "videos", "docs"],
  onError,
}: Props) => {
  const [fileList, setFileList] = useState<MultiFileType[]>([]);
  const [uploadingIds, setUploadingIds] = useState<number[]>([]);
  const [uploadData, setUploadData] = useState<any>([]);

  return (
    <Row horizontalGutter="3x" verticalGutter="3x">
      {fileList?.map((item, index) => (
        <Col key={item.id}>
          <UploadItem
            {...{
              fileList,
              setFileList,
              item,
              action,
              method,
              fileKey,
              testID,
              onUpdate,
              uploadData,
              setUploadData,
              index,
              errorText,
              uploadingIds,
              setUploadingIds,
            }}
          />
        </Col>
      ))}
      {fileList?.length < maxUploadFiles && (
        <Col>
          <UploadBox
            {...{
              action,
              fileList,
              disabled,
              testID,
              uploadPhotosTitle,
              uploadDocumentsTitle,
              setFileList,
              onUpdate,
              beforeUpload,
              maxUploadFiles,
              setUploadingIds,
              accept,
              onError,
            }}
          />
        </Col>
      )}
    </Row>
  );
};

export default MultiUpload;
