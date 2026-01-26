import * as MediaLibrary from 'expo-media-library';

const downloadImage = async (url: string, onComplete?: Function) => {
  try {
    // Request media library permissions
    const { status } = await MediaLibrary.requestPermissionsAsync();
    
    if (status !== 'granted') {
      onComplete?.("error", "Permission not granted");
      return;
    }

    // Save the image to the media library
    const asset = await MediaLibrary.createAssetAsync(url);
    onComplete?.("success", asset);
  } catch (e) {
    onComplete?.("error", e);
  }
};

export default downloadImage;
