import React from "react";
import { Box, Icon, Row, RText, RView, Space } from "@/components/ui-kit";

interface Props {
  title?: string;
  onBack?: () => void;
  right?: any;
}

const ScreenHeader = (props: Props) => {
  const { title, onBack, right } = props
  return (
    <Box
      padding="4x"
      paddingBottom="2x"
      paddingTop="3x"
      flexDirection="row"
      alignItems="center"
      justifyContent="space-between"
      position="relative"
    >
      <Box hitSlop={10} onPress={onBack} alignItems="flex-start" zIndex={99}>
        {onBack && <Icon name="arrow-left" size={24} />}
      </Box>
      <Box position="absolute" left={40} right={40} bottom={8} alignItems="center">
        <RText type="l2" fontWeight="semibold" textAlign="center" numberOfLines={1} testID='detail-title'>
          {title}
        </RText>
      </Box>
      <Box minWidth={40} alignItems="flex-end">
        {right}
      </Box>
    </Box>
  );
};

export default ScreenHeader;
