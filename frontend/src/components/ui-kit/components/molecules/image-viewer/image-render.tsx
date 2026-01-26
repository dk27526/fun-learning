
import React from "react";
import { Image } from "react-native";

const ImageRender = ({ url, style }: any) => {
  return <Image source={{ uri: url }} style={style} />;
};

export default ImageRender;
