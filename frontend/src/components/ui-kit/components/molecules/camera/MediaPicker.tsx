import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Icon } from 'ui-kit/components/atoms';

interface MediaPickerProps {
  onMediaSelected?: (mediaUri: string) => void;
  onError?: (error: string) => void;
  mediaTypes?: ImagePicker.MediaTypeOptions;
  allowsMultipleSelection?: boolean;
  children?: React.ReactNode;
}

const MediaPicker: React.FC<MediaPickerProps> = ({ 
  onMediaSelected, 
  onError,
  mediaTypes = ImagePicker.MediaTypeOptions.All,
  allowsMultipleSelection = false,
  children 
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const requestPermissions = async (type: 'camera' | 'library') => {
    if (type === 'camera') {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      return status === 'granted';
    } else {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      return status === 'granted';
    }
  };

  const takePhotoFromCamera = async () => {
    try {
      setIsLoading(true);
      
      const hasPermission = await requestPermissions('camera');
      if (!hasPermission) {
        onError?.('Permission to access camera was denied');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes,
        allowsEditing: false,
        quality: 0.8,
        base64: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const media = result.assets[0];
        onMediaSelected?.(media.uri);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      onError?.('Failed to take photo');
    } finally {
      setIsLoading(false);
    }
  };

  const selectFromGallery = async () => {
    try {
      setIsLoading(true);
      
      const hasPermission = await requestPermissions('library');
      if (!hasPermission) {
        onError?.('Permission to access media library was denied');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes,
        allowsMultipleSelection,
        allowsEditing: false,
        quality: 0.8,
        base64: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const media = result.assets[0];
        onMediaSelected?.(media.uri);
      }
    } catch (error) {
      console.error('Error selecting media:', error);
      onError?.('Failed to select media');
    } finally {
      setIsLoading(false);
    }
  };

  const showOptions = () => {
    Alert.alert(
      'Select Media',
      'Choose how you want to add media',
      [
        {
          text: 'Camera',
          onPress: takePhotoFromCamera,
        },
        {
          text: 'Gallery',
          onPress: selectFromGallery,
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  if (children) {
    return (
      <TouchableOpacity 
        style={[styles.button, isLoading && styles.buttonDisabled]} 
        onPress={showOptions}
        disabled={isLoading}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[styles.button, isLoading && styles.buttonDisabled]} 
        onPress={takePhotoFromCamera}
        disabled={isLoading}
      >
        <Icon name="camera-outline" size={24} color="blue" />
        <Text style={styles.buttonText}>Camera</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.button, isLoading && styles.buttonDisabled]} 
        onPress={selectFromGallery}
        disabled={isLoading}
      >
        <Icon name="images-outline" size={24} color="blue" />
        <Text style={styles.buttonText}>Gallery</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    gap: 8,
    flex: 1,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
});

export default MediaPicker; 