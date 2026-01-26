import { useWindowDimensions, Platform } from 'react-native';

const useAppDimensions = () => {
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  
  if (Platform.OS === 'web') {
    // On web, constrain the width to max 600px (mobile-like width)
    const constrainedWidth = Math.min(windowWidth, 600);
    return {
      width: constrainedWidth,
      height: windowHeight,
      windowWidth, // Keep original window width available if needed
      windowHeight,
    };
  }
  
  // On mobile, return original dimensions
  return {
    width: windowWidth,
    height: windowHeight,
    windowWidth,
    windowHeight,
  };
};

export default useAppDimensions;
