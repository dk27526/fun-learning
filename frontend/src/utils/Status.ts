import { StatusBar, Platform } from "react-native";

export const configStatusBar = () => {
  StatusBar.setBarStyle('light-content', true);
  if (Platform.OS === "android") {
    StatusBar.setBackgroundColor("black"); 
    StatusBar.setTranslucent(false);      
  }
};
