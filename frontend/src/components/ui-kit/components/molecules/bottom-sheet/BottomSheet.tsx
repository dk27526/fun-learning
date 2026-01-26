import React, { ReactElement, forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { isWeb } from "ui-kit/utils/platform";
import ContentModal from "./ContentModal";
import ContentBottomSheet from "./ContentBottomSheet";
import { ColorNameType } from "ui-kit/configs";

export interface BottomSheetProps {
  testID?: string;
  title?: string | ReactElement;
  onClose?: () => void;
  onOpen?: () => void;
  backDropClosable?: boolean;
  width?: number;
  animation?: boolean;
  shouldPreventMultiModal?: boolean;
  scroll?: boolean;
  height?: number | "100%";
  bodyBackgroundColor?: ColorNameType;
  hideCloseButton?: boolean;
  headerAction?: ReactElement;
  children?: ReactElement | ReactElement[];
  backdropColor?: string;
  squareCorner?: boolean;
  hideHeader?: boolean;
  titleAlign?: "left" | "center";
  isModalOnWeb?: boolean;
  footer?: ReactElement;
  overflowBody?: "visible" | "hidden";
  disableGesture?: boolean;
  header?: ReactElement;
}

const BottomSheet = forwardRef((props: BottomSheetProps, ref) => {
  const { isModalOnWeb = true } = props;
  const bottomSheetRef = useRef<any>();

  const openBottomSheet = useCallback(() => {
    bottomSheetRef.current?.open();
  }, []);

  const closeBottomSheet = useCallback((ignoreOnCloseProp?: boolean) => {
    bottomSheetRef.current?.close(ignoreOnCloseProp);
  }, []);

  useImperativeHandle(ref, () => ({
    open: openBottomSheet,
    close: (ignoreOnCloseProp?: boolean) => closeBottomSheet(ignoreOnCloseProp),
  }));

  return (
    <>
      {isWeb && isModalOnWeb ? (
        <ContentModal ref={bottomSheetRef} {...props} />
      ) : (
        <ContentBottomSheet ref={bottomSheetRef} {...props} />
      )}
    </>
  );
});

export default BottomSheet;
