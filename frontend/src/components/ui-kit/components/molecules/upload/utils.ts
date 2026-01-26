import { isIos, isWeb } from "ui-kit/utils";

export const humanFileSize = (bytes: number) => {
  const thresh = 1000, dp = 1;

  if (Math.abs(bytes) < thresh) {
    return bytes + " B";
  }

  const units = ["KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
  let u = -1;
  const r = 10**dp;

  do {
    bytes /= thresh;
    ++u;
  } while (Math.round(Math.abs(bytes) * r) / r >= thresh && u < units.length - 1);


  return bytes.toFixed(dp) + " " + units[u];
};

const getFileName = (file: any) => {
  if (isWeb) {
    return file.name;
  }

  return isIos ? file.filename : file.path.substring(file.path.lastIndexOf("/") + 1);
};

export const formatBeforeUploadFileData = (files: any[]) => {
  return files.map((file: any) => {
    return {
      name: getFileName(file),
      size: file.size,
      type: isWeb ? file.type : file.mime,
      path: file.path,
      file,
    };
  });
};
