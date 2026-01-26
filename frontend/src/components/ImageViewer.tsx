import React, { useEffect, useRef, useState } from 'react';
import { Animated, Modal, StyleSheet, useWindowDimensions, PanResponder, Pressable, View } from 'react-native';
import { Image } from 'expo-image';
import { Icon, Spin } from './ui-kit';
import { useCommonStore } from '@/stores/Common';

interface Props {
  visible: boolean;
  url: string;
  onClose: () => void;
}

const MAX_SCALE = 4;
const MIN_SCALE = 1;
const DOUBLE_TAP_INTERVAL = 300;
const SWIPE_THRESHOLD = 100;
const SWIPE_SCALE_MIN = 0.7;

const ImageViewer = (props: Props) => {
  const { visible, url, onClose } = props
  const { width, height } = useWindowDimensions();
  const { darkMode } = useCommonStore();
  const [loading, setLoading] = useState(true);

  const scale = useRef(new Animated.Value(1)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  const scaleValue = useRef(1);
  const lastDistance = useRef(0);
  const lastTap = useRef(0);
  const lastPan = useRef({ x: 0, y: 0 });

  const getBoundedValue = (value: number, maxOffset: number) => {
    return Math.max(-maxOffset, Math.min(value, maxOffset));
  };
  const handleClose = () => {
    scale.setValue(1);
    translateX.setValue(0);
    translateY.setValue(0);
    scaleValue.current = 1;
    lastPan.current = { x: 0, y: 0 };
    lastDistance.current = 0;
    onClose();
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      onPanResponderGrant: (evt) => {
        const now = Date.now();
        const timeSinceLast = now - lastTap.current;
        lastTap.current = now;

        if (timeSinceLast < DOUBLE_TAP_INTERVAL) {
          const isZoomedIn = scaleValue.current > 1;
          const newScale = isZoomedIn ? 1 : 2;

          const touch = evt.nativeEvent.touches[0];
          const tapX = touch.pageX;
          const tapY = touch.pageY;

          const currentScale = scaleValue.current;
          const offsetX = tapX - width / 2;
          const offsetY = tapY - height / 2;

          const newTranslateX = isZoomedIn
            ? 0
            : -offsetX * (newScale / currentScale - 1);
          const newTranslateY = isZoomedIn
            ? 0
            : -offsetY * (newScale / currentScale - 1);

          Animated.parallel([
            Animated.spring(scale, { toValue: newScale, useNativeDriver: true }),
            Animated.spring(translateX, {
              toValue: newTranslateX,
              useNativeDriver: true,
            }),
            Animated.spring(translateY, {
              toValue: newTranslateY,
              useNativeDriver: true,
            }),
          ]).start();
          scaleValue.current = newScale;
        } else {
          lastPan.current = {
            x: (translateX as any)._value || 0,
            y: (translateY as any)._value || 0,
          };
        }
      },

      onPanResponderMove: (evt, gesture) => {
        const touches = evt.nativeEvent.touches;

        if (touches.length === 2) {
          const [t1, t2] = touches;
          const dx = t1.pageX - t2.pageX;
          const dy = t1.pageY - t2.pageY;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (lastDistance.current) {
            const diff = (distance - lastDistance.current) / 200;
            let newScale = scaleValue.current + diff;
            newScale = Math.max(MIN_SCALE, Math.min(newScale, MAX_SCALE));
            scale.setValue(newScale);
            scaleValue.current = newScale;
          }
          lastDistance.current = distance;
        }

        else if (touches.length === 1 && scaleValue.current > 1) {
          const maxOffsetX = ((width * scaleValue.current) - width) / 2;
          const maxOffsetY = ((height * scaleValue.current) - height) / 2;

          const newX = getBoundedValue(lastPan.current.x + gesture.dx, maxOffsetX);
          const newY = getBoundedValue(lastPan.current.y + gesture.dy, maxOffsetY);

          translateX.setValue(newX);
          translateY.setValue(newY);
        }

        else if (touches.length === 1 && scaleValue.current <= 1) {
          const absDy = Math.abs(gesture.dy);
          const progress = Math.min(absDy / SWIPE_THRESHOLD, 1);
          const newScale = 1 - progress * (1 - SWIPE_SCALE_MIN);
          scale.setValue(newScale);
          translateY.setValue(gesture.dy);
        }
      },

      onPanResponderRelease: (_, gesture) => {
        lastDistance.current = 0;

        if (scaleValue.current > 1) return;

        if (gesture.dy > SWIPE_THRESHOLD || gesture.dy < -SWIPE_THRESHOLD) {
          Animated.parallel([
            Animated.timing(scale, { toValue: 0.8, duration: 150, useNativeDriver: true }),
            Animated.timing(translateY, { toValue: gesture.dy > 0 ? 200 : -200, duration: 150, useNativeDriver: true }),
          ]).start(() => {
            scale.setValue(1);
            translateX.setValue(0);
            translateY.setValue(0);
            scaleValue.current = 1;
            onClose();
          });
        } else {
          Animated.parallel([
            Animated.spring(translateX, { toValue: 0, useNativeDriver: true }),
            Animated.spring(translateY, { toValue: 0, useNativeDriver: true }),
            Animated.spring(scale, { toValue: 1, useNativeDriver: true }),
          ]).start(() => {
            scaleValue.current = 1;
          });
        }
      },
    })
  ).current;

  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleClose}>
      <View
        style={[
          styles.overlay,
          { backgroundColor: darkMode ? 'black' : 'white' },
        ]}
      >
        <Pressable style={styles.closeButton} onPress={onClose}>
          <Icon name="close" size={24} color={darkMode ? 'white' : 'black'} />
        </Pressable>

        {loading && (
          <View style={styles.loadingContainer}>
            <Spin size="large" />
          </View>
        )}

        <Animated.View
          style={{
            transform: [
              { translateX },
              { translateY },
              { scale },
            ],
          }}
          {...panResponder.panHandlers}
        >
          <Image
            source={{ uri: url }}
            style={{
              width,
              height,
              resizeMode: 'contain',
            }}
            onLoadStart={() => setLoading(true)}
            onLoadEnd={() => setLoading(false)}
          />
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 80,
    right: 20,
    zIndex: 10,
  },
  loadingContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    zIndex: 5,
  },
});

export default ImageViewer;