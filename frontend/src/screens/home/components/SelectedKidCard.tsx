import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Box, Col, RText } from '@/components/ui-kit';
import type { Kid } from '@/types';

type Props = {
  kid: Kid;
  onPress: () => void;
};

const HomeSelectedKidCard: React.FC<Props> = ({ kid, onPress }) => {
  const stars = Array.isArray(kid.stars) ? kid.stars : [];
  const totalStars = stars.reduce((sum, s) => sum + (s.count || 0), 0);

  return (
    <Pressable onPress={onPress} style={[styles.card, { backgroundColor: kid.color }]}>
      <Box flexDirection="row" alignItems="center" justifyContent="space-between">
        <Box flexDirection="row" alignItems="center" gap="2x">
          <Box style={[styles.avatar, { backgroundColor: kid.color }]}>
            <RText type="h1">{kid.avatar}</RText>
          </Box>
          <Col>
            <RText type="h5" fontWeight="bold" color="black">
              Xin chào {kid.name}!
            </RText>
            <RText type="l4" fontWeight="medium" color="black">
              Bé đã sẵn sàng chưa nào?
            </RText>
          </Col>
        </Box>
        <View style={styles.starBadge}>
          <RText type="l2" fontWeight="bold" color="black">
            {totalStars} ⭐
          </RText>
        </View>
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
    top: 20,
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
