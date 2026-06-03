import React, { useEffect, useMemo, useState } from "react";
import { Modal, Pressable, StyleSheet, TextInput, View, ScrollView } from "react-native";
import { Box, RText, Space } from "@/components/ui-kit";
import { Ionicons, Entypo } from '@expo/vector-icons';
import { Kid } from "@/types";
import { playButton } from "@/services/Sfx";

type Props = {
    visible: boolean;
    onClose: () => void;
    onSuccess: () => void;
    onCreate?: (kid: Omit<Kid, 'id' | 'stars'>) => void;
    kid?: Kid;
};

const AVATARS = ['🦁', '🐯', '🐻', '🐶', '🐱', '🐼', '🐨', '🐰', '🦊', '🦄', '🦖', '🚀', '⚽️', '🎨', '🎸', '👾', '🤖', '🧜‍♀️', '🧚', '🦸'];
const COLORS = [
    { id: 'blue', hex: '#3b82f6' },
    { id: 'red', hex: '#ef4444' },
    { id: 'green', hex: '#22c55e' },
    { id: 'yellow', hex: '#facc15' },
    { id: 'purple', hex: '#a855f7' },
    { id: 'pink', hex: '#ec4899' },
    { id: 'indigo', hex: '#6366f1' },
    { id: 'orange', hex: '#f97316' },
    { id: 'teal', hex: '#14b8a6' },
];

const CreateAccountModal: React.FC<Props> = ({ visible, onClose, onSuccess, onCreate }) => {
    const [name, setName] = useState('');
    const [avatar, setAvatar] = useState(AVATARS[0]);
    const [color, setColor] = useState(COLORS[0].hex);

    useEffect(() => {
        if (!visible) return;
        setName('');
        setAvatar(AVATARS[0]);
        setColor(COLORS[0].hex);
    }, [visible]);

    const canSubmit = useMemo(() => name.trim().length > 0, [name]);

    const handleSubmit = () => {
        if (!canSubmit) return;
        onCreate?.({ name: name.trim(), avatar, color });
        onSuccess();
        onClose();
    };

    return (
        <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
            <Pressable style={styles.backdrop} onPress={onClose}>
                <Pressable style={styles.card} onPress={() => void 0}>
                    <Pressable
                        onPress={() => { playButton(); onClose(); }}
                        style={({ pressed }) => [
                            styles.closeButton,
                            pressed && styles.closePressed,
                        ]}
                    >
                        <Entypo name="cross" size={24} color="gray" />
                    </Pressable>
                    <ScrollView
                        contentContainerStyle={styles.content}
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={styles.badge}>
                            <Ionicons name="sparkles-outline" size={18} color="#713f13" />
                            <RText type="l2" fontWeight="bold" style={styles.badgeText}>
                                Thêm hồ sơ mới
                            </RText>
                        </View>
                        <Space size="4x" />

                        <Box gap="2x">
                            <RText type="l2" fontWeight="bold" color="black">
                                Bé tên là gì?
                            </RText>
                            <TextInput
                                value={name}
                                onChangeText={setName}
                                placeholder="e.g. Leo"
                                placeholderTextColor="#94a3b8"
                                style={styles.input}
                            />
                        </Box>

                        <Space size="4x" />

                        <Box gap="2x">
                            <RText type="l2" fontWeight="bold" color="black">
                                Chọn một biểu tượng
                            </RText>
                            <ScrollView contentContainerStyle={styles.avatarGrid} showsVerticalScrollIndicator={false}>
                                {AVATARS.map(a => (
                                    <Pressable
                                        key={a}
                                        onPress={() => { playButton(); setAvatar(a); }}
                                        style={[
                                            styles.avatarItem,
                                            avatar === a && styles.avatarItemActive,
                                        ]}
                                    >
                                        <RText type="h3">{a}</RText>
                                    </Pressable>
                                ))}
                            </ScrollView>
                        </Box>

                        <Space size="4x" />

                        <Box gap="2x">
                            <RText type="l2" fontWeight="bold" color="black">
                                Màu sắc yêu thích của bé    
                            </RText>
                            <View style={styles.colorRow}>
                                {COLORS.map(c => (
                                    <Pressable
                                        key={c.id}
                                        onPress={() => { playButton(); setColor(c.hex); }}
                                        style={[
                                            styles.colorDot,
                                            { backgroundColor: c.hex },
                                            color === c.hex && styles.colorDotActive,
                                        ]}
                                    />
                                ))}
                            </View>
                        </Box>

                        <Space size="5x" />

                        <Pressable
                            onPress={() => { playButton(); handleSubmit(); }}
                            disabled={!canSubmit}
                            style={({ pressed }) => [
                                styles.addKidButton,
                                !canSubmit && styles.disabledButton,
                                pressed && styles.pressed,
                            ]}
                        >
                            <RText type="l2" color="white" fontWeight="bold">
                                Tạo hồ sơ!
                            </RText>
                        </Pressable>
                    </ScrollView>
                </Pressable>
            </Pressable>
        </Modal>
    );
};

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.45)",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
    },
    card: {
        width: "100%",
        maxWidth: 360,
        backgroundColor: "white",
        borderRadius: 16,
        borderWidth: 2,
        borderColor: "#e2e8f0",
    },
    closeButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: '#CBD5E1', // xám nhạt
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        top: 16,
        right: 16,
    },
    closePressed: {
        backgroundColor: '#F1F5F9',
        transform: [{ scale: 0.95 }],
    },
    addKidButton: {
        backgroundColor: '#6366F1',
        paddingVertical: 12,
        paddingHorizontal: 28,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#4F46E5',
        alignItems: 'center',
        justifyContent: 'center',
    },
    disabledButton: {
        opacity: 0.5,
    },
    pressed: {
        opacity: 0.85,
        transform: [{ scale: 0.98 }],
    },
    content: {
        padding: 12,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        borderRadius: 28,
        borderWidth: 2,
        borderColor: '#fef18a',
        backgroundColor: '#fefce8',
        alignSelf: 'center',
    },
    badgeText: {
        color: '#713f13',
        marginLeft: 8,
    },
    input: {
        backgroundColor: 'white',
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        color: '#0f172a',
    },
    avatarGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        padding: 4,
        paddingTop: 6,
        justifyContent: 'center',
    },
    avatarItem: {
        width: 48,
        height: 48,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
        backgroundColor: 'transparent',
    },
    avatarItemActive: {
        borderColor: '#6366f1',
        backgroundColor: '#ffffff',
        transform: [{ scale: 1.05 }],
    },
    colorRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    colorDot: {
        width: 36,
        height: 36,
        borderRadius: 18,
        borderWidth: 3,
        borderColor: 'white',
    },
    colorDotActive: {
        borderColor: '#cbd5e1',
        transform: [{ scale: 1.08 }],
    },
});

export default CreateAccountModal;
