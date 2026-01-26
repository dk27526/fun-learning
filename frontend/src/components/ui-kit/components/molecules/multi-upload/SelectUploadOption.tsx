import React from "react";
import { Box, BottomSheet, RText, Space, Icon } from "ui-kit/components";
import { COLOR_NAMES } from "ui-kit/configs";

const OPTIONS = [
  { value: "photos", label: "Photo Library", icon: "gallery-outline" },
  { value: "docs", label: "Choose Files", icon: "folder-outline" },
];

const SelectUploadOptions = ({
  uploadPhotosTitle,
  uploadDocumentsTitle,
  bottomSheetRef,
  onSelect,
}: any) => {
  return (
    <BottomSheet title="Upload" ref={bottomSheetRef} titleAlign="center">
      <Box padding="3x" paddingBottom="4x" gap="3x">
        {OPTIONS.map((option) => (
          <Box
            key={option.value}
            padding="3x"
            borderRadius="2x"
            borderColor={COLOR_NAMES.borderPrimary}
            flexDirection="row"
            alignItems="center"
            onPress={() => onSelect(option.value)}
          >
            <Icon name={option.icon} color={COLOR_NAMES.gray400} size={24} />
            <Space size="3x" horizontal />
            <RText type="l3" color={COLOR_NAMES.gray950} fontWeight="medium">
              {(option.value === "photos"
                ? uploadPhotosTitle
                : uploadDocumentsTitle) || option.label}
            </RText>
          </Box>
        ))}
      </Box>
    </BottomSheet>
  );
};

export default SelectUploadOptions;
