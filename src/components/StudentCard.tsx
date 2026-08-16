import React from 'react';
import { View, StyleSheet } from 'react-native';
import { InfoRow } from './InfoRow';

export const StudentCard = () => {
    return (
        <View style={styles.card}>
            <InfoRow label="Mã SV" value="21000001" />
            {/* Test Stress với chuỗi dài 50-60 ký tự */}
            <InfoRow
                label="Ngành học"
                value="Kỹ thuật Phần mềm"
            />
            <InfoRow label="Niên khóa" value="2022 - 2026" emphasized />
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        padding: 16,
        margin: 16,
        backgroundColor: '#fff',
        borderRadius: 8,
        elevation: 3, // Shadow cho Android
    },
});