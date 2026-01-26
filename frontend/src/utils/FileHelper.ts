import apiClient from "@/stores/api-client";
import { SelectedFile } from "@/types";
import { Platform } from "react-native";

// Helper function to upload file to S3 using presigned URL
export const uploadFileToS3 = async (file: SelectedFile): Promise<string> => {
  const fileNameRaw = Platform.OS === "web"
    ? file.file.name
    : file.file.fileName;

  const fileName = `${(fileNameRaw || 'image')
    .replace(/[^a-zA-Z0-9]/g, '')
    .substring(0, 20)}_${Date.now()}`;

  const fileExtension = (fileNameRaw?.split('.').pop() || 'jpg').toLowerCase();
  const serverSidePath = `kids/input_images/${fileName}.${fileExtension}`;

  const contentType =
    Platform.OS === "web"
      ? file.file.type
      : file.file.mimeType;

  const presignedResponse = await apiClient.Api.User.getUploadPresignedUrl({
    serverSidePath,
    contentType
  });

  if (!presignedResponse.data?.success) {
    throw new Error('Failed to get upload URL');
  }

  const presignedUrl = presignedResponse.data.data;

  let blob: any;

  if (Platform.OS === "web") {
    blob = file.file;
  } else {
    const response = await fetch(file.file.uri);
    blob = await response.blob();
  }
  const uploadResponse = await fetch(presignedUrl, {
    method: 'PUT',
    body: blob,
    headers: {
      'Content-Type': contentType || 'application/octet-stream',
    },
  });

  if (uploadResponse.status !== 200) return undefined;
  const u = new URL(presignedUrl);
  return `${u.origin}${u.pathname}`;
};
