import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// 1. Định nghĩa giao ước dữ liệu (Interface) cho Props theo yêu cầu đề bài
export interface InfoRowProps {
    label: string;
    value: string;
    emphasized?: boolean; // Thuộc tính tùy chọn
}

// 2. Định nghĩa Component InfoRow
export const InfoRow: React.FC<InfoRowProps> = ({ label, value, emphasized }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}:</Text>
            <Text style={[styles.value, emphasized && styles.emphasizedText]}>
                {value}
            </Text>
        </View>
    );
};

// 3. Định dạng giao diện Flexbox (sắp xếp label và value theo hàng ngang)
const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',     // Xếp nằm ngang
        alignItems: 'center',     // Căn giữa theo trục dọc
        paddingVertical: 10,
        borderBottomWidth: 0.5,
        borderBottomColor: '#E0E0E0',
    },
    label: {
        fontWeight: 'bold',
        width: 100,
        color: '#333333',
    },
    value: {
        flex: 1,                  // Đảm bảo co giãn linh hoạt, không bị vỡ layout
        fontSize: 14,
        color: '#555555',
    },
    emphasizedText: {
        fontWeight: 'bold',
        color: '#0066CC',
    },
});