import { ScreenContainer } from '@/components';
import { Box, RText } from '@/components/ui-kit';
import { useTranslation } from '@/i18n/context';
import React from 'react';

const CloneMe = () => {
  const { t } = useTranslation();

  return (
    <ScreenContainer>
      <Box flex={1} padding='4x'>
        <RText type='l2' fontWeight='bold'>{t('sample')}</RText>
      </Box>
    </ScreenContainer>
  )
}

export default CloneMe;
