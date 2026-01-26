import React from 'react';
import { Pressable, StyleSheet, View, TouchableOpacity } from 'react-native';
import { useImage, Image } from 'expo-image';
import { Box, RText, Icon } from './ui-kit';
import { useCommonStore } from '@/stores/Common';
import { useTranslation } from '@/i18n/context';

interface CachedImageProps {
  url: any;
  width?: number;
  height?: number;
  style?: any;
  status?: string;
  onPress?: () => void;
  onDelete?: () => void;
  testID?: string;
}

const CachedImage: React.FC<CachedImageProps> = ({ url, width, height, style, onPress, onDelete, testID }) => {
  const image = useImage(url, {
    onError(error) {
      console.error('Error loading image:', error.message);
    }
  });

  if (!image) {
    return (
      <Box backgroundColor='backgroundLight2' borderRadius='2x' marginBottom={8}>
        <View style={{ width, height: height || width, alignItems: 'center', justifyContent: 'center' }}>
          <RText>Loading...</RText>
        </View>
      </Box>
    );
  }

  const imageStyle = width && height
    ? { width, height }
    : {
      width: width || image.width,
      height: height || (width ? (width * image.height) / image.width : image.height)
    };

  const Wrapper = onPress ? Pressable : View;

  return (
    <Wrapper onPress={onPress} style={styles.container}>
      <Image
        style={[imageStyle, style]}
        source={image}
        cachePolicy="memory-disk"
        testID={testID}
      />
      {!!onDelete && (
        <Pressable
          style={styles.deleteButton}
          onPress={onDelete}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Icon
            name="trash"
            size={16}
            color="white"
          />
        </Pressable>
      )}
    </Wrapper>
  );
};

export const ImageWithPlaceholder = (props: CachedImageProps) => {
  const { url, width, height, onPress, status, onDelete } = props;
  const { darkMode } = useCommonStore()
  const { t } = useTranslation();


  if (!url) {
    return (
      <Box
        backgroundColor='backgroundLight2'
        borderRadius='2x'
        onPress={onPress}
        marginBottom={8}
        borderWidth={darkMode ? 0 : 1}
      >
        <View style={{ width, height: height || width, alignItems: 'center', justifyContent: 'center' }}>
          <RText>{status === 'processing' || status === 'queued' ? t('crafting') : t('error')}</RText>
        </View>
        {!!onDelete && (
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={onDelete}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Icon
              name="trash"
              size={16}
              color="white"
            />
          </TouchableOpacity>
        )}
      </Box>
    );
  }
  return (
    <CachedImage {...props} />
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 8,
    alignItems: 'center',
    position: 'relative'
  },
  deleteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
});

export default ImageWithPlaceholder;
