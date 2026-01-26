import React, { forwardRef, useCallback, useImperativeHandle, useRef, useState } from "react";
import { View, StyleSheet } from "react-native";
import { Portal } from "@gorhom/portal";

import { AlertSectionProps } from "ui-kit/components/atoms";
import { useSmScreen } from "ui-kit/hooks/useScreen";
import InformItem from "./InformItem";
import { ANIMATE_DURATION } from "./constant";

type InformRef = {
  show: (params: TInformPushParams) => void;
};

type InformProps = {
  position?: "top-center" | "top-right";
  offset?: number;
  animation?: boolean;
  testID?: string;
};

interface TInformPushParams extends AlertSectionProps {
  duration?: number,
  autoClose?: boolean,
  showPosition?: "top-center" | "top-right",
}

interface TInformItem extends TInformPushParams { identify: number }

export const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 20,
    right: 20,
    width: 300,
  },
  topCenterContainer: {
    left: "50%",
    right: "auto",
    transform: [{ translateX: -372 }],
    width: 744,
  },
  mobileContainer: {
    left: 20,
    right: 20,
    width: "auto",
    transform: []
  }
});

const InformRoot = forwardRef(({ position, offset, animation = true, testID }: InformProps, ref) => {
  const [items, setItems] = useState<TInformItem[]>([]);
  const isSmScreen = useSmScreen();

  const show = useCallback((params: TInformPushParams) => {
    setItems(items.concat({
      identify: (items[items.length - 1]?.identify || 0) + 1,
      ...params
    }));
  }, [items]);

  const onClose = useCallback((identify: number) => {
    setTimeout(() => {
      setItems(items => items.filter(item => item.identify !== identify));
    }, animation ? ANIMATE_DURATION : 0);
  }, [animation]);

  useImperativeHandle(ref, useCallback(() => ({
    show,
  }), [show]));

  return (
    <Portal>
      <View
        testID={testID}
        style={[
          styles.container,
          styles.topCenterContainer,
          !isSmScreen && styles.mobileContainer,
          offset ? { top: offset } : {}
        ]}
      >
        {items.filter(item => item.showPosition === "top-center").map((item) => (
          <InformItem
            key={item.identify}
            onClose={() => onClose(item.identify)}
            {...item}
            animation={animation}
          />
        ))}
      </View>

      <View
        testID={testID}
        style={[
          styles.container,
          !isSmScreen && styles.mobileContainer,
          offset ? { top: offset } : {}
        ]}
      >
        {items.filter(item => item.showPosition !== "top-center").map((item) => (
          <InformItem
            key={item.identify}
            onClose={() => onClose(item.identify)}
            {...item}
            animation={animation}
          />
        ))}
      </View>
    </Portal>
  );
});

const Inform = (props: InformProps) => {
  const toastRef = useRef<InformRef | null>(null);

  const setRef = useCallback((ref: InformRef | null) => {
    if (ref) {
      toastRef.current = ref;
      addNewRef(ref);
    } else {
      removeOldRef(toastRef.current);
    }
  }, []);

  return (
    <InformRoot ref={setRef} {...props} />
  );
};

type InformRefObj = {
  current: InformRef | null;
};

let refs: InformRefObj[] = [];

const addNewRef = (newRef: InformRef) => {
  refs.push({ current: newRef });
};

const removeOldRef = (oldRef: InformRef | null) => {
  refs = refs.filter((r) => r.current !== oldRef);
};

const getRef = () => {
  const reversePriority = [...refs].reverse();
  const activeRef = reversePriority.find((ref) => ref?.current !== null);
  if (!activeRef) {
    return null;
  }
  return activeRef.current;
};

Inform.show = (params: TInformPushParams) => {
  getRef()?.show(params);
};

export default Inform;
