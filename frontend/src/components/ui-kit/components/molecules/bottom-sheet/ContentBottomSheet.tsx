import React, {
  useEffect, useState, useMemo, ReactElement, forwardRef, useImperativeHandle, useCallback, useRef, Children,
} from "react";
import {
  Modal,
  StyleSheet,
  Pressable,
  View,
  StyleProp,
  ViewStyle,
  Dimensions,
  PanResponder,
  ScrollView,
  SafeAreaView,
  Animated,
  Easing,
  KeyboardAvoidingView,
  LayoutChangeEvent,
} from "react-native";
import { useOrientation } from "ui-kit/hooks";
import { isWeb, isIos, isNativeApp } from "ui-kit/utils/platform";
import { RText, Icon, Space } from "ui-kit/components/atoms";
import { useConfigBottomSheet, useModalContext, useConfigColors } from "ui-kit/components/provider";
import { BottomSheetProps } from "./BottomSheet";
import { getHexColor } from "ui-kit/configs";
import { PortalHost } from "@gorhom/portal";

const EXTRA_BOTTOM_HEIGHT = 100;
const DRAG_THRESHOLD = 60;
const MAX_UPWARD = 40;
const HEADER_PADDING_VERTICAL = 8;
const HEADER_DEFAULT_MIN_HEIGHT = 24;

const getHeights = () => {
  const { height: screenHeight } = Dimensions.get("screen");
  const bottomSheetDefaultHeight = screenHeight / 2;
  const bottomSheetMaxHeight = screenHeight * 0.9;

  return {
    bottomSheetDefaultHeight,
    bottomSheetMaxHeight
  };
};

const waitAnimationFrame = () => new Promise((resolve) => {
  if (typeof requestAnimationFrame === "function") {
    requestAnimationFrame(resolve);
  } else {
    setTimeout(resolve, 1);
  }
});

