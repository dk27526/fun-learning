import { COLOR_NAMES } from "./Color";
import { UploadConfigType } from "./types";
import { TYPO_VARIANT_NAMES } from "./Typography";

export const DEFAULT_UPLOAD_CONFIGS: UploadConfigType = {
  borderRadius: 8,
  borderColor: COLOR_NAMES.borderPrimary,
  activeBorderColor: COLOR_NAMES.primaryA,
  iconOutlineBackgroundColor: COLOR_NAMES.purple50,
  uploadPaddingHorizontal: 24,
  uploadPaddingVertical: 16,
  backgroundColor: COLOR_NAMES.white,
  disabledBackgroundColor: COLOR_NAMES.gray,
  errorTextColor: COLOR_NAMES.red500,
  errorBorderColor: COLOR_NAMES.red200,
  errorBackgroundColor: COLOR_NAMES.red50,
  iconBackgroundColor: COLOR_NAMES.purple100,
  errorIconBackgroundColor: COLOR_NAMES.red100,
  listPaddingHorizontal: 16,
  listPaddingVertical: 16,
  fileNameType: TYPO_VARIANT_NAMES.l3,
  fileNameColor: COLOR_NAMES.contentPrimary,
  fileSizeType: TYPO_VARIANT_NAMES.l3,
  fileSizeColor: COLOR_NAMES.contentSecondary,
  baseURL: undefined,
  uploadIcon: undefined,
  trashIconError: undefined,
  trashIcon: undefined,
  uploadThumbnailImageIcon: undefined,
  uploadThumbnailVideoIcon: undefined,
  uploadThumbnailFileIcon: undefined,
};
