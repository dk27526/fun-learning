import React, { ReactElement, forwardRef, useCallback, useImperativeHandle, useRef, useState } from "react";
import { Modal, ModalProps } from "react-native";
import { PortalHost } from "@gorhom/portal";

import ImageViewer from "./ImageViewerContainer";

export interface ImageViewerProps extends ModalProps {
  onClose?(): void;
  useNativeDriver?: boolean;
  backgroundColor?: string;
  maxWidth?: number;
  maxHeight?: number;
  title?: string;
  testID?: string;
  footer?: ReactElement;
  backdropClosable?: boolean;
  onDownloadComplete?: (status: "error" | "success", data: any) => void;
}

export interface ImageViewerRef {
  open: (imgUrl: string, options?: { title?: string }) => void;
  close: () => void;
}

const ImageViewerContainer = forwardRef<ImageViewerRef, ImageViewerProps>((props, ref) => {
  const {
    onClose,
    useNativeDriver,
    backgroundColor,
    maxHeight,
    maxWidth,
    title,
    testID,
    footer,
    backdropClosable,
    onDownloadComplete,
    ...restNativeProps
  } = props;
  const modalRef = useRef<Modal>(null);
  const [imageName, setImageName] = useState(title);
  const [visible, setVisible] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>("");

  const closeModal = useCallback(() => {
    setVisible(false);
    onClose?.();
  }, []);

  useImperativeHandle(ref, () => ({
    open: (url, opts) => {
      setVisible(true);
      setImageUrl(url);
      if (opts?.title) setImageName(opts?.title);
    },
    close: () => setVisible(false),
  }));

  return (
    <Modal
      animationType="fade"
      transparent
      {...restNativeProps}
      visible={visible}
      ref={modalRef}
    >
      {visible &&
        <ImageViewer
          url={imageUrl}
          onClose={closeModal}
          useNativeDriver={useNativeDriver}
          backgroundColor={backgroundColor}
          maxHeight={maxHeight}
          maxWidth={maxWidth}
          title={imageName}
          testID={testID}
          footer={footer}
          backdropClosable={backdropClosable}
          onDownloadComplete={onDownloadComplete}
        />
      }
      <PortalHost name="ToastPortalHost" />
    </Modal>
  );
});

export default ImageViewerContainer;