const BottomSheetContent = forwardRef((props: BottomSheetProps, ref) => {
  const {
    testID,
    title,
    onClose: propOnClose,
    onOpen: propOnOpen,
    children,
    backDropClosable = true,
    scroll = false,
    height,
    animation = true,
    shouldPreventMultiModal = true,
    bodyBackgroundColor,
    hideCloseButton,
    headerAction,
    backdropColor,
    squareCorner,
    hideHeader,
    titleAlign = "left",
    footer,
    disableGesture,
    header = null,
  } = props;
  const configs = useConfigBottomSheet();
  const orientation = useOrientation();
  const { preventMultiModal, setModalShowing, setIsClosingModal } = useModalContext();
  const { bottomSheetMaxHeight } = useMemo(() => getHeights(), [orientation]);
  const [visible, setVisible] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(HEADER_DEFAULT_MIN_HEIGHT);
  const caculatedHeight = (height === "100%" || (height || 0) > bottomSheetMaxHeight) ? bottomSheetMaxHeight : height;
  const bottomSheetTranslateY = useRef(new Animated.Value(bottomSheetMaxHeight)).current;
  const lastGestureDy = useRef(0);
  const closeRef = useRef<() => void>(() => null);
  const colors = useConfigColors();
  const bodyBgColor = bodyBackgroundColor || configs.bodyBackgroundColor;

  const springBack = useCallback(() => {
    Animated.spring(bottomSheetTranslateY, {
      toValue: 0,
      useNativeDriver: true
    }).start();
    lastGestureDy.current = 0;
  }, [bottomSheetTranslateY]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (e, gesture) => {
        if (gesture.dy + lastGestureDy.current < -MAX_UPWARD) return;

        bottomSheetTranslateY.setValue(gesture.dy + lastGestureDy.current);
      },
      onPanResponderRelease: (e, gesture) => {
        lastGestureDy.current += gesture.dy;

        if (lastGestureDy.current < -MAX_UPWARD) {
          lastGestureDy.current = -MAX_UPWARD;
        }

        if (gesture.dy > 0) {
          if (gesture.dy <= DRAG_THRESHOLD) springBack();
          else closeRef.current();
        } else springBack();
      },
    })
  ).current;

  const backDropMaskStyle = useMemo(() => ([
    styles.backDropMask,
    {
      backgroundColor: backdropColor || configs?.backdropBackgroundColor,
      opacity: animation ? bottomSheetTranslateY.interpolate({
        inputRange: [0, bottomSheetMaxHeight],
        outputRange: [1, 0],
        extrapolate: "clamp"
      }) : 1
    }
  ]), [animation, bottomSheetMaxHeight, bottomSheetTranslateY, configs, backdropColor]);

  const bottomSheetStyle = useMemo(() => ([
    styles.bottomSheet,
    {
      height: caculatedHeight || undefined,
      backgroundColor: getHexColor(colors, bodyBgColor),
      transform: [{
        translateY: animation ? bottomSheetTranslateY : 0
      }],
      borderTopLeftRadius: squareCorner ? 0 : configs.borderRadius,
      borderTopRightRadius: squareCorner ? 0 : configs.borderRadius,
    }
  ]), [caculatedHeight, animation, bottomSheetTranslateY, bodyBgColor, configs, colors, squareCorner]);

  const bodyStyle = useMemo(() => [
    {
      backgroundColor: bodyBgColor,
      borderTopLeftRadius: squareCorner ? 0 : configs.borderRadius,
      borderTopRightRadius: squareCorner ? 0 : configs.borderRadius,
    },
  ], [bodyBgColor, configs, squareCorner]);

  const headerStyle = useMemo(() => [
    styles.header,
    {
      borderTopLeftRadius: squareCorner ? 0 : configs.borderRadius,
      borderTopRightRadius: squareCorner ? 0 : configs.borderRadius,
      backgroundColor: getHexColor(colors, configs.headerBackgroundColor),
      // borderBottomColor: configs.headerBorderColor,
      ...(typeof title !== "string" ? { minHeight: headerHeight + HEADER_PADDING_VERTICAL * 2 } : {})
    },
    titleAlign === "center" && styles.headerTitleCenter,
  ], [configs, squareCorner, titleAlign, headerHeight, title]);

  const onOpen = useCallback((cb?: () => void) => {
    setModalShowing?.(true);
    setVisible(true);

    Animated.spring(bottomSheetTranslateY, {
      toValue: 0,
      useNativeDriver: true,
    }).start(() => {
      if (cb) cb();
      propOnOpen?.();
    });
  }, [bottomSheetTranslateY, setModalShowing, propOnOpen]);

  const onClose = useCallback((ignoreOnCloseProp?: boolean) => {
    if (!visible) return;
    setIsClosingModal?.(true);
    Animated.timing(bottomSheetTranslateY, {
      toValue: bottomSheetMaxHeight,
      duration: animation ? 250 : 0,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true
    }).start(async () => {
      await waitAnimationFrame();
      setVisible(false);
      setIsClosingModal?.(false);
      setModalShowing?.(false);
      if (propOnClose && !ignoreOnCloseProp) propOnClose();
    });

    lastGestureDy.current = 0;
  }, [animation, visible, bottomSheetMaxHeight, bottomSheetTranslateY, propOnClose, setModalShowing, setIsClosingModal]);

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);


  useEffect(() => {
    return () => {
      setIsClosingModal?.(false);
      setModalShowing?.(false);
    };
  }, []);

  const onBackDropClose = () => {
    if (backDropClosable) onClose();
  };

  useImperativeHandle(ref, () => ({
    open: (data: any) => shouldPreventMultiModal && isNativeApp && !!preventMultiModal
      ? preventMultiModal(onOpen, data)
      : onOpen(data),
    close: (ignoreOnCloseProp?: boolean) => onClose(ignoreOnCloseProp),
  }));

  const titleContainerStyles = useMemo(() => ([
    styles.titleContainer,
    titleAlign === "center" && styles.titleContainerCenter,
  ]), [titleAlign]);

  const headerRightStyles = useMemo(() => ([
    styles.headerRight,
    titleAlign === "center" && styles.headerRightCenter,
  ]), [titleAlign]);

  const handleBoxLayout = useCallback((event: LayoutChangeEvent) => {
    const { height } = event.nativeEvent.layout;
    setHeaderHeight(height);
  }, []);

  const shouldRenderDefaultHeader = !header && (!!title && !hideHeader);

  return (
    <Modal
      transparent={true}
      visible={visible}
      onRequestClose={() => onClose()}
      supportedOrientations={["portrait", "landscape"]}
    >
      <Animated.View style={backDropMaskStyle} />
      <Pressable
        testID={testID ? `${testID}-backdrop` : ""}
        style={styles.backDrop}
        onPress={onBackDropClose}
      >
        <SafeAreaView style={styles.safeArea}>
          <KeyboardAvoider behavior="padding" style={styles.keyboardAvoider}>
            <AnimatedPressable style={bottomSheetStyle} testID={testID}>
              <Pressable
                testID="modal-close"
                onPress={() => onClose()}
                style={styles.hiddenCloseButton}
              />
              <View
                {...(!disableGesture ? panResponder.panHandlers : {})}
                style={[caculatedHeight ? styles.fluid : undefined]}
              >
                {shouldRenderDefaultHeader ? (
                  <View style={headerStyle}>
                    <View style={titleContainerStyles} onLayout={handleBoxLayout}>
                      {!!title && (
                        typeof title === "string" ? (
                          <RText
                            testID={`${testID}-title`}
                            ellipsizeMode="tail"
                            type={configs.titleType}
                            fontWeight="medium"
                            numberOfLines={1}
                          >
                            {title}
                          </RText>
                        ) : (
                          <View testID={`${testID}-title`}>{title}</View>
                        )
                      )}
                    </View>
                    <View style={headerRightStyles}>
                      {!!headerAction && !hideCloseButton && <Space size="3x" horizontal />}
                      {!!headerAction && <>{headerAction}</>}
                      {(!!headerAction && !hideCloseButton) && <Space size="3x" horizontal />}
                      {!hideCloseButton && (
                        <Pressable style={{ height: 24 }} onPress={() => onClose()}>
                          {/* <Icon name="close" size={20} color={configs.btnCloseColor} /> */}
                        </Pressable>
                      )}
                    </View>
                  </View>
                ) : header}
                {!!Children.count(children) && (
                  <Body
                    style={bodyStyle}
                    scroll={scroll}
                    fixedHeight={caculatedHeight}
                    testID={`${testID}-body`}
                  >
                    {children}
                  </Body>
                )}
                {footer}
              </View>
              <View style={[styles.extraBottom, { backgroundColor: colors.backgroundLight }]} />
            </AnimatedPressable>
          </KeyboardAvoider>
        </SafeAreaView>
      </Pressable>
      <PortalHost name="ToastPortalHost" />
    </Modal>
  );
});

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const KeyboardAvoider = isIos && !isWeb ? KeyboardAvoidingView : View;

