import { GestureResponderEvent } from "react-native";

export const getDistanceBetweenTouches = (evt: GestureResponderEvent) => {
    let minX: number;
    let maxX: number;
    if (evt.nativeEvent.changedTouches[0].locationX > evt.nativeEvent.changedTouches[1].locationX) {
      minX = evt.nativeEvent.changedTouches[1].pageX;
      maxX = evt.nativeEvent.changedTouches[0].pageX;
    } else {
      minX = evt.nativeEvent.changedTouches[0].pageX;
      maxX = evt.nativeEvent.changedTouches[1].pageX;
    }
  
    let minY: number;
    let maxY: number;
    if (evt.nativeEvent.changedTouches[0].locationY > evt.nativeEvent.changedTouches[1].locationY) {
      minY = evt.nativeEvent.changedTouches[1].pageY;
      maxY = evt.nativeEvent.changedTouches[0].pageY;
    } else {
      minY = evt.nativeEvent.changedTouches[0].pageY;
      maxY = evt.nativeEvent.changedTouches[1].pageY;
    }
  
    const widthDistance = maxX - minX;
    const heightDistance = maxY - minY;
    return Math.sqrt(Math.pow(widthDistance, 2) + Math.pow(heightDistance, 2));
  };

export const getDistanceBetweenPoints = (x: number, y: number) => {
    return Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2));
};
