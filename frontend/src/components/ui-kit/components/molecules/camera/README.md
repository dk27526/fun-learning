# Camera and Image Picker Migration

This directory contains components for camera functionality and image/media selection using Expo's official APIs.

## Migration Summary

We've successfully migrated from:
- `@react-native-camera-roll/camera-roll` → `expo-media-library` (for saving images)
- `react-native-image-crop-picker` → `expo-image-picker` (for selecting images/videos)

## Components

### 1. CameraComponent
A full-screen camera component for taking photos using `expo-camera`.

```typescript
import { CameraComponent } from './camera';

<CameraComponent 
  onPhotoTaken={(photoUri) => {
    console.log('Photo taken:', photoUri);
  }}
  onClose={() => setShowCamera(false)}
/>
```

### 2. CameraPicker
A simple button component that launches the camera using `expo-image-picker`.

```typescript
import { CameraPicker } from './camera';

<CameraPicker 
  onPhotoTaken={(photoUri) => {
    console.log('Photo taken:', photoUri);
  }}
  onError={(error) => {
    console.error('Camera error:', error);
  }}
/>
```

### 3. MediaPicker
A comprehensive component that provides both camera and gallery selection options.

```typescript
import { MediaPicker } from './camera';

// With custom children
<MediaPicker onMediaSelected={(uri) => console.log('Media selected:', uri)}>
  <Text>Add Media</Text>
</MediaPicker>

// With default buttons
<MediaPicker 
  onMediaSelected={(uri) => console.log('Media selected:', uri)}
  mediaTypes={ImagePicker.MediaTypeOptions.Images}
  allowsMultipleSelection={false}
/>
```

## Updated Upload Components

### UploadBox.native.tsx
The main upload component now uses `expo-image-picker` for image/video selection.

### MultiUploadBox.native.tsx
The multi-upload component also uses `expo-image-picker` with support for multiple file selection.

## Configuration

The following plugins have been added to `app.json`:

```json
{
  "plugins": [
    [
      "expo-media-library",
      {
        "photosPermission": "Allow $(PRODUCT_NAME) to access your photos to save images.",
        "savePhotosPermission": "Allow $(PRODUCT_NAME) to save photos to your photo library.",
        "isAccessMediaLocationEnabled": true
      }
    ],
    [
      "expo-camera",
      {
        "cameraPermission": "Allow $(PRODUCT_NAME) to access your camera to take photos.",
        "microphonePermission": "Allow $(PRODUCT_NAME) to access your microphone for video recording."
      }
    ],
    [
      "expo-image-picker",
      {
        "photosPermission": "Allow $(PRODUCT_NAME) to access your photos to select images and videos.",
        "cameraPermission": "Allow $(PRODUCT_NAME) to access your camera to take photos."
      }
    ]
  ]
}
```

## Key Benefits

1. **Official Expo APIs**: Uses Expo's maintained and supported libraries
2. **Better TypeScript Support**: Full type safety with Expo's TypeScript definitions
3. **Automatic Permissions**: Expo handles permission requests automatically
4. **Consistent API**: All components follow Expo patterns
5. **Better Error Handling**: More robust error management
6. **Future-Proof**: Easier to maintain and update

## Usage Examples

### Basic Image Selection
```typescript
import * as ImagePicker from 'expo-image-picker';

const selectImage = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    quality: 0.8,
  });

  if (!result.canceled && result.assets) {
    console.log('Selected image:', result.assets[0].uri);
  }
};
```

### Taking a Photo
```typescript
import * as ImagePicker from 'expo-image-picker';

const takePhoto = async () => {
  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: false,
    quality: 0.8,
  });

  if (!result.canceled && result.assets) {
    console.log('Photo taken:', result.assets[0].uri);
  }
};
```

### Saving to Gallery
```typescript
import * as MediaLibrary from 'expo-media-library';

const saveToGallery = async (imageUri: string) => {
  const { status } = await MediaLibrary.requestPermissionsAsync();
  
  if (status === 'granted') {
    const asset = await MediaLibrary.createAssetAsync(imageUri);
    console.log('Saved to gallery:', asset);
  }
};
``` 