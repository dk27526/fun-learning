import React, { ReactElement, memo, useMemo } from "react";
import { View, StyleSheet } from "react-native";
import RText, { RTextProps } from "./RText";
import Space from "./Space";
import { useConfigColors, useConfigEmpty } from "../provider";

interface Props {
  icon?: ReactElement;
  iconSize?: number;
  size?: "small" | "medium" | "large";
  title?: string;
  titleProps?: RTextProps;
  description?: ReactElement;
  cta?: ReactElement;
  testID?: string;
}

const Empty = ({
  icon,
  iconSize,
  size = "medium",
  title,
  titleProps,
  description,
  cta,
  testID,
}: Props) => {
  const colors = useConfigColors();
  const configs = useConfigEmpty();
  const configsBySize = configs.variants[size];

  const iconWrapperStyle = useMemo(() => ({
    width: configsBySize?.iconSize,
    height: configsBySize?.iconSize,
    borderRadius: configsBySize?.iconSize,
  }), [configsBySize]);


  return (
    <View style={styles.container} testID={testID}>
      {icon ? (
        <>{icon}</>
      ) : null}
      <Space size={configsBySize?.iconSpacing} />
      {title && (
        <RText
          type={titleProps?.type || configsBySize?.titleType}
          color={titleProps?.color || configs?.titleColor}
          fontWeight="semibold"
        >
          {title}
        </RText>
      )}
      <RText>{description}</RText>
      {cta && <>
        <Space size={configsBySize?.ctaSpacing} />
        {cta}
      </>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
});

export default memo(Empty);
