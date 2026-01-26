import React from "react";
import { Image } from "react-native";
import ViewShot from "react-native-view-shot";
import { isAndroid } from "ui-kit/utils";

const ImageRender = ({ url, style, viewShotRef }: any) => {
  if (isAndroid) {
    return (
      <ViewShot ref={viewShotRef}>
        <Image source={{ uri: url }} style={style} />
      </ViewShot>
    );
  }

  return <Image source={{ uri: url }} style={style} />;
};

export default ImageRender;
