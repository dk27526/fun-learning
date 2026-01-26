import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Icon } from 'ui-kit/components/atoms';

interface CameraPickerProps {
  onPhotoTaken?: (photoUri: string) => void;
  onError?: (error: string) => void;
  children?: React.ReactNode;
}

const CameraPicker: React.FC<CameraPickerProps> = ({ 
  onPhotoTaken, 
  onError,
  children 
}) => {
  const takePhotoFromCamera = async () => {
    try {
      // Request camera permissions
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        onError?.('Permission to access camera was denied');
        return;
      }

      // Launch camera
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        quality: 0.8,
        base64: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const photo = result.assets[0];
        onPhotoTaken?.(photo.uri);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      onError?.('Failed to take photo');
    }
  };

  return (
    <TouchableOpacity style={styles.button} onPress={takePhotoFromCamera}>
      {children || (
        <>
          <Icon name="camera-outline" size={24} color="blue" />
          <Text style={styles.buttonText}>Take Photo</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    gap: 8,
  },
  buttonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
});

export default CameraPicker; 