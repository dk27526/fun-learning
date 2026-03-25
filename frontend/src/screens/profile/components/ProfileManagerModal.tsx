import React, { useEffect, useState } from "react";
import { Modal, Pressable, StyleSheet, View, ScrollView } from "react-native";
import { Row, RText, Space, Box } from "@/components/ui-kit";
import { Ionicons, Entypo, Feather, AntDesign } from '@expo/vector-icons';
import { Kid } from "@/types";
import { playButton } from "@/services/Sfx";
import CreateAccountModal from "./CreateAccountModal";

type Props = {
    visible: boolean;
    onClose: () => void;
    kids: Kid[];
    onAddKid: (kid: Omit<Kid, 'id' | 'stars'>) => void;
    onDeleteKid: (id: string) => void;
};

const ProfileManagerModal: React.FC<Props> = ({ visible, onClose, kids, onAddKid, onDeleteKid }) => {
    const [createVisible, setCreateVisible] = useState(false);
    const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);
    useEffect(() => {
        if (visible) {
            setCreateVisible(false);
            setConfirmRemoveId(null);
        }
    }, [visible]);

    return (
        <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
            <Pressable style={styles.backdrop} onPress={onClose}>
                <Pressable style={styles.card} onPress={() => void 0}>
                    {/* Top bar */}
                    <View style={styles.topBar}>
                        <Row style={styles.topLeftRow}>
                            <View style={styles.settingIcon}>
                                <Ionicons name="settings-outline" size={24} color="gray" />
                            </View>
                            <RText type="l1" fontWeight="bold" color="black" align='center'>
                                Parents Settings
                            </RText>
                        </Row>
                        <Pressable onPress={onClose} style={styles.settingIcon}>
                            <Entypo name="cross" size={24} color="gray" />
                        </Pressable>
                    </View>

                    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                        <RText color='gray' align='left' style={styles.sectionTitle}>
                            Manage Profiles
                        </RText>

                        {kids.length === 0 ? (
                            <View style={styles.emptyState}>
                                <RText type="l1" fontWeight="bold" style={styles.emptyStateText}>
                                    No profiles yet.
                                </RText>
                            </View>
                        ) : (
                            <View style={styles.list}>
                                {kids.map(kid => (
                                    <View key={kid.id} style={styles.cardRow}>
                                        <Row style={styles.kidRow}>
                                            <View style={[styles.kidAvatar, { backgroundColor: kid.color }]}>
                                                <RText type="h3">{kid.avatar}</RText>
                                            </View>
                                            <View>
                                                <RText type="l2" fontWeight="bold" color="black" numberOfLines={1}>
                                                    {kid.name}
                                                </RText>
                                                <RText type="l3" color="gray">
                                                    {kid.stars.length} stars earned
                                                </RText>
                                            </View>
                                        </Row>
                                        <Pressable
                                            onPress={() => { playButton(); setConfirmRemoveId(kid.id); }}
                                            style={({ pressed }) => [
                                                styles.deleteButton,
                                                pressed && styles.pressed,
                                            ]}
                                        >
                                            <RText type="l3" fontWeight="bold" color="white">
                                                Remove
                                            </RText>
                                        </Pressable>
                                    </View>
                                ))}
                            </View>
                        )}

                        <View style={styles.footer}>
                            <Pressable style={({ pressed }) => [
                                styles.addKidButton,
                                pressed && styles.pressed
                            ]}
                                onPress={() => { playButton(); setCreateVisible(true); }}
                            >
                                <RText type="l2" color="white" fontWeight="bold">
                                    + Add New Kid Profile
                                </RText>
                            </Pressable>
                        </View>
                    </ScrollView>
                </Pressable>
            </Pressable>
            <CreateAccountModal
                visible={createVisible}
                onClose={() => setCreateVisible(false)}
                onSuccess={() => setCreateVisible(false)}
                onCreate={onAddKid}
            />
            {/* Confirm Remove Modal */}
            <Modal transparent visible={!!confirmRemoveId} animationType="fade" onRequestClose={() => setConfirmRemoveId(null)}>
                <Pressable style={styles.backdrop} onPress={() => setConfirmRemoveId(null)}>
                    <Pressable style={styles.confirmCard} onPress={() => void 0}>
                        <View style={styles.warningIcon}>
                            <AntDesign name="warning" size={24} color="red" />
                        </View>
                        <RText type="l1" fontWeight="bold" color="black" align="center">
                            Remove this profile?
                        </RText>
                        <Space size="2x" />
                        <RText type="l3" color="gray" align="center">
                            This action cannot be undone.
                        </RText>
                        <Space size="4x" />
                        <Pressable
                            onPress={() => {
                                if (confirmRemoveId) {
                                    playButton();
                                    onDeleteKid(confirmRemoveId);
                                }
                                setConfirmRemoveId(null);
                            }}
                            style={({ pressed }) => [
                                styles.confirmRemoveButton,
                                pressed && styles.pressed,
                            ]}
                        >
                            <RText type="l3" fontWeight="bold" color="white">
                                Remove
                            </RText>
                        </Pressable>
                        <Space size="2x" />
                        <Pressable
                            onPress={() => { playButton(); setConfirmRemoveId(null); }}
                            style={({ pressed }) => [
                                styles.cancelButton,
                                pressed && styles.pressed,
                            ]}
                        >
                            <RText type="l3" fontWeight="bold" color="black">
                                Cancel
                            </RText>
                        </Pressable>
                    </Pressable>
                </Pressable>
            </Modal>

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
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        backgroundColor: '#f0f5f8',
        borderBottomWidth: 2,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        borderBottomColor: '#e2e9f0',
    },
    topLeftRow: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    settingIcon: {
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 100,
        marginRight: 8,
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
    pressed: {
        opacity: 0.85,
        transform: [{ scale: 0.98 }],
    },
    content: {
        padding: 16,
    },
    sectionTitle: {
        marginBottom: 12,
    },
    list: {
        gap: 12,
    },
    cardRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 12,
        backgroundColor: 'white',
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#e2e8f0',
    },
    kidRow: {
        alignItems: 'center',
    },
    kidAvatar: {
        width: 48,
        height: 48,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    deleteButton: {
        backgroundColor: '#ef4444',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#dc2626',
    },
    emptyState: {
        width: '100%',
        minHeight: 72,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderWidth: 2,
        borderColor: '#e2e8f0',
        borderRadius: 16,
        backgroundColor: '#f8fafc',
    },
    emptyStateText: {
        color: '#64748b',
    },
    footer: {
        marginTop: 16,
        borderTopWidth: 2,
        borderTopColor: '#f1f5f9',
        paddingTop: 16,
    },
    confirmCard: {
        width: '100%',
        maxWidth: 320,
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        borderWidth: 2,
        borderColor: '#e2e8f0',
        alignItems: 'center',
    },
    confirmRemoveButton: {
        width: '100%',
        backgroundColor: '#ef4444',
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#dc2626',
        alignItems: 'center',
        justifyContent: 'center',
    },
    cancelButton: {
        width: '100%',
        backgroundColor: '#ffffff',
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#e2e8f0',
        alignItems: 'center',
        justifyContent: 'center',
    },
    warningIcon: {
        width: 48,
        height: 48,
        backgroundColor: "#FFC5C5",
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "center",
        marginBottom: 12,
    },
});

export default ProfileManagerModal;
