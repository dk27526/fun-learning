import React, { useRef, forwardRef, useImperativeHandle, useCallback } from "react";
import { StyleSheet, View } from "react-native";
import LottieComponent from "./Lottie";

export interface ConfettiProps {
  loop?: boolean;
  autoplay?: boolean;
  onComplete?: () => void;
  testID?: string;
}

const Confetti = forwardRef((props: ConfettiProps, ref) => {
  const { loop = false, autoplay = false, onComplete, testID } = props;
  const lottieRef = useRef<any>();

  const play = useCallback(() => {
    if (!lottieRef?.current) return;

    lottieRef.current.play();
  }, []);

  const pause = useCallback(() => {
    if (!lottieRef?.current) return;

    lottieRef.current.pause();
  }, []);

  useImperativeHandle(ref, () => ({
    play,
    pause,
  }));

  return (
    <View style={styles.container} pointerEvents="none" testID={testID}>
      <LottieComponent
        lottieRef={lottieRef}
        {...{
          loop,
          autoplay,
          onComplete,
        }}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
  },
});

export default Confetti;
