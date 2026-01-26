import React, {
  useState,
  useMemo,
  useCallback,
  useRef,
  forwardRef,
  useImperativeHandle,
  ReactElement,
  ReactNode,
} from "react";
import {
  Modal,
  StyleSheet,
  Pressable,
  View,
} from "react-native";
import lodash from "lodash";
import { Space, RText, Confetti, Icon } from "../../atoms";
import { animated, useSpring } from "../../../libs/react-spring";
import { useConfigModal, useModalContext } from "../../provider";
import { isNativeApp } from "../../../utils/platform";
import { PortalHost } from "@gorhom/portal";

export interface ModalProps {
  type?: "image" | "dialog" | "empty" | "fullscreen";
  image?: ReactElement;
  title?: string;
  description?: string | ReactElement;
  actionButtons?: Array<ReactElement>;
  suppress?: ReactElement;
  testID?: string;
  width?: number;
  backDropClosable?: boolean;
  backdropBackgroundColor?: string;
  bodyBackgroundColor?: string;
  animation?: boolean;
  shouldPreventMultiModal?: boolean;
  showConfetti?: boolean;
  showCloseButton?: boolean;
  children?: ReactNode;
  onClose?: () => void;
  onShow?: () => void;
}

interface ModalContentProps extends ModalProps {
  onCloseModal: () => void;
}

const AnimatedView = animated(View);
const CONFETTI_WIDTH_EXTRA = 30;

const ModalComponent = forwardRef((props: ModalProps, ref) => {
  const {
    type = "image",
    testID,
    width = 343,
    backDropClosable = true,
    backdropBackgroundColor,
    bodyBackgroundColor,
    animation = true,
    shouldPreventMultiModal = true,
    showCloseButton = true,
    showConfetti,
    onClose,
    onShow: onShowProp,
    children,
  } = props;
  const [visible, setVisible] = useState(false);
  const [{ backDropOpacity, modalScale }, springHelpers] = useSpring(() => ({
    backDropOpacity: 0,
    modalScale: 0.9,
  }));
  const configs = useConfigModal();
  const { preventMultiModal, setModalShowing, setIsClosingModal } = useModalContext();
  const confettiRef = useRef<any>();

  const onCloseModal = useCallback((onFinish?: () => void) => {
    if (!visible) return;
    setIsClosingModal?.(true);
    springHelpers.start({
      backDropOpacity: 0,
      modalScale: 0.9,
      config: { duration: animation ? 100 : 0 },
      onRest: () => {
        setVisible(false);
        onFinish && onFinish();
        onClose && onClose();
        setModalShowing?.(false);
        setIsClosingModal?.(false);
      }
    });
  }, [onClose, animation, setModalShowing, springHelpers, visible, setIsClosingModal]);

  const onPressBackdrop = useCallback(() => {
    if (backDropClosable) onCloseModal();
  }, [backDropClosable, onCloseModal]);

  const openModal = useCallback(() => {
    setVisible(true);
    setModalShowing?.(true);
    springHelpers.start({
      backDropOpacity: 1,
      modalScale: 1,
      config: { duration: animation ? 100 : 0 }
    });
  }, [animation, springHelpers, setModalShowing]);

  useImperativeHandle(ref, () => ({
    open: () => shouldPreventMultiModal && isNativeApp && !!preventMultiModal
      ? preventMultiModal(openModal, undefined)
      : openModal(),
    close: onCloseModal,
  }));

  const onShow = useCallback(() => {
    if (showConfetti && confettiRef?.current) confettiRef?.current.play();

    if (onShowProp) onShowProp();
  }, [onShowProp, showConfetti]);

  const backDropStyle = useMemo(() => ([
    styles.backDrop,
    {
      opacity: backDropOpacity,
      backgroundColor: backdropBackgroundColor || configs?.backdropBackgroundColor,
    }
  ]), [backDropOpacity, backdropBackgroundColor, configs]);

  const modalStyle = useMemo(() => ([
    styles.modalView,
    {
      maxWidth: width,
      backgroundColor: bodyBackgroundColor || configs?.bodyBackgroundColor,
      transform: [{ scale: modalScale }],
      borderRadius: configs.borderRadius,
      padding: type === "empty" ? 0 : 24,
      paddingTop: type === "empty" ? 0 : type === "dialog" ? 16 : 44,
    },
  ]), [modalScale, width, configs, type, bodyBackgroundColor]);

  const modalFullscreenStyle = useMemo(() => ([
    {
      flex: 1,
      transform: [{ scale: modalScale }],
    },
  ]), [modalScale]);

  const confettiStyle = useMemo(() => ({
    width: width + CONFETTI_WIDTH_EXTRA,
    height: width + CONFETTI_WIDTH_EXTRA,
    left: -CONFETTI_WIDTH_EXTRA / 2,
  }), [width]);

  return (
    <Modal
      transparent
      visible={visible}
      onRequestClose={() => onCloseModal()}
      onShow={onShow}
    >
      {type === "fullscreen" ? (
        <AnimatedView style={modalFullscreenStyle} testID={testID}>
          {children}
        </AnimatedView>
      ) : (
        <AnimatedPressable
          testID={testID ? `${testID}-backdrop` : ""}
          style={backDropStyle}
          onPress={onPressBackdrop}
        >
          <AnimatedPressable style={modalStyle} testID={testID}>
            {type !== "empty" && showCloseButton && <Pressable style={styles.closeBtn} onPress={() => onCloseModal()} testID="modal-close">
              <Icon name="close" color="gray400" />
            </Pressable>}
            {type !== "empty" ? (
              <ModalBody {...props} onCloseModal={onCloseModal} />
            ) : <>{children}</>}

            {showConfetti && <View style={[styles.confetti, confettiStyle]} pointerEvents="none">
              <Confetti ref={confettiRef} />
            </View>}
          </AnimatedPressable>
        </AnimatedPressable>
      )}
      <PortalHost name="ToastPortalHost" />
    </Modal>
  );
});

