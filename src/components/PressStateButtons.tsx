import React from 'react';
import {
    Pressable,
    Text,
    View,
    ActivityIndicator,
    StyleSheet,
    PressableProps,
} from 'react-native';

interface AppButtonProps {
    label: string;
    onPress: () => void;
    disabled?: boolean;
    loading?: boolean;
    accessibilityHint?: string;
}

// 1. PRIMARY BUTTON
export function PrimaryButton({
    label,
    onPress,
    disabled = false,
    loading = false,
    accessibilityHint,
}: AppButtonProps) {
    const isBlocked = disabled || loading;

    return (
        <Pressable
            onPress={onPress}
            disabled={isBlocked}
            style={({ pressed }) => [
                styles.baseButton,
                styles.primaryButton,
                pressed && !isBlocked && styles.primaryPressed,
                isBlocked && styles.disabledButton,
            ]}
            accessibilityRole="button"
            accessibilityState={{ disabled: isBlocked, busy: loading }}
            accessibilityHint={accessibilityHint}
        >
            {loading ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
                <Text style={styles.primaryText}>{label}</Text>
            )}
        </Pressable>
    );
}

// 2. SECONDARY BUTTON
export function SecondaryButton({
    label,
    onPress,
    disabled = false,
    loading = false,
    accessibilityHint,
}: AppButtonProps) {
    const isBlocked = disabled || loading;

    return (
        <Pressable
            onPress={onPress}
            disabled={isBlocked}
            style={({ pressed }) => [
                styles.baseButton,
                styles.secondaryButton,
                pressed && !isBlocked && styles.secondaryPressed,
                isBlocked && styles.disabledButton,
            ]}
            accessibilityRole="button"
            accessibilityState={{ disabled: isBlocked, busy: loading }}
            accessibilityHint={accessibilityHint}
        >
            {loading ? (
                <ActivityIndicator size="small" color="#0284C7" />
            ) : (
                <Text style={styles.secondaryText}>{label}</Text>
            )}
        </Pressable>
    );
}

// 3. ICON BUTTON (Đạt chuẩn Target 48x48dp)
interface IconButtonProps {
    icon: string;
    onPress: () => void;
    disabled?: boolean;
    loading?: boolean;
    accessibilityLabel: string;
}

export function IconButton({
    icon,
    onPress,
    disabled = false,
    loading = false,
    accessibilityLabel,
}: IconButtonProps) {
    const isBlocked = disabled || loading;

    return (
        <Pressable
            onPress={onPress}
            disabled={isBlocked}
            hitSlop={6}
            style={({ pressed }) => [
                styles.iconButton,
                pressed && !isBlocked && styles.iconButtonPressed,
                isBlocked && styles.disabledButton,
            ]}
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel}
            accessibilityState={{ disabled: isBlocked, busy: loading }}
        >
            {loading ? (
                <ActivityIndicator size="small" color="#0F172A" />
            ) : (
                <Text style={styles.iconGlyph}>{icon}</Text>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    baseButton: {
        minHeight: 48,
        minWidth: 48,
        borderRadius: 8,
        paddingHorizontal: 18,
        paddingVertical: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    primaryButton: {
        backgroundColor: '#0284C7',
    },
    primaryPressed: {
        backgroundColor: '#0369A1',
        transform: [{ scale: 0.98 }],
    },
    primaryText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
    secondaryButton: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: '#0284C7',
    },
    secondaryPressed: {
        backgroundColor: 'rgba(2, 132, 199, 0.08)',
    },
    secondaryText: {
        color: '#0284C7',
        fontSize: 14,
        fontWeight: '700',
    },
    iconButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#CBD5E1',
    },
    iconButtonPressed: {
        backgroundColor: '#E2E8F0',
    },
    iconGlyph: {
        fontSize: 18,
        color: '#0F172A',
    },
    disabledButton: {
        opacity: 0.45,
    },
});

// Thêm component này để làm màn hình test cho index.tsx
export default function PressStateButtons() {
    const [loading, setLoading] = React.useState(false);

    return (
        <View style={{ padding: 16, gap: 14 }}>
            <Text style={{ fontSize: 16, fontWeight: '800', textAlign: 'center', marginBottom: 8 }}>
                EXERCISE 4: PRESS-STATE SYSTEM
            </Text>

            {/* 1. Primary Button States */}
            <View style={{ gap: 8 }}>
                <Text style={{ fontWeight: '700', fontSize: 12, color: '#64748B' }}>1. PRIMARY BUTTON</Text>
                <PrimaryButton label="Đăng ký môn học (Normal)" onPress={() => { }} />
                <PrimaryButton label="Hết hạn đăng ký (Disabled)" disabled onPress={() => { }} />
            </View>

            {/* 2. Secondary Button States */}
            <View style={{ gap: 8 }}>
                <Text style={{ fontWeight: '700', fontSize: 12, color: '#64748B' }}>2. SECONDARY BUTTON</Text>
                <SecondaryButton label="Xem chi tiết (Normal)" onPress={() => { }} />
                <SecondaryButton label="Đã đóng (Disabled)" disabled onPress={() => { }} />
            </View>

            {/* 3. Icon Button & Async Loading */}
            <View style={{ gap: 8 }}>
                <Text style={{ fontWeight: '700', fontSize: 12, color: '#64748B' }}>3. ICON BUTTON & LOADING</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
                    <IconButton icon="🔍" accessibilityLabel="Tìm kiếm" onPress={() => { }} />
                    <IconButton icon="🗑️" disabled accessibilityLabel="Xoá" onPress={() => { }} />
                    <IconButton icon="🔄" loading accessibilityLabel="Đang tải" onPress={() => { }} />
                </View>

                <PrimaryButton
                    label={loading ? 'Đang xử lý...' : 'Bấm thử nghiệm Loading (2s)'}
                    loading={loading}
                    onPress={() => {
                        setLoading(true);
                        setTimeout(() => setLoading(false), 2000);
                    }}
                />
            </View>
        </View>
    );
}