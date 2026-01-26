import React, { Children, ReactElement, memo } from "react";
import { Box, Icon, RText, RView, Space } from "../../atoms";
import { useTranslation } from "@/i18n/context";
import { useCommonStore } from "@/stores/Common";

interface Props {
  children?: ReactElement | ReactElement[];
  testID?: string;
}

const UploadBoxContent = ({ children, testID }: Props) => {
  const { t } = useTranslation();
  const { darkMode } = useCommonStore();

  return (
    <Box
      testID={testID ? `${testID}-upload-box` : ""}
      backgroundColor="backgroundLight2"
      borderRadius="2x"
      padding="6x"
      flex={1}
      borderWidth={darkMode ? 0 : 1}
    >
      {Children.count(children) === 0 ? (
        <RView flex={1} alignItems="center" justifyContent="center">
          <Icon name="image" size={56} color={'contentPrimary'} />
          <Space size="2x" />
          <RText type="l4" align="center">
            {t('selectImage')}
          </RText>
        </RView>
      ) : (
        <>{children}</>
      )}
    </Box>
  );
};

export default memo(UploadBoxContent);
