import { Box, Icon, RText, RView, Space, Spin } from "ui-kit/components/atoms";
import { COLOR_NAMES } from "ui-kit/configs";
import { useSmScreen } from "ui-kit/hooks";
import React, { ReactElement, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Image, LayoutChangeEvent, Pressable, SafeAreaView, StyleSheet, TouchableOpacity, TouchableWithoutFeedback, View, Animated, useWindowDimensions, PanResponder } from "react-native";
import { isAndroid, isNativeApp } from "ui-kit/utils";
import ImageRender from "./image-render";
import downloadImage from "./download-image";
import { getDistanceBetweenPoints } from "../image-viewer/utils";


interface Props {
  url: string;
  title?: string;
  onClose?: () => void;
  backgroundColor?: string;
  maxWidth?: number;
  maxHeight?: number;
  testID?: string;
  footer?: ReactElement;
  backdropClosable?: boolean;
  onDownloadComplete?: (status: "error" | "success", data: any) => void;
  [key: string]: any;
}
const MAX_SCALE = 4;
const MIN_SCALE = 1;
const DOUBLE_TAP_INTERVAL = 300;
const SWIPE_THRESHOLD = 150;

const ImageViewer = (props: Props) => {
  const { maxHeight = 720, maxWidth, backdropClosable = true } = props;
  const [imageSize, setImageSize] = useState([50, 50]);
  const [containerSize, setContainerSize] = useState([50, 50]);
  const [isFetching, setIsFetching] = useState(true);
  const isSmScreen = useSmScreen();
  const viewShotRef: any = useRef(null);
  const scale = useRef(new Animated.Value(1)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();


  const scaleValue = useRef(1);
  const lastDistance = useRef(0);
  const lastTap = useRef(0);
  const lastPan = useRef({ x: 0, y: 0 });

  const getBoundedValue = (value: number, maxOffset: number) => {
    return Math.max(-maxOffset, Math.min(value, maxOffset));
  };

  useEffect(() => {
    if (!props.url) return;
    Image.getSize(props.url, (width, height) => {
      setImageSize([width, height]);
      setIsFetching(false);
    });
  }, [props.url]);

  const imgStyle = useMemo(() => {
    const containerAspectRatio = containerSize[0] / containerSize[1];
    const imageAspectRatio = imageSize[0] / imageSize[1];

    let displayWidth, displayHeight;

    if (containerAspectRatio > imageAspectRatio) {
      // Fit image height to container height
      displayHeight = maxHeight ? Math.min(maxHeight, containerSize[1]) : containerSize[1];
      displayWidth = displayHeight * imageAspectRatio;
      if (maxWidth && displayWidth > maxWidth) {
        displayWidth = maxWidth;
        displayHeight = displayWidth / imageAspectRatio;
      }
    } else {
      // Fit image width to container width
      displayWidth = maxWidth ? Math.min(maxWidth, containerSize[0]) : containerSize[0];
      displayHeight = displayWidth / imageAspectRatio;
      if (maxHeight && displayHeight > maxHeight) {
        displayHeight = maxHeight;
        displayWidth = displayHeight * imageAspectRatio;
      }
    }
    return [{
      width: displayWidth,
      height: displayHeight,
    }, styles.image];
  }, [containerSize, imageSize, maxWidth, maxHeight]);

  const onLayoutContainer = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setContainerSize([width, height]);
  }, []);

  const containerStyle = useMemo(() => [
    styles.container,
    {
      backgroundColor: props.backgroundColor || "rgba(0, 0, 0, 0.4)",
    },
    !isNativeApp && { "backdrop-filter": "blur(4px)" }
  ], [props.backgroundColor]);

  const handleDownload = useCallback(async () => {
    let _url = props.url;
    if (isAndroid) {
      if (!viewShotRef?.current) {
        return;
      }

      _url = await viewShotRef.current.capture();
    }

    downloadImage(_url, props.onDownloadComplete);

  }, [props.url, props.onDownloadComplete]);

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
          const offsetX = tapX - screenWidth / 2;
          const offsetY = tapY - screenHeight / 2;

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
          const maxOffsetX = ((screenWidth * scaleValue.current) - screenWidth) / 4;
          const maxOffsetY = ((screenHeight * scaleValue.current) - screenHeight) / 8;

          const newX = getBoundedValue(lastPan.current.x + gesture.dx, maxOffsetX);
          const newY = getBoundedValue(lastPan.current.y + gesture.dy, maxOffsetY);

          translateX.setValue(newX);
          translateY.setValue(newY);
        }

        else if (touches.length === 1 && scaleValue.current <= 1) {
          if (gesture.dy < -SWIPE_THRESHOLD) {
            props.onClose?.();
            return;
          }

          if (gesture.dy > 0) {
            const progress = Math.min(gesture.dy / SWIPE_THRESHOLD, 1);
            const newScale = 1 - progress * 0.3;
            scale.setValue(newScale);
            translateY.setValue(gesture.dy / 2);
          }
        }
      },

      onPanResponderRelease: (_, gesture) => {
        lastDistance.current = 0;

        if (scaleValue.current <= 1) {
          if (gesture.dy > SWIPE_THRESHOLD) {
            Animated.parallel([
              Animated.timing(scale, { toValue: 0.7, duration: 100, useNativeDriver: true }),
              Animated.timing(translateY, { toValue: 300, duration: 100, useNativeDriver: true }),
            ]).start(() => {
              scale.setValue(1);
              translateX.setValue(0);
              translateY.setValue(0);
              props.onClose?.();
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
        }
      },
    })
  ).current;

  return (
    <TouchableOpacity
      onPress={backdropClosable ? props.onClose : undefined}
      activeOpacity={1}
      style={containerStyle}
      testID={props.testID}
    >
      <SafeAreaView style={styles.container}>
        <Box padding={isSmScreen ? "6x" : "4x"} paddingTop={isSmScreen ? "6x" : "2x"} flex={1}>
          <RView flexDirection="row" alignItems="center">
            <RView flex={1}>
              <RText color={COLOR_NAMES.white} type={isSmScreen ? "l2" : "l3"} fontWeight="semibold">
                {props.title}
              </RText>
            </RView>
            {/* <Pressable style={styles.downloadButton} onPress={handleDownload}>
              <Icon name="import-outline" size={24} color={COLOR_NAMES.white} />
            </Pressable> */}
            <Pressable style={styles.closeButton} onPress={props.onClose}>
              <Icon name="close-clear-outline" size={24} color={COLOR_NAMES.white} />
            </Pressable>
          </RView>
          <Space size={isSmScreen ? "10x" : "6x"} />
          <RView flex={1} alignItems="center" justifyContent="center" onLayout={onLayoutContainer}>
            <Animated.View
              {...panResponder.panHandlers}
              style={{
                transform: [
                  { scale },
                  { translateX },
                  { translateY },
                ],
              }}
            >
              {!isFetching ? (
                <TouchableWithoutFeedback>
                  <ImageRender viewShotRef={viewShotRef} url={props.url} style={imgStyle} />
                </TouchableWithoutFeedback>
              ) : (
                <Spin color="white" />
              )}
            </Animated.View>
          </RView>
          <View style={[styles.bottomContainer, { height: isSmScreen ? 84 : 68 }]}>
            {props.footer}
          </View>
        </Box>
      </SafeAreaView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  closeButton: {
    padding: 12
  },
  downloadButton: {
    padding: 12,
  },
  avoidClickContainer: {
    borderRadius: 8,
    overflow: "hidden",
  },
  image: {
    borderRadius: 8,
    resizeMode: "contain",
  },
  bottomContainer: {
    alignItems: "center",
  }
});

export default ImageViewer;
