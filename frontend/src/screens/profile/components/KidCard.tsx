import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Box, RText } from '@/components/ui-kit';
import { Kid } from '@/types';
import { playButton } from '@/services/Sfx';

type Props = {
    kid: Kid;
    onAddStar?: (kidId: string) => void;
    onSelectKid?: (kidId: string) => void;
    selected?: boolean;
};
const KidCard: React.FC<Props> = ({ kid, onAddStar, onSelectKid, selected = false }) => {
    const total = kid.stars.reduce((sum, s) => sum + (s.count || 0), 0);
    const lastReward = kid.stars.length
        ? `Last reward ${new Date(kid.stars[kid.stars.length - 1].timestamp).toLocaleDateString()}`
        : 'Start their journey!';

    return (
        <Pressable style={styles.shadowWrapper} onPress={() => onSelectKid?.(kid.id)}>
            <View style={[styles.whiteBorder, selected && styles.selectedBorder]}>
                <LinearGradient
                    colors={[kid.color || '#60a5fa', '#FFFFFF']}
                    locations={[0, 0.5]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={styles.card}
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
                            <RText style={styles.addText}>Add Star</RText>
                        </Pressable>
                    </Box>
                </LinearGradient>
            </View>
        </Pressable>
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
    selectedBorder: {
        borderWidth: 3,
        borderColor: '#10b981',
    },

    card: {
        borderRadius: 26,
        paddingVertical: 10,
        paddingHorizontal: 16,
        overflow: 'hidden',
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
