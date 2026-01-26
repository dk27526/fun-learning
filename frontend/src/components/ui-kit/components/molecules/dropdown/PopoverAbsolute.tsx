import React, {
  useImperativeHandle,
  useState,
  useRef,
  useCallback,
  useEffect,
  forwardRef,
} from "react";
import { useClickAway } from "ui-kit/hooks";
import { Portal } from "@gorhom/portal";
import { View } from "react-native";

interface PopoverWebProps {
  rootScrollElement?: HTMLElement;
  children: React.ReactNode;
}

const PopoverWeb = forwardRef(
  ({ rootScrollElement, children }: PopoverWebProps, ref) => {
    const viewRef = useRef<any>(null);
    const [visible, setVisible] = useState(false);
    const [compLayout, setCompLayout] = useState({ top: 0, left: 0, width: 0 });

    const onOpen = useCallback(() => {
      setVisible(true);
    }, []);

    const onClose = useCallback(() => {
      if (!visible) return;
      setVisible(false);
    }, [visible]);

    const onToggle = useCallback(() => {
      if (visible) onClose();
      else onOpen();
    }, [onClose, onOpen, visible]);

    const calculatePosition = useCallback(() => {
      const element = viewRef?.current?.getBoundingClientRect();
      const top = element.top + window.scrollY; // Account for scrolling
      const left = element.left + window.scrollX; // Account for scrolling
      const width = element.width;
      setCompLayout({ top, left, width });
    }, []);

    const handleScroll = useCallback(() => {
      calculatePosition();
    }, [calculatePosition]);

    useEffect(() => {
      if (!visible) return;
      calculatePosition();

      const scrollableBody =
        rootScrollElement || document.getElementById("scrollable-body");
      scrollableBody?.addEventListener("scroll", handleScroll);
      return () => {
        scrollableBody?.removeEventListener("scroll", handleScroll);
      };
    }, [calculatePosition, handleScroll, visible]);

    useClickAway(viewRef, onClose, visible);

    useImperativeHandle(ref, () => ({
      open: onOpen,
      close: onClose,
      toggle: onToggle,
    }));

    return (
      <>
        <Portal>
          {visible && (
            <View style={{ ...compLayout, position: "absolute" }}>
              {children}
            </View>
          )}
        </Portal>
        {visible && (
          <View
            ref={viewRef}
            pointerEvents="none"
            style={{
              opacity: 0,
              overflow: "hidden",
            }}
          >
            {children}
          </View>
        )}
      </>
    );
  }
);

export default PopoverWeb;
