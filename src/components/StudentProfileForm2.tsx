import React, { useState, useRef } from 'react';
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

interface FormErrors {
    fullName?: string;
    studentId?: string;
    email?: string;
    phone?: string;
    notes?: string;
}

export default function StudentProfileForm() {
    // 1. State dữ liệu
    const [fullName, setFullName] = useState('');
    const [studentId, setStudentId] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('12 Nguyễn Văn Bảo, Gò Vấp');
    const [notes, setNotes] = useState('');

    // 2. State thông báo lỗi
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitAttempted, setSubmitAttempted] = useState(false);

    // 3. Refs để focus và cuộn tới vị trí ô lỗi
    const fullNameRef = useRef<TextInput>(null);
    const studentIdRef = useRef<TextInput>(null);
    const emailRef = useRef<TextInput>(null);
    const phoneRef = useRef<TextInput>(null);
    const notesRef = useRef<TextInput>(null);

    // 4. Logic kiểm tra lỗi (Validation)
    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!fullName.trim()) {
            newErrors.fullName = 'Vui lòng nhập họ và tên sinh viên.';
        }

        if (!studentId.trim()) {
            newErrors.studentId = 'Mã số sinh viên không được để trống.';
        } else if (!/^\d{8}$/.test(studentId.trim())) {
            newErrors.studentId = 'MSSV phải gồm đúng 8 chữ số (VD: 22001234).';
        }

        if (!email.trim()) {
            newErrors.email = 'Email không được để trống.';
        } else if (!email.includes('@')) {
            newErrors.email = 'Email không hợp lệ (cần chứa ký tự @).';
        }

        if (!phone.trim()) {
            newErrors.phone = 'Số điện thoại không được để trống.';
        } else if (!/^(0|\+84)\d{9}$/.test(phone.trim())) {
            newErrors.phone = 'Số điện thoại không đúng định dạng (VD: 0901234567).';
        }

        if (!notes.trim()) {
            newErrors.notes = 'Vui lòng nhập ghi chú nguyện vọng học phần.';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // 5. Xử lý khi nhấn nút Submit
    const handleSubmit = () => {
        Keyboard.dismiss();
        setSubmitAttempted(true);

        const isValid = validateForm();
        if (isValid) {
            alert('✅ Cập nhật hồ sơ sinh viên thành công!');
        }
    };

    // 6. Hàm hành động (Actionable) chuyển tiêu điểm thẳng tới ô bị lỗi
    const focusField = (field: keyof FormErrors) => {
        switch (field) {
            case 'fullName':
                fullNameRef.current?.focus();
                break;
            case 'studentId':
                studentIdRef.current?.focus();
                break;
            case 'email':
                emailRef.current?.focus();
                break;
            case 'phone':
                phoneRef.current?.focus();
                break;
            case 'notes':
                notesRef.current?.focus();
                break;
        }
    };

    const errorCount = Object.keys(errors).length;

    return (
        <KeyboardAvoidingView
            style={styles.screen}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView
                    style={styles.scrollContainer}
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.formCard}>
                        <Text accessibilityRole="header" style={styles.formTitle}>
                            CẬP NHẬT HỒ SƠ SINH VIÊN
                        </Text>

                        {/* ACTIONABLE ERROR BANNER Ở ĐẦU FORM */}
                        {submitAttempted && errorCount > 0 && (
                            <View
                                style={styles.errorSummaryBanner}
                                accessibilityRole="alert"
                                accessibilityLiveRegion="polite"
                            >
                                <Text style={styles.errorSummaryTitle}>
                                    ⚠️ Có {errorCount} trường thông tin cần sửa trước khi lưu:
                                </Text>
                                <View style={styles.actionableList}>
                                    {errors.fullName && (
                                        <Pressable onPress={() => focusField('fullName')}>
                                            <Text style={styles.actionableLink}>• {errors.fullName} (Bấm để sửa)</Text>
                                        </Pressable>
                                    )}
                                    {errors.studentId && (
                                        <Pressable onPress={() => focusField('studentId')}>
                                            <Text style={styles.actionableLink}>• {errors.studentId} (Bấm để sửa)</Text>
                                        </Pressable>
                                    )}
                                    {errors.email && (
                                        <Pressable onPress={() => focusField('email')}>
                                            <Text style={styles.actionableLink}>• {errors.email} (Bấm để sửa)</Text>
                                        </Pressable>
                                    )}
                                    {errors.phone && (
                                        <Pressable onPress={() => focusField('phone')}>
                                            <Text style={styles.actionableLink}>• {errors.phone} (Bấm để sửa)</Text>
                                        </Pressable>
                                    )}
                                    {errors.notes && (
                                        <Pressable onPress={() => focusField('notes')}>
                                            <Text style={styles.actionableLink}>• {errors.notes} (Bấm để sửa)</Text>
                                        </Pressable>
                                    )}
                                </View>
                            </View>
                        )}

                        {/* TRƯỜNG 1: HỌ VÀ TÊN */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>1. Họ và tên *</Text>
                            <TextInput
                                ref={fullNameRef}
                                style={[styles.input, errors.fullName && styles.inputError]}
                                value={fullName}
                                onChangeText={(text) => {
                                    setFullName(text);
                                    if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                                }}
                                placeholder="Nhập họ và tên sinh viên"
                            />
                            {errors.fullName && (
                                <Text style={styles.fieldErrorText}>❌ {errors.fullName}</Text>
                            )}
                        </View>

                        {/* TRƯỜNG 2: MSSV */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>2. Mã số sinh viên (MSSV) *</Text>
                            <TextInput
                                ref={studentIdRef}
                                style={[styles.input, errors.studentId && styles.inputError]}
                                value={studentId}
                                onChangeText={(text) => {
                                    setStudentId(text);
                                    if (errors.studentId) setErrors({ ...errors, studentId: undefined });
                                }}
                                placeholder="Nhập 8 chữ số MSSV"
                                keyboardType="numeric"
                                accessibilityInvalid={!!errors.studentId}
                            />
                            {errors.studentId && (
                                <Text style={styles.fieldErrorText}>❌ {errors.studentId}</Text>
                            )}
                        </View>

                        {/* TRƯỜNG 3: EMAIL */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>3. Email trường cấp *</Text>
                            <TextInput
                                ref={emailRef}
                                style={[styles.input, errors.email && styles.inputError]}
                                value={email}
                                onChangeText={(text) => {
                                    setEmail(text);
                                    if (errors.email) setErrors({ ...errors, email: undefined });
                                }}
                                placeholder="VD: nguyenvana@iuh.edu.vn"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                accessibilityInvalid={!!errors.email}
                            />
                            {errors.email && (
                                <Text style={styles.fieldErrorText}>❌ {errors.email}</Text>
                            )}
                        </View>

                        {/* TRƯỜNG 4: SỐ ĐIỆN THOẠI */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>4. Số điện thoại liên hệ *</Text>
                            <TextInput
                                ref={phoneRef}
                                style={[styles.input, errors.phone && styles.inputError]}
                                value={phone}
                                onChangeText={(text) => {
                                    setPhone(text);
                                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                                }}
                                placeholder="VD: 0901234567"
                                keyboardType="phone-pad"
                                accessibilityInvalid={!!errors.phone}
                            />
                            {errors.phone && (
                                <Text style={styles.fieldErrorText}>❌ {errors.phone}</Text>
                            )}
                        </View>

                        {/* TRƯỜNG 5: ĐỊA CHỈ */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>5. Địa chỉ thường trú</Text>
                            <TextInput
                                style={styles.input}
                                value={address}
                                onChangeText={setAddress}
                                placeholder="Nhập địa chỉ"
                            />
                        </View>

                        {/* TRƯỜNG 6: GHI CHÚ (TRƯỜNG CUỐI) */}
                        <View style={styles.inputGroup}>
                            <Text style={[styles.label, styles.targetLabel]}>
                                6. Ghi chú nguyện vọng / Minh chứng *
                            </Text>
                            <TextInput
                                ref={notesRef}
                                style={[styles.input, styles.textArea, errors.notes && styles.inputError]}
                                value={notes}
                                onChangeText={(text) => {
                                    setNotes(text);
                                    if (errors.notes) setErrors({ ...errors, notes: undefined });
                                }}
                                placeholder="Nhập ghi chú bổ sung..."
                                multiline
                                numberOfLines={3}
                                textAlignVertical="top"
                                accessibilityInvalid={!!errors.notes}
                            />
                            {errors.notes && (
                                <Text style={styles.fieldErrorText}>❌ {errors.notes}</Text>
                            )}
                        </View>

                        {/* NÚT SUBMIT */}
                        <Pressable
                            style={({ pressed }) => [styles.submitBtn, pressed && styles.submitBtnPressed]}
                            onPress={handleSubmit}
                            accessibilityRole="button"
                        >
                            <Text style={styles.submitBtnText}>LƯU THAY ĐỔI HỒ SƠ</Text>
                        </Pressable>
                    </View>
                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    scrollContainer: {
        flex: 1,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 80,
    },
    formCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: '#CBD5E1',
        gap: 14,
    },
    formTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: '#0F172A',
        textAlign: 'center',
        marginBottom: 4,
    },

    /* Actionable Error Summary Banner */
    errorSummaryBanner: {
        backgroundColor: '#FEF2F2',
        borderWidth: 1.5,
        borderColor: '#EF4444',
        borderRadius: 8,
        padding: 12,
        gap: 6,
    },
    errorSummaryTitle: {
        fontSize: 13,
        fontWeight: '700',
        color: '#991B1B',
    },
    actionableList: {
        gap: 4,
    },
    actionableLink: {
        fontSize: 12,
        color: '#DC2626',
        fontWeight: '600',
        textDecorationLine: 'underline',
    },

    /* Input Fields & Errors */
    inputGroup: {
        gap: 4,
    },
    label: {
        fontSize: 13,
        fontWeight: '700',
        color: '#334155',
    },
    targetLabel: {
        color: '#0284C7',
    },
    input: {
        borderWidth: 1.5,
        borderColor: '#CBD5E1',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 14,
        color: '#0F172A',
        backgroundColor: '#F8FAFC',
    },
    inputError: {
        borderColor: '#DC2626',
        backgroundColor: '#FEF2F2',
    },
    textArea: {
        minHeight: 80,
    },
    fieldErrorText: {
        fontSize: 12,
        color: '#DC2626',
        fontWeight: '600',
        marginTop: 2,
    },

    /* Submit Button */
    submitBtn: {
        backgroundColor: '#0284C7',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 8,
    },
    submitBtnPressed: {
        backgroundColor: '#0369A1',
    },
    submitBtnText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
});