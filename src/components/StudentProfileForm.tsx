import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    ScrollView,
    Pressable,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    TouchableWithoutFeedback,
    Keyboard,
} from 'react-native';

// =========================================================================
// ⚙️ CẤU HÌNH TỰ CHỈNH KIỂM THỬ TẠI ĐÂY:
// - Đổi thành false: Chế độ BEFORE FIX (Bàn phím bật lên sẽ che mất trường cuối + nút bấm)
// - Đổi thành true:  Chế độ AFTER FIX  (Tự động đẩy giao diện & cuộn mượt mà qua bàn phím)
// =========================================================================
const IS_FIX_APPLIED = true; // true: AFTER FIX, false: BEFORE FIX

export default function StudentProfileForm() {
    const [fullName, setFullName] = useState('Nguyễn Văn A');
    const [studentId, setStudentId] = useState('22001234');
    const [major, setMajor] = useState('Kỹ thuật phần mềm');
    const [cohort, setCohort] = useState('Khóa 18 (2022 - 2026)');
    const [idCard, setIdCard] = useState('079204001234');
    const [email, setEmail] = useState('nguyenvana@iuh.edu.vn');
    const [phone, setPhone] = useState('0901234567');
    const [address, setAddress] = useState('12 Nguyễn Văn Bảo, Phường 4, Quận Gò Vấp');
    const [notes, setNotes] = useState('');

    // Nội dung toàn bộ các trường nhập liệu cỡ lớn
    const FormContent = (
        <View style={styles.formCard}>
            <Text accessibilityRole="header" style={styles.formTitle}>
                CẬP NHẬT HỒ SƠ SINH VIÊN
            </Text>

            <View style={styles.inputGroup}>
                <Text style={styles.largeLabel}>1. Họ và tên *</Text>
                <TextInput
                    style={styles.largeInput}
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="Nhập họ và tên"
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.largeLabel}>2. Mã số sinh viên (MSSV) *</Text>
                <TextInput
                    style={styles.largeInput}
                    value={studentId}
                    onChangeText={setStudentId}
                    placeholder="Nhập MSSV"
                    keyboardType="numeric"
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.largeLabel}>3. Ngành đào tạo *</Text>
                <TextInput
                    style={styles.largeInput}
                    value={major}
                    onChangeText={setMajor}
                    placeholder="Nhập ngành học"
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.largeLabel}>4. Niên khóa *</Text>
                <TextInput
                    style={styles.largeInput}
                    value={cohort}
                    onChangeText={setCohort}
                    placeholder="Nhập khóa học"
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.largeLabel}>5. Số CCCD / Định danh *</Text>
                <TextInput
                    style={styles.largeInput}
                    value={idCard}
                    onChangeText={setIdCard}
                    placeholder="Nhập số CCCD"
                    keyboardType="numeric"
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.largeLabel}>6. Email sinh viên *</Text>
                <TextInput
                    style={styles.largeInput}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Nhập email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.largeLabel}>7. Số điện thoại liên hệ *</Text>
                <TextInput
                    style={styles.largeInput}
                    value={phone}
                    onChangeText={setPhone}
                    placeholder="Nhập số điện thoại"
                    keyboardType="phone-pad"
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.largeLabel}>8. Địa chỉ thường trú *</Text>
                <TextInput
                    style={styles.largeInput}
                    value={address}
                    onChangeText={setAddress}
                    placeholder="Nhập địa chỉ"
                />
            </View>

            {/* TRƯỜNG CUỐI CÙNG DỄ BỊ BÀN PHÍM CHE */}
            <View style={styles.inputGroup}>
                <Text style={[styles.largeLabel, styles.targetLabel]}>
                    9. Ghi chú nguyện vọng / Bổ sung (Trường cuối) *
                </Text>
                <TextInput
                    style={[styles.largeInput, styles.largeTextArea]}
                    value={notes}
                    onChangeText={setNotes}
                    placeholder="Chạm vào đây để kiểm tra bàn phím che khuất..."
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                />
            </View>

            <Pressable
                style={({ pressed }) => [styles.largeSubmitBtn, pressed && styles.submitBtnPressed]}
                onPress={() => alert('Đã lưu thông tin hồ sơ!')}
                accessibilityRole="button"
            >
                <Text style={styles.submitBtnText}>LƯU THAY ĐỔI HỒ SƠ</Text>
            </Pressable>
        </View>
    );

    // 1. BEFORE FIX: Không có KeyboardAvoidingView, ScrollView không có đệm né bàn phím
    if (!IS_FIX_APPLIED) {
        return (
            <View style={styles.screen}>
                <ScrollView
                    style={styles.scrollFlex}
                    contentContainerStyle={styles.scrollBeforeContainer}
                    showsVerticalScrollIndicator={true}
                >
                    {FormContent}
                </ScrollView>
            </View>
        );
    }

    // 2. AFTER FIX: KeyboardAvoidingView + ScrollView có đệm lớn + chạm ra ngoài để hạ phím
    return (
        <KeyboardAvoidingView
            style={styles.screen}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView
                    style={styles.scrollFlex}
                    contentContainerStyle={styles.scrollAfterContainer}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={true}
                >
                    {FormContent}
                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#F1F5F9',
    },
    scrollFlex: {
        flex: 1,
    },
    scrollBeforeContainer: {
        padding: 16,
        paddingBottom: 20, // Không có đệm né bàn phím
    },
    scrollAfterContainer: {
        padding: 16,
        paddingBottom: 250, // Đệm đáy lớn để cuộn vượt lên trên bàn phím
    },
    formCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        padding: 18,
        borderWidth: 1,
        borderColor: '#CBD5E1',
        gap: 16,
    },
    formTitle: {
        fontSize: 18,
        fontWeight: '900',
        color: '#0F172A',
        textAlign: 'center',
        marginBottom: 6,
    },
    inputGroup: {
        gap: 6,
    },
    largeLabel: {
        fontSize: 14.5,
        fontWeight: '700',
        color: '#1E293B',
    },
    targetLabel: {
        fontSize: 15,
        fontWeight: '800',
        color: '#0284C7',
    },
    largeInput: {
        borderWidth: 1.5,
        borderColor: '#94A3B8',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
        color: '#0F172A',
        backgroundColor: '#F8FAFC',
    },
    largeTextArea: {
        minHeight: 110,
    },
    largeSubmitBtn: {
        backgroundColor: '#0284C7',
        paddingVertical: 16,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10,
    },
    submitBtnPressed: {
        backgroundColor: '#0369A1',
    },
    submitBtnText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '800',
        letterSpacing: 0.5,
    },
});