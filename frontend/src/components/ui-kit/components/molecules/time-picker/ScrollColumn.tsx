import { RText } from "ui-kit/components/atoms";
import React, { useCallback, useEffect, useRef } from "react";
import { NativeScrollEvent, NativeSyntheticEvent, Pressable, ScrollView, StyleSheet, View, ViewStyle } from "react-native";
import { isIos } from "ui-kit/utils";

interface IScrollColumnProps {
  value: string,
  options: string[],
  onChange?: (d: string) => void,
  testID?: string,
  type: string,
}

const ITEM_HEIGHT = 40;
let autoScrollTimeout: NodeJS.Timeout;

const ScrollColumn = (props: IScrollColumnProps) => {
  const { options, onChange, value, testID, type } = props;
  const listRef = useRef<ScrollView>(null);
  const momentumStarted = useRef(false);
  const isScrollTo = useRef(false);
  const dragStarted = useRef(false);
  const selectedValue = useRef<string>("");

  useEffect(() => {
    if (value && options && listRef.current) {
      const targetIdx = options.findIndex((i) => i === value);
      setTimeout(() => {
        if (!dragStarted.current && selectedValue.current !== value) {
          listRef.current?.scrollTo({
            animated: true,
            x: 0,
            y: targetIdx * ITEM_HEIGHT,
          });
        }
      }, 50);
    }
  }, [value, options]);

  const onPressItem = useCallback((item: string) => {
    onChange?.(item);
  }, [onChange]);

  const renderItem = useCallback(({ item, index }: { item: string, index: number }) => {
    const isCurrent = value === item;
    return (
      <Pressable key={`${type}${index}`} onPress={() => onPressItem(item)} style={styles.cell} testID={`${testID}-${item}`}>
        <RText
          fontWeight={isCurrent ? "medium" : "regular"}
          type={isCurrent ? "h6" : "l3"}
          color={isCurrent ? "contentPrimary" : "contentTertiary"}
        >
          {item}
        </RText>
      </Pressable>
    );
  }, [onPressItem, value, testID, type]);

  const onMomentumScrollBegin = () => {
    momentumStarted.current = true;
    if (autoScrollTimeout) clearTimeout(autoScrollTimeout);
  };

  const scrollFix = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      let y = 0;
      const h = ITEM_HEIGHT;
      if (e.nativeEvent.contentOffset) {
        y = e.nativeEvent.contentOffset.y;
      }
      const _selectedIndex = Math.round(y / h);

      const _y = _selectedIndex * h;
      if (_y !== y) {
        if (isIos) {
          isScrollTo.current = true;
        }
        listRef.current?.scrollTo({ y: _y });
      }
      if (onChange) onChange(options[_selectedIndex]);
      selectedValue.current = options[_selectedIndex];
    },
    [onChange, options]
  );

  const onMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    momentumStarted.current = false;
    if (!isScrollTo.current && !dragStarted.current) {
      scrollFix(e);
    }
  };

  const onScrollBeginDrag = () => {
    dragStarted.current = true;
    if (isIos) {
      isScrollTo.current = false;
    }
    if (autoScrollTimeout) clearTimeout(autoScrollTimeout);
  };

  const onScrollEndDrag = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    dragStarted.current = false;
    // if not used, event will be garbaged
    const _e: NativeSyntheticEvent<NativeScrollEvent> = { ...e };
    if (autoScrollTimeout) clearTimeout(autoScrollTimeout);
    autoScrollTimeout = setTimeout(() => {
      if (!momentumStarted.current) {
        scrollFix(_e);
      }
    }, 50);
  };

  return (
    <ScrollView
      ref={listRef}
      testID={testID}
      showsVerticalScrollIndicator={false}
      bounces={false}
      nestedScrollEnabled
      onMomentumScrollBegin={onMomentumScrollBegin}
      onMomentumScrollEnd={onMomentumScrollEnd}
      onScrollBeginDrag={onScrollBeginDrag}
      onScrollEndDrag={onScrollEndDrag}
    >
      <View style={{ height: ITEM_HEIGHT * 2 }} />
      {options.map((item, index) => renderItem({ item, index }))}
      <View style={{ height: ITEM_HEIGHT * 2 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    height: ITEM_HEIGHT * 5,
    flex: 1,
    minWidth: 100,
  },
  cell: {
    height: ITEM_HEIGHT,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  }
});

export default ScrollColumn;
