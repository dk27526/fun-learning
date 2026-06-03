import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Box, Col, RText } from '@/components/ui-kit';
import type { Kid } from '@/types';

type Props = {
  kid?: Kid | null;
  onPress: () => void;
};

const PLACEHOLDER_KID: Kid = {
  id: '__placeholder__',
  name: '',
  avatar: '👋',
  color: '#6EE7D8',
  stars: [],
};

const HomeSelectedKidCard: React.FC<Props> = ({ kid, onPress }) => {
  const insets = useSafeAreaInsets();
  const isPlaceholder = !kid;
  const displayKid = kid ?? PLACEHOLDER_KID;
  const stars = Array.isArray(displayKid.stars) ? displayKid.stars : [];
  const totalStars = stars.reduce((sum, s) => sum + (s.count || 0), 0);

  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, { backgroundColor: displayKid.color, top: insets.top + 8 }]}
    >
      <Box flexDirection="row" alignItems="center" justifyContent="space-between">
        <Box flexDirection="row" alignItems="center" gap="2x">
          <Box style={[styles.avatar, { backgroundColor: displayKid.color }]}>
            <RText type="h1">{displayKid.avatar}</RText>
          </Box>
          <Col>
            <RText type="h5" fontWeight="bold" color="black">
              {isPlaceholder ? 'Xin chào!' : `Xin chào ${displayKid.name}!`}
            </RText>
            <RText type="l2" fontWeight="medium" color="black">
              {isPlaceholder ? 'Tạo hồ sơ cho bé để bắt đầu nhé!' : 'Bé đã sẵn sàng chưa nào?'}
            </RText>
          </Col>
        </Box>
        {!isPlaceholder && (
          <View style={styles.starBadge}>
            <RText type="l2" fontWeight="bold" color="black">
              {totalStars} ⭐
            </RText>
          </View>
        )}
      </Box>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 25,
    padding: 12,
    paddingTop: 20,
    position: 'absolute',
    left: 20,
    right: 20,
    zIndex: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  starBadge: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 100,
  },
});

export default HomeSelectedKidCard;
