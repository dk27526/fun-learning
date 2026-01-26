import React, { useCallback } from "react";
import { StyleSheet } from "react-native";
// import Lottie from "lottie-react-native";
import { ConfettiProps } from "./Confetti";

interface Props extends ConfettiProps {
  lottieRef: any;
}

const LottieComponent = (props: Props) => {
  const { lottieRef, autoplay, loop, onComplete: onCompleteProp } = props;

  const onComplete = useCallback(() => {
    if (onCompleteProp) onCompleteProp();
  }, [onCompleteProp]);

  // return (
  //   <Lottie
  //     style={styles.lottieView}
  //     ref={lottieRef}
  //     source={require("./confetti.json")}
  //     autoPlay={autoplay}
  //     onAnimationFinish={onComplete}
  //     loop={loop}
  //   />
  // );
  return null;
};

const styles = StyleSheet.create({
  lottieView: {
    flex: 1,
  },
});

export default LottieComponent;
