import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    Pressable,
    Image,
    StyleSheet,
    useWindowDimensions,
} from 'react-native';

interface CourseItem {
    id: string;
    code: string;
    title: string;
    room: string;
    instructor: string;
    credits: number;
    imageUrl: string;
}

const SAMPLE_COURSES: CourseItem[] = [
    {
        id: 'c1',
        code: 'SE401',
        title: 'Lập trình ứng dụng di động nâng cao',
        room: 'B1.02',
        instructor: 'ThS. Nguyễn Văn A',
        credits: 3,
        imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300',
    },
    {
        id: 'c2',
        code: 'CS302',
        title: 'Kiến trúc hệ thống phần mềm phân tán',
        room: 'X12.04',
        instructor: 'TS. Trần Thị B',
        credits: 4,
        imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=300',
    },
    {
        id: 'c3',
        code: 'DB201',
        title: 'Quản trị cơ sở dữ liệu quy mô lớn',
        room: 'A3.01',
        instructor: 'ThS. Lê Hoàng C',
        credits: 3,
        imageUrl: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=300',
    },
];

export default function ResponsiveCardLab() {
    const { width: windowWidth } = useWindowDimensions();
    // Giả lập kích thước màn hình để test
    const [simulatedWidth, setSimulatedWidth] = useState<number | null>(null);

    const activeWidth = simulatedWidth ?? windowWidth;
    const isCompact = activeWidth < 360; // Màn hình hẹp
    const isWide = activeWidth >= 600;   // Màn hình ngang / Tablet

    return (
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <Text accessibilityRole="header" style={styles.title}>
                EXERCISE 7: RESPONSIVE CARD LAB
            </Text>

            {/* Thanh điều khiển kiểm thử kích thước */}
            <View style={styles.controllerBox}>
                <Text style={styles.controllerLabel}>
                    Kích thước hiện tại: <Text style={{ fontWeight: 'bold' }}>{Math.round(activeWidth)} dp</Text>
                </Text>
                <View style={styles.btnRow}>
                    <Pressable
                        style={[styles.testBtn, activeWidth === 320 && styles.testBtnActive]}
                        onPress={() => setSimulatedWidth(320)}
                    >
                        <Text style={styles.btnText}>320dp (Narrow)</Text>
                    </Pressable>
                    <Pressable
                        style={[styles.testBtn, activeWidth === 375 && styles.testBtnActive]}
                        onPress={() => setSimulatedWidth(375)}
                    >
                        <Text style={styles.btnText}>375dp (Standard)</Text>
                    </Pressable>
                    <Pressable
                        style={[styles.testBtn, activeWidth === 650 && styles.testBtnActive]}
                        onPress={() => setSimulatedWidth(650)}
                    >
                        <Text style={styles.btnText}>650dp (Wide/Tablet)</Text>
                    </Pressable>
                    <Pressable
                        style={[styles.testBtn, simulatedWidth === null && styles.testBtnActive]}
                        onPress={() => setSimulatedWidth(null)}
                    >
                        <Text style={styles.btnText}>Mặc định thiết bị</Text>
                    </Pressable>
                </View>
            </View>

            {/* Container áp dụng chiều rộng giả lập */}
            <View style={[styles.canvasWrapper, { width: activeWidth > windowWidth ? '100%' : activeWidth }]}>
                <View style={[styles.cardsContainer, isWide && styles.cardsContainerWide]}>
                    {SAMPLE_COURSES.map((course) => (
                        <View
                            key={course.id}
                            style={[
                                styles.responsiveCard,
                                isCompact && styles.cardCompact,
                                isWide && styles.cardWide,
                            ]}
                        >
                            {/* Ảnh Thumbnail thích ứng */}
                            <Image
                                source={{ uri: course.imageUrl }}
                                style={[
                                    styles.cardImage,
                                    isCompact && styles.cardImageCompact,
                                    isWide && styles.cardImageWide,
                                ]}
                                resizeMode="cover"
                            />

                            {/* Thân thẻ nội dung */}
                            <View style={styles.cardContent}>
                                <View style={styles.badgeRow}>
                                    <View style={styles.codeBadge}>
                                        <Text style={styles.codeBadgeText}>{course.code}</Text>
                                    </View>
                                    <Text style={styles.creditText}>{course.credits} Tín chỉ</Text>
                                </View>

                                <Text style={[styles.courseTitle, isCompact && styles.courseTitleCompact]} numberOfLines={2}>
                                    {course.title}
                                </Text>

                                <View style={styles.metaRow}>
                                    <Text style={styles.metaText}>📍 {course.room}</Text>
                                    <Text style={styles.metaText}>👤 {course.instructor}</Text>
                                </View>

                                <Pressable
                                    style={({ pressed }) => [styles.actionButton, pressed && styles.actionButtonPressed]}
                                    accessibilityRole="button"
                                >
                                    <Text style={styles.actionButtonText}>Xem chi tiết</Text>
                                </Pressable>
                            </View>
                        </View>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scrollContainer: {
        padding: 16,
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
    },
    title: {
        fontSize: 16,
        fontWeight: '800',
        color: '#0F172A',
        marginBottom: 12,
        textAlign: 'center',
    },
    controllerBox: {
        width: '100%',
        backgroundColor: '#E2E8F0',
        padding: 10,
        borderRadius: 8,
        marginBottom: 16,
        gap: 8,
    },
    controllerLabel: {
        fontSize: 12,
        color: '#334155',
    },
    btnRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
    },
    testBtn: {
        backgroundColor: '#64748B',
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 6,
    },
    testBtnActive: {
        backgroundColor: '#0284C7',
    },
    btnText: {
        color: '#FFFFFF',
        fontSize: 11,
        fontWeight: '700',
    },
    canvasWrapper: {
        alignSelf: 'center',
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: '#94A3B8',
        borderRadius: 12,
        padding: 8,
        backgroundColor: '#FFFFFF',
    },
    cardsContainer: {
        flexDirection: 'column',
        gap: 12,
    },
    cardsContainerWide: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },

    /* Bố cục Responsive của từng Card */
    responsiveCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#CBD5E1',
        overflow: 'hidden',
        flexDirection: 'row',
    },
    cardCompact: {
        flexDirection: 'column', // Màn hẹp chuyển sang xếp dọc
    },
    cardWide: {
        flex: 1,
        minWidth: 280,
        flexDirection: 'column', // Trên tablet chia làm lưới card dọc đa cột
    },

    /* Ảnh */
    cardImage: {
        width: 110,
        height: '100%',
        minHeight: 110,
    },
    cardImageCompact: {
        width: '100%',
        height: 120,
    },
    cardImageWide: {
        width: '100%',
        height: 130,
    },

    /* Thân Card */
    cardContent: {
        flex: 1,
        padding: 10,
        gap: 6,
        justifyContent: 'space-between',
    },
    badgeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    codeBadge: {
        backgroundColor: '#E0F2FE',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    codeBadgeText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#0369A1',
    },
    creditText: {
        fontSize: 10,
        color: '#64748B',
        fontWeight: '600',
    },
    courseTitle: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1E293B',
        lineHeight: 18,
    },
    courseTitleCompact: {
        fontSize: 12,
    },
    metaRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    metaText: {
        fontSize: 10.5,
        color: '#64748B',
    },
    actionButton: {
        backgroundColor: '#0284C7',
        minHeight: 36,
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 4,
    },
    actionButtonPressed: {
        backgroundColor: '#0369A1',
    },
    actionButtonText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
    },
});