const ModalBody = (props: ModalContentProps) => {
  const {
    type,
    suppress,
  } = props;

  return (
    <>
      {type === "image" && <ImageContent {...props} />}
      {type === "dialog" && <DialogContent {...props} />}
      {!!suppress && (
        <View style={styles.center}>
          <Space size="4x" />
          {suppress}
        </View>
      )}
    </>
  );
};

const ImageContent = (props: ModalProps) => {
  const {
    image,
    title,
    description,
    actionButtons,
  } = props;

  return (
    <>
      <View style={[styles.imageContainer, styles.curvedCorner]}>
        {image}
      </View>
      <Space size="6x" />
      <RText type="l1" fontWeight="semibold" align="center">{title}</RText>
      <Space size="2x" />
      {lodash.isString(description) ? (
        <RText type="l2" align="center" color="contentSecondary">{description}</RText>
      ) : description}
      {!!actionButtons && (
        <>
          <Space size="8x" />
          {actionButtons[0]}
          {!!actionButtons[1] && (
            <>
              <Space size="3x" />
              {actionButtons[1]}
            </>
          )}
        </>
      )}
    </>
  );
};

const DialogContent = (props: ModalProps) => {
  const {
    title,
    description,
    actionButtons,
  } = props;

  return (
    <>
      <RText type="h6" fontWeight="semibold">{title}</RText>
      <Space size="8x" />
      {lodash.isString(description) ? (
        <RText type="l2" color="contentSecondary">{description}</RText>
      ) : description}
      {!!actionButtons && (
        <>
          <Space size="6x" />
          <View style={styles.rowReverse}>
            {actionButtons[0]}
            {!!actionButtons[1] && (
              <>
                <Space size="3x" horizontal />
                {actionButtons[1]}
              </>
            )}
          </View>
        </>
      )}
    </>
  );
};

const AnimatedPressable = animated(Pressable);

const styles = StyleSheet.create({
  backDrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    cursor: "default",
    flexDirection: "row",
  },
  keyboardAvoider: {
    flex: 1,
  },
  modalView: {
    flex: 1,
    margin: 15,
    cursor: "default",
  },
  imageContainer: {
    alignSelf: "center",
  },
  curvedCorner: {
    borderRadius: 8,
    overflow: "hidden",
  },
  imageContainerFull: {
    width: "100%",
    paddingTop: "75%",
  },
  imageWrapper: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  center: {
    alignItems: "center",
  },
  sidePadding: {
    paddingHorizontal: 24,
  },
  closeBtn: {
    position: "absolute",
    top: 16,
    right: 16,
    cursor: "pointer",
    zIndex: 1,
  },
  rowReverse: {
    flexDirection: "row-reverse",
  },
  confetti: {
    position: "absolute",
    top: -60,
  },
});

export default ModalComponent;
