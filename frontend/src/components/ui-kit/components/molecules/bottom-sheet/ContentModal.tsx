import React, { Children, ReactElement, forwardRef, useCallback, useImperativeHandle, useMemo, useRef } from "react";
import { Pressable, ScrollView, StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { Modal } from "../../molecules";
import { RText, Space, Icon } from "ui-kit/components/atoms";
import { useSmScreen } from "ui-kit/hooks/useScreen";

import { useConfigBottomSheet } from "ui-kit/components/provider";
import { BottomSheetProps } from "./BottomSheet";

const BottomSheetContent = forwardRef((props: BottomSheetProps, ref) => {
  const {
    title,
    width,
    children,
    onClose,
    onOpen: propOnOpen,
    testID,
    hideHeader,
    scroll,
    height,
    footer,
    titleAlign,
    overflowBody,
    header = null
  } = props;
  const configs = useConfigBottomSheet();
  const isSmScreen = useSmScreen();
  const bottomSheetRef = useRef<any>();

  const openModal = useCallback(() => {
    bottomSheetRef.current?.open();
    propOnOpen?.();
  }, [bottomSheetRef, propOnOpen]);

  const closeModal = useCallback(() => {
    bottomSheetRef.current?.close();
  }, [bottomSheetRef]);

  useImperativeHandle(ref, () => ({
    open: openModal,
    close: closeModal,
  }));

  const onPressClose = useCallback(() => {
    bottomSheetRef.current?.close();
  }, [bottomSheetRef]);

  const headerStyle = useMemo(() => ({
    backgroundColor: configs.headerBackgroundColor,
    borderBottomColor: configs.headerBorderColor,
    borderTopLeftRadius: configs.borderRadius,
    borderTopRightRadius: configs.borderRadius,
  }), [configs]);

  const handleOnClose = useCallback(() => {
    if (onClose) onClose();
  }, [onClose]);

  const containerStyle = useMemo(() => ({
    maxHeight: height,
  }), [height]);

  const headerTitleStyle: StyleProp<ViewStyle> = useMemo(() => ({
    flex: 1,
    alignItems: titleAlign === "center" ? "center" : undefined,
  }), [titleAlign]);

  const shouldRenderDefaultHeader = !header && (!!title && !hideHeader);

  return (
    <Modal
      ref={bottomSheetRef}
      type="empty"
      width={width}
      testID={testID}
      onClose={handleOnClose}
    >
      <View style={containerStyle}>
        {shouldRenderDefaultHeader ? (
          <View style={[styles.header, headerStyle]}>
            {titleAlign === "center" && (
              <>
                <View style={{ width: configs.btnCloseSize }} />
                <Space size="3x" horizontal />
              </>
            )}
            <View style={headerTitleStyle}>
              {typeof title === "string" ? (
                <RText
                  testID={`${testID}-title`}
                  type={isSmScreen ? "h6" : "l1"}
                  fontWeight="semibold"
                >
                  {title}
                </RText>
              ) : (
                <View testID={`${testID}-title`}>{title}</View>
              )}
            </View>
            <Space size="3x" horizontal />
            <Pressable style={styles.closeBtn} onPress={onPressClose} testID="modal-close">
              <Icon name="close" color={configs.btnCloseColor} size={configs.btnCloseSize} />
            </Pressable>
          </View>
        ) : header}
        {!!Children.count(children) && (
          <Body
            overflowBody={overflowBody}
            scroll={scroll}
            testID={`${testID}-body`}
          >
            {children}
          </Body>
        )}
        {footer}
      </View>
    </Modal>
  );
});

const Body = ({ children, scroll, testID, overflowBody }: {
  children?: ReactElement | ReactElement[];
  scroll?: boolean;
  testID: string;
  overflowBody?: "visible" | "hidden";
}) => {
  const bodyStyles = useMemo(
    () => [
      styles.fluid,
      overflowBody === "visible" ? [{ overflow: "visible", zIndex: 1 }] : {},
    ],
    [overflowBody]
  );

  return scroll ? (
    <ScrollView
      style={bodyStyles}
      testID={testID}
      keyboardShouldPersistTaps="handled"
    >
      <Pressable>
        {children}
      </Pressable>
    </ScrollView>
  ) : (
    <View
      style={bodyStyles}
      testID={testID}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  fluid: {
    flex: 1,
  },
  closeBtn: {
    cursor: "pointer",
    zIndex: 1,
  },
});

export default BottomSheetContent;
