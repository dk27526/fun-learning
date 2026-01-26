import React, { useCallback } from "react";
// import Lottie from "lottie-react";
import { ConfettiProps } from "./Confetti";
import confettiData from "./confetti.json";

interface Props extends ConfettiProps {
  lottieRef: any;
}

const LottieComponent = (props: Props) => {
  const { lottieRef, autoplay, loop, onComplete: onCompleteProp } = props;

  const onComplete = useCallback(() => {
    lottieRef.current.destroy();

    if (onCompleteProp) onCompleteProp();
  }, [lottieRef, onCompleteProp]);

  return null;

  // return (
  //   <Lottie
  //     animationData={confettiData}
  //     {...{
  //       lottieRef,
  //       autoplay,
  //       loop,
  //       onComplete,
  //     }}
  //   />
  // );
};

export default LottieComponent;
