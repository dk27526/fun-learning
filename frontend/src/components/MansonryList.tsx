import React from 'react';
import {
  Image,
  StyleSheet,
  View,
} from 'react-native';
import useAppDimensions from '@/hooks/useAppDimensions';
import { TRequest } from '@/stores/api-client';
import { RText } from './ui-kit';
import CachedImage from './CachedImage';

interface IMasonryList {
  data: TRequest[];
  loading?: boolean;
  onPress?(item: TRequest): void;
  onDelete?(item: TRequest): void;
  scrollOffset?: number;
}

const MasonryList = (props: IMasonryList) => {
  const { data, onPress, onDelete, loading } = props;
  const { width } = useAppDimensions();

  const numColumns = Math.ceil(width / 350);
  const itemWidth = Math.floor((width - 32 - (numColumns - 1) * 8) / numColumns);

  if (!loading && !data?.length) {
    return (
      <View style={styles.emptyView}>
        <RText>No data</RText>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      {Array.from(Array(numColumns)).map((_, colIndex) => (
        <View style={{ marginLeft: 8, width: itemWidth }} key={`column_${colIndex}`}>
          {data
            .filter((i: any, index: number) => index % numColumns === colIndex)
            .map((item, i) => (
              <CachedImage
                url={item.resultImage}
                status={item.status}
                key={item.id || i}
                width={itemWidth}
                onPress={() => onPress?.(item)}
                onDelete={onDelete ? () => onDelete?.(item) : undefined}
              />
            ))
          }
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingLeft: 8,
    flexDirection: 'row',
  },
  emptyView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.7,
  },
});

export default MasonryList;
