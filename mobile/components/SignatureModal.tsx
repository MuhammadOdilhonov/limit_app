import React, { useRef } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View, SafeAreaView, Dimensions } from 'react-native';
import SignatureScreen, { SignatureViewRef } from 'react-native-signature-canvas';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

interface SignatureModalProps {
    visible: boolean;
    onClose: () => void;
    onSave: (signature: string) => void;
}

export default function SignatureModal({ visible, onClose, onSave }: SignatureModalProps) {
    const ref = useRef<SignatureViewRef>(null);

    const handleOK = (signature: string) => {
        onSave(signature);
        onClose();
    };

    const handleClear = () => {
        ref.current?.clearSignature();
    };

    const handleConfirm = () => {
        ref.current?.readSignature();
    };

    const style = `
    .m-signature-pad--footer { display: none; }
    body, html { height: 100%; margin: 0; padding: 0; }
  `;

    return (
        <Modal visible={visible} animationType="slide" transparent={false}>
            <SafeAreaView style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                        <Ionicons name="close" size={28} color="#1B2A4A" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Imzo qo'yish</Text>
                    <View style={{ width: 40 }} />
                </View>

                <View style={styles.canvasWrap}>
                    <View style={styles.rotatedContainer}>
                        <SignatureScreen
                            ref={ref}
                            onOK={handleOK}
                            descriptionText="Imzo"
                            clearText="O'chirish"
                            confirmText="Saqlash"
                            webStyle={style}
                            autoClear={false}
                        />
                    </View>
                </View>

                <View style={styles.footer}>
                    <TouchableOpacity style={styles.clearBtn} onPress={handleClear}>
                        <Text style={styles.clearBtnText}>Tozalash</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.saveBtn} onPress={handleConfirm}>
                        <Text style={styles.saveBtnText}>Saqlash</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    closeBtn: {
        padding: 4,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1B2A4A',
    },
    canvasWrap: {
        flex: 1,
        backgroundColor: '#f9f9f9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    rotatedContainer: {
        width: height - 150, // Available height minus header/footer
        height: width,
        transform: [{ rotate: '90deg' }],
    },
    footer: {
        flexDirection: 'row',
        padding: 16,
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    clearBtn: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        alignItems: 'center',
    },
    clearBtnText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#6B7280',
    },
    saveBtn: {
        flex: 2,
        paddingVertical: 14,
        borderRadius: 12,
        backgroundColor: '#1B2A4A',
        alignItems: 'center',
    },
    saveBtnText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
    },
});
