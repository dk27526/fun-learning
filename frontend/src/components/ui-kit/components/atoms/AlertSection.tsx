import React, { ReactNode, useMemo } from "react";
import { Pressable, StyleSheet, View, ViewProps } from "react-native";
import RText from "./RText";
import Icon from "./Icon";
import { getHexColor, AlertSectionTypeName, AlertSectionSizeName, COLOR_NAMES } from "../../configs";
import { useConfigAlertSection, useConfigColors } from "../provider";

export interface AlertSectionProps extends Omit<ViewProps, "style"> {
  type: AlertSectionTypeName;
  title?: string;
  size?: AlertSectionSizeName;
  content?: string | ReactNode;
  icon?: ReactNode;
  hideIcon?: boolean;
  hideCloseBtn?: boolean;
  onPressClose?(): void;
  ctaBtn?: ReactNode;
  verticalAlign?: "middle" | "top";
  ctaBtnPosition?: "middle" | "right";
  closeBtnTestID?: string;
  [key: string]: any;
}

const AlertSection = (props: AlertSectionProps) => {
  const {
    type,
    title,
    size = "medium",
    content,
    icon,
    hideIcon,
    hideCloseBtn,
    onPressClose,
    ctaBtn,
    ctaBtnPosition = "middle",
    verticalAlign = "middle",
    closeBtnTestID,
    ...reactNativeProps
  } = props;
  delete reactNativeProps.style;
  const colors = useConfigColors();
  const configs = useConfigAlertSection();
  const styleByType = configs?.variants?.[type || "info"];
  const configBySize = configs?.sizes?.[size] || configs?.sizes?.medium;

  const containerStyle = useMemo(() => ([
    styles.container,
    {
      borderColor: getHexColor(colors, styleByType?.lineColor),
      backgroundColor: getHexColor(colors, styleByType?.backgroundColor),
      paddingHorizontal: configBySize.paddingHorizontal,
      paddingVertical: configBySize.paddingVertical,
      borderRadius: configs?.borderRadius,
    }
  ]), [styleByType, colors, configs, configBySize]);

  const renderIcon = useMemo(() => {
    if (hideIcon) return null;

    if (!type || !styleByType?.iconName) return null;

    return (
      <View style={[styles.row, { marginRight: configBySize.itemSpacing }]}>
        {icon || <Icon name={styleByType?.iconName} size={configBySize.iconSize} />}
      </View>
    );
  }, [hideIcon, styleByType, type, configBySize, icon]);

  const renderContent = useMemo(() => {
    return (
      <View style={styles.contentContainer}>
        {Boolean(title) && (
          <>
            <RText type={configBySize?.titleType} fontWeight="semibold">{title}</RText>
          </>
        )}
        {Boolean(content) &&
          (typeof content === "string" ? <RText type={configBySize?.messageType}>{content}</RText> : content)
        }
      </View>
    );
  }, [content, title, configBySize]);

  const renderButtons = useMemo(() => {
    const btns = [];
    if (ctaBtn && ctaBtnPosition === "middle") {
      btns.push(ctaBtn);
    }
    if (!hideCloseBtn) {
      btns.push(
        <Pressable testID={closeBtnTestID} hitSlop={8} onPress={onPressClose}>
          <Icon name="close" size={configBySize.iconCloseSize} color="gray300" />
        </Pressable>
      );
    }
    if (ctaBtn && ctaBtnPosition === "right") {
      btns.push(ctaBtn);
    }
    return (
      <View style={styles.row}>
        {btns.map((btn, idx) => (
          <View style={styles.row} key={`alert_btn_${idx}`}>
            <View style={{ width: configBySize.itemSpacing }} />
            {btn}
          </View>
        ))}
      </View>
    );
  }, [closeBtnTestID, ctaBtn, ctaBtnPosition, hideCloseBtn, onPressClose, configBySize]);

  return (
    <View style={[containerStyle, { alignItems: verticalAlign === "top" ? "flex-start" : "center" }]} {...reactNativeProps}>
      {renderIcon}
      {renderContent}
      {renderButtons}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderWidth: 1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  customContentContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
  }
});

export default AlertSection;