const Body = ({ children, style, scroll, fixedHeight, testID }: {
  children?: ReactElement | ReactElement[];
  style: StyleProp<ViewStyle>;
  scroll?: boolean;
  testID: string;
  fixedHeight: number | undefined;
}) => {
  return scroll ? (
    <ScrollView
      style={fixedHeight ? styles.fluid : undefined}
      contentContainerStyle={style}
      testID={testID}
      keyboardShouldPersistTaps="handled"
    >
      <Pressable>
        {children}
      </Pressable>
    </ScrollView>
  ) : (
    <View
      style={[fixedHeight ? styles.fluid : undefined, style]}
      testID={testID}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  backDropMask: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  backDrop: {
    flex: 1,
    cursor: "default",
    position: "relative"
  },
  safeArea: {
    flex: 1
  },
  bottomSheet: {
    position: "relative",
    width: "100%",
    maxHeight: "90%",
    cursor: "default",
  },
  fluid: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: HEADER_PADDING_VERTICAL,
    paddingHorizontal: 12,
  },
  headerTitleCenter: {
    flexDirection: "row-reverse",
    paddingHorizontal: 0,
  },
  scroll: {
    maxHeight: "100%"
  },
  keyboardAvoider: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end"
  },
  extraBottom: {
    position: "absolute",
    height: EXTRA_BOTTOM_HEIGHT,
    bottom: -EXTRA_BOTTOM_HEIGHT,
    left: 0,
    right: 0
  },
  titleContainer: {
    flexDirection: "row",
    flex: 1,
    alignItems: "center",
    minHeight: HEADER_DEFAULT_MIN_HEIGHT,
  },
  titleContainerCenter: {
    position: "absolute",
    width: "100%",
    justifyContent: "center",
  },
  // for e2e testing
  hiddenCloseButton: {
    position: "absolute",
    top: -20,
    right: 0,
    width: 20,
    height: 20
  },
  headerRight: {
    flexDirection: "row",
  },
  headerRightCenter: {
    paddingRight: 12,
  }
});

export default BottomSheetContent;
