import React, { memo, useMemo } from "react";
import { View, StyleSheet } from "react-native";
import { Icon } from "ui-kit/components/atoms";
import { useConfigMultiUpload, useConfigColors } from "ui-kit/components/provider";
import { useSmScreen } from "ui-kit/hooks/useScreen";
import { getHexColor } from "ui-kit/configs";

interface Props {
  isDragActive?: boolean;
  testID?: string;
  disabled?: boolean;
}

const UploadBoxContent = ({ isDragActive, testID, disabled }: Props) => {
  const colors = useConfigColors();
  const configs = useConfigMultiUpload();
  const isSmScreen = useSmScreen();
  const styleBySize = isSmScreen ? configs?.sizes.medium : configs?.sizes.small;

  const containerStyle = useMemo(() => ([
    styles.container,
    {
      borderColor: isDragActive ? getHexColor(colors, configs?.activeBorderColor) : getHexColor(colors, configs?.borderColor),
      borderRadius: styleBySize?.borderRadius,
      width: styleBySize?.width,
      height: styleBySize?.height,
      backgroundColor: getHexColor(colors, configs?.backgroundColor),
      opacity: disabled ? configs.disabledOpacity : 1,
    }
  ]), [configs, colors, isDragActive, styleBySize, disabled]);

  return (
    <View style={containerStyle} testID={testID ? `${testID}-upload-box` : undefined}>
      <Icon
        name="add"
        size={styleBySize.iconSize}
        color={configs?.addIconColor}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  },
});

export default memo(UploadBoxContent);
