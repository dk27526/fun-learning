import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Box, RText } from '@/components/ui-kit';
import { Kid, StarRecord } from '@/types';
import { playButton } from '@/services/Sfx';

type Props = {
    kid: Kid;
    onAddStar?: (kidId: string) => void;
    onOpenHistory?: (kidId: string) => void;
    onUpdateStarRecord?: (kidId: string, starId: string, updates: Pick<StarRecord, 'reason' | 'count'>) => void;
    onDeleteStarRecord?: (kidId: string, starId: string) => void;
};
const KidCard: React.FC<Props> = ({ kid, onAddStar, onOpenHistory }) => {
    const starsList = Array.isArray(kid.stars) ? kid.stars : [];
    const total = starsList.reduce((sum, s) => sum + (s.count || 0), 0);
    const lastReward = starsList.length
        ? `Lần thưởng gần nhất: ${new Date(starsList[starsList.length - 1].timestamp).toLocaleDateString()}`
        : 'Bắt đầu hành trình của bé nào!';

    return (
        <View style={styles.shadowWrapper}>
            <View style={styles.whiteBorder}>
                <LinearGradient
                    colors={[kid.color || '#60a5fa', '#FFFFFF']}
                    locations={[0, 0.5]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={styles.card}
                >
                    <Pressable
                        onPress={() => {
                            playButton();
                            onOpenHistory?.(kid.id);
                        }}
                        style={({ pressed }) => [pressed && styles.cardPressed]}
                    >
                        <Box>
                            <Box flexDirection="row" justifyContent="space-between" alignItems="flex-start" marginBottom="4x">
                                <Box flexDirection="row" alignItems="center" justifyContent="center">
                                    <View style={styles.avatar}>
                                        <RText type="h3">{kid.avatar}</RText>
                                    </View>
                                    <View style={styles.nameBlock}>
                                        <RText type="h5" fontWeight="bold" style={styles.nameText} numberOfLines={1}>
                                            {kid.name}
                                        </RText>
                                        <RText type="l3" style={styles.subtitle} fontWeight="bold" numberOfLines={2}>
                                            {lastReward}
                                        </RText>
                                    </View>
                                </Box>
                                <View style={styles.stats}>
                                    <RText type="l2" fontWeight="bold" color="black">{total}</RText>
                                    <RText type="l2" style={styles.star}>⭐️</RText>
                                </View>
                            </Box>
                        </Box>
                    </Pressable>
                    <Pressable
                        onPress={() => {
                            playButton();
                            onAddStar?.(kid.id);
                        }}
                        style={({ pressed }) => [
                            styles.addButton,
                            pressed && styles.pressed,
                        ]}
                    >
                        <RText style={styles.plus}>＋</RText>
                        <RText style={styles.addText}>Thưởng sao</RText>
                    </Pressable>
                </LinearGradient>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    shadowWrapper: {
        borderRadius: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.18,
        shadowRadius: 10,
        elevation: 6, // Android
    },

    whiteBorder: {
        backgroundColor: 'white',
        padding: 6,
        borderRadius: 30,
    },
    card: {
        borderRadius: 26,
        paddingVertical: 10,
        paddingHorizontal: 16,
        overflow: 'hidden',
    },
    cardPressed: {
        opacity: 0.92,
    },
    cardInner: {
        backgroundColor: 'rgba(255,255,255,0.85)',
        borderRadius: 18,
        padding: 16,
    },

    avatar: {
        width: 56,
        height: 56,
        borderRadius: 16,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 2,
    },

    stats: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 1,
    },

    star: {
        marginLeft: 4,
        fontSize: 14,
    },

    nameRow: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginRight: 12,
    },
    nameBlock: {
        marginLeft: 12,
    },
    nameText: {
        color: '#8B1E1E',
    },
    subtitle: {
        color: '#B4534D',
        marginBottom: 16,
    },

    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',

        borderWidth: 2,
        borderColor: '#8B1E1E',
        borderRadius: 16,

        paddingVertical: 10,
        gap: 6,
        backgroundColor: '#FFFFFF',
    },

    plus: {
        fontSize: 18,
        fontWeight: '700',
        color: '#8B1E1E',
    },

    addText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#8B1E1E',
    },

    pressed: {
        transform: [{ scale: 0.97 }],
        opacity: 0.9,
    },
});

export default KidCard;
