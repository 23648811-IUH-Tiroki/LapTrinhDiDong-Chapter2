import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    ScrollView,
    FlatList,
    Pressable,
    Image,
    StyleSheet,
    ListRenderItem,
} from 'react-native';

// 1. Model dữ liệu thông báo có type chuẩn (Exercise 5)
export interface Announcement {
    id: string;
    title: string;
    summary: string;
    category: 'academic' | 'event' | 'service';
    publishedAt: string;
}

// 8 bản ghi mẫu theo yêu cầu Chapter 2
const INITIAL_ANNOUNCEMENTS: Announcement[] = [
    {
        id: 'ann-01',
        title: 'Thông báo về việc đóng học phí học kỳ 2 năm học 2025-2026',
        summary: 'Sinh viên hoàn thành nghĩa vụ học phí đúng hạn trước ngày 28/02 để duy trì danh sách lớp học phần.',
        category: 'service',
        publishedAt: '15/08/2026 - Phòng Đào Tạo',
    },
    {
        id: 'ann-02',
        title: 'Kế hoạch tổ chức đánh giá rèn luyện sinh viên',
        summary: 'Mở cổng nộp minh chứng hoạt động phong trào và chấm điểm rèn luyện trực tuyến.',
        category: 'academic',
        publishedAt: '12/08/2026 - Phòng CTSV',
    },
    {
        id: 'ann-03',
        title: 'Hội thảo Công nghệ Di động và Điện toán đám mây 2026',
        summary: 'Diễn đàn gặp gỡ chuyên gia công nghệ và phỏng vấn tuyển dụng thực tập trực tiếp.',
        category: 'event',
        publishedAt: '10/08/2026 - Khoa CNTT',
    },
    {
        id: 'ann-04',
        title: 'Lịch thi kết thúc học phần đợt 1 HK2',
        summary: 'Tra cứu phòng thi và danh sách số báo danh chi tiết trên hệ thống LMS.',
        category: 'academic',
        publishedAt: '08/08/2026 - Phòng Khảo thí',
    },
    {
        id: 'ann-05',
        title: 'Bảo trì nâng cấp hạ tầng mạng Wifi Campus',
        summary: 'Hệ thống mạng thư viện tạm gián đoạn vào lúc 23:00 ngày 18/08 để nâng cấp băng thông.',
        category: 'service',
        publishedAt: '05/08/2026 - Trung tâm Quản trị Mạng',
    },
    {
        id: 'ann-06',
        title: 'Ngày hội Hiến máu nhân đạo "Giọt hồng sẻ chia"',
        summary: 'Đoàn Thanh niên phát động chương trình hiến máu tình nguyện tại Nhà thi đấu đa năng.',
        category: 'event',
        publishedAt: '03/08/2026 - Đoàn Thanh niên',
    },
    {
        id: 'ann-07',
        title: 'Khảo sát chất lượng dịch vụ sinh viên học kỳ 1',
        summary: 'Tất cả sinh viên tham gia đánh giá để nâng cao chất lượng phòng học và giảng dạy.',
        category: 'academic',
        publishedAt: '01/08/2026 - Phòng Đảm bảo chất lượng',
    },
    {
        id: 'ann-08',
        title: 'Giải bóng đá Sinh viên SmartCampus Cup 2026',
        summary: 'Lễ khai mạc và lượt trận đầu tiên vòng bảng diễn ra vào sáng Chủ Nhật tuần này.',
        category: 'event',
        publishedAt: '28/07/2026 - CLB Thể thao',
    },
];

export default function WireframeScreen2() {
    const [query, setQuery] = useState('');
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // Lọc dữ liệu theo từ khoá tìm kiếm
    const filteredAnnouncements = INITIAL_ANNOUNCEMENTS.filter(item => {
        const searchTarget = `${item.title} ${item.summary} ${item.category}`.toLowerCase();
        return searchTarget.includes(query.trim().toLowerCase());
    });

    // Hợp đồng 1: Typed renderItem (Dòng thông báo độc lập)
    const renderAnnouncementItem: ListRenderItem<Announcement> = ({ item }) => (
        <Pressable
            style={({ pressed }) => [styles.newsItem, pressed && styles.newsItemPressed]}
            onPress={() => setSelectedId(id => (id === item.id ? null : item.id))}
            accessibilityRole="button"
            accessibilityLabel={`${item.title}, ngày đăng: ${item.publishedAt}`}
            accessibilityHint="Nhấn đúp để mở chi tiết thông báo"
        >
            <Text style={styles.newsTitleText}>{item.title}</Text>
            <Text style={styles.newsDateText}>{item.publishedAt}</Text>
            <Text style={styles.newsSummaryText} numberOfLines={2} ellipsizeMode="tail">
                {item.summary}
            </Text>
        </Pressable>
    );

    // Hợp đồng 2: ItemSeparatorComponent (Dải phân cách giữa các dòng)
    const renderSeparator = () => <View style={styles.listDivider} />;

    // Hợp đồng 3: ListFooterComponent (Chân bảng tin)
    const renderFooter = () => (
        <View style={styles.listFooter}>
            <Text style={styles.footerText}>— Bạn đã xem hết tất cả thông báo —</Text>
        </View>
    );

    // Hợp đồng 4: ListEmptyComponent (Trạng thái rỗng khi tìm kiếm không khớp)
    const renderEmpty = () => (
        <View style={styles.emptyContainer}>
            <Text style={{ fontSize: 28 }}>🔍</Text>
            <Text style={styles.emptyTitle}>Không tìm thấy thông báo</Text>
            <Text style={styles.emptySub}>
                Không có kết quả nào khớp với từ khóa "{query}".
            </Text>
            <Pressable style={styles.clearBtn} onPress={() => setQuery('')}>
                <Text style={styles.clearBtnText}>Xóa bộ lọc tìm kiếm</Text>
            </Pressable>
        </View>
    );

    // Hợp đồng 5: ListHeaderComponent (Toàn bộ phần nửa trên giao diện)
    const renderHeader = () => (
        <View style={styles.headerContentWrapper}>
            {/* 1. Header Info Bar */}
            <View style={styles.headerBox}>
                <View style={styles.userLines}>
                    <Text style={styles.userNameText}>Nguyễn Văn A</Text>
                    <Text style={styles.userRoleText}>Sinh viên</Text>
                </View>
                <Pressable
                    style={styles.avatarCircle}
                    accessibilityRole="button"
                    accessibilityLabel="Ảnh đại diện sinh viên">
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' }}
                        style={styles.avatarImage}
                        resizeMode="cover"
                    />
                </Pressable>
            </View>

            {/* 2. Search Box */}
            <View style={styles.searchBox}>
                <Text style={{ fontSize: 13, marginRight: 6 }}>🔍</Text>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Tra cứu thông báo, dịch vụ..."
                    placeholderTextColor="#64748b"
                    value={query}
                    onChangeText={setQuery}
                    returnKeyType="search"
                />
                {query.length > 0 && (
                    <Pressable onPress={() => setQuery('')} hitSlop={8}>
                        <Text style={{ color: '#94A3B8', fontSize: 14, fontWeight: 'bold' }}>✕</Text>
                    </Pressable>
                )}
            </View>

            {/* 3. Horizontal ScrollView: Lịch học hôm nay (Image Resilience) */}
            <View style={styles.sectionWrap}>
                <View style={styles.sectionHead}>
                    <Text style={styles.sectionTitle}>Lịch học hôm nay</Text>
                    <Pressable>
                        <Text style={styles.headLink}>Xem TKB →</Text>
                    </Pressable>
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.horizontalScrollContent}>

                    <Pressable style={styles.courseCard}>
                        <View style={styles.courseCardTop}>
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=160' }}
                                style={styles.courseThumb}
                                resizeMode="cover"
                                accessibilityLabel="Ảnh đại diện môn Lập trình di động"
                            />
                            <View style={styles.courseMetaCol}>
                                <Text style={styles.timeTagAlert}>• TIẾT 1-3 (SẮP BẮT ĐẦU)</Text>
                                <Text style={styles.courseName} numberOfLines={2}>
                                    Lập trình di động
                                </Text>
                                <Text style={styles.roomTag}>Phòng: B1.02</Text>
                            </View>
                        </View>
                    </Pressable>

                    <Pressable style={styles.courseCard}>
                        <View style={styles.courseCardTop}>
                            <View style={styles.courseThumbFallback} accessibilityRole="none">
                                <Text style={{ fontSize: 18 }}>📚</Text>
                            </View>
                            <View style={styles.courseMetaCol}>
                                <Text style={styles.timeTagNormal}>Tiết 7-9</Text>
                                <Text style={styles.courseName} numberOfLines={2}>
                                    Cơ sở dữ liệu
                                </Text>
                                <Text style={styles.roomTag}>Phòng: X12.04</Text>
                            </View>
                        </View>
                    </Pressable>
                </ScrollView>
            </View>

            {/* 4. Quick Actions Grid */}
            <View style={styles.sectionWrap}>
                <View style={styles.sectionHead}>
                    <Text style={styles.sectionTitle}>Chức năng trực tuyến</Text>
                </View>

                <View style={styles.gridContainer}>
                    <Pressable style={({ pressed }) => [styles.gridBtn, pressed && styles.gridBtnPressed]}>
                        <View style={styles.gridIcon} />
                        <Text style={styles.gridLabel}>Tạo đơn</Text>
                    </Pressable>

                    <Pressable style={({ pressed }) => [styles.gridBtn, pressed && styles.gridBtnPressed]}>
                        <View style={styles.gridIcon} />
                        <Text style={styles.gridLabel}>Công nợ</Text>
                    </Pressable>

                    <Pressable style={({ pressed }) => [styles.gridBtn, pressed && styles.gridBtnPressed]}>
                        <View style={styles.gridIcon} />
                        <Text style={styles.gridLabel}>Kết quả HT</Text>
                    </Pressable>

                    <Pressable style={({ pressed }) => [styles.gridBtn, pressed && styles.gridBtnPressed]}>
                        <View style={styles.gridIcon} />
                        <Text style={styles.gridLabel}>Điểm RL</Text>
                    </Pressable>
                </View>
            </View>

            {/* Tiêu đề mục thông báo trước khi FlatList render các dòng */}
            <View style={[styles.sectionHead, { marginTop: 6 }]}>
                <Text style={styles.sectionTitle}>Thông báo mới nhất</Text>
                <Text style={styles.countBadge}>
                    {filteredAnnouncements.length}/{INITIAL_ANNOUNCEMENTS.length} tin
                </Text>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            {/* 6. TOÀN BỘ MÀN HÌNH ĐƯỢC ĐIỀU KHIỂN BẰNG FLATLIST ẢO HOÁ */}
            <FlatList
                data={filteredAnnouncements}
                keyExtractor={item => item.id} // Hợp đồng 6: Stable Server ID
                renderItem={renderAnnouncementItem}
                ItemSeparatorComponent={renderSeparator}
                ListHeaderComponent={renderHeader}
                ListFooterComponent={filteredAnnouncements.length > 0 ? renderFooter : null}
                ListEmptyComponent={renderEmpty}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.listContentContainer}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    listContentContainer: {
        paddingHorizontal: 14,
        paddingVertical: 14,
    },
    headerContentWrapper: {
        gap: 16,
        marginBottom: 10,
    },

    /* 1. Header */
    headerBox: {
        borderWidth: 1,
        borderColor: '#94A3B8',
        borderStyle: 'dashed',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    userLines: {
        flex: 1,
        gap: 2,
        marginRight: 10,
    },
    userNameText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#0F172A',
    },
    userRoleText: {
        fontSize: 11,
        color: '#64748B',
    },
    avatarCircle: {
        width: 42,
        height: 42,
        borderRadius: 21,
        overflow: 'hidden',
        backgroundColor: '#F1F5F9',
        borderWidth: 1,
        borderColor: '#CBD5E1',
    },
    avatarImage: {
        width: '100%',
        height: '100%',
    },

    /* 2. Search Box */
    searchBox: {
        borderWidth: 1,
        borderColor: '#94A3B8',
        borderStyle: 'dashed',
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 10,
        minHeight: 42,
        flexDirection: 'row',
        alignItems: 'center',
    },
    searchInput: {
        flex: 1,
        fontSize: 12,
        color: '#0F172A',
        paddingVertical: 4,
    },

    /* Section Structure */
    sectionWrap: {
        flexDirection: 'column',
        gap: 6,
    },
    sectionHead: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '700',
        color: '#0F172A',
    },
    headLink: {
        fontSize: 11,
        color: '#64748B',
    },
    countBadge: {
        fontSize: 11,
        color: '#0284C7',
        fontWeight: '600',
    },

    /* 3. Horizontal ScrollView Courses */
    horizontalScrollContent: {
        flexDirection: 'row',
        gap: 8,
        borderWidth: 1,
        borderColor: '#94A3B8',
        borderStyle: 'dashed',
        borderRadius: 10,
        padding: 8,
        backgroundColor: '#FFFFFF',
    },
    courseCard: {
        width: 185,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        padding: 8,
    },
    courseCardTop: {
        flexDirection: 'row',
        gap: 8,
        alignItems: 'center',
    },
    courseThumb: {
        width: 46,
        height: 46,
        borderRadius: 6,
        backgroundColor: '#CBD5E1',
    },
    courseThumbFallback: {
        width: 46,
        height: 46,
        borderRadius: 6,
        backgroundColor: '#E2E8F0',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#CBD5E1',
    },
    courseMetaCol: {
        flex: 1,
        gap: 2,
    },
    timeTagAlert: {
        fontSize: 9,
        fontWeight: '700',
        color: '#EF4444',
    },
    timeTagNormal: {
        fontSize: 9,
        fontWeight: '600',
        color: '#475569',
    },
    courseName: {
        fontSize: 11,
        fontWeight: '600',
        color: '#334155',
    },
    roomTag: {
        fontSize: 9,
        color: '#64748B',
    },

    /* 4. Quick Actions Grid */
    gridContainer: {
        borderWidth: 1,
        borderColor: '#94A3B8',
        borderStyle: 'dashed',
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 6,
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 6,
        backgroundColor: '#FFFFFF',
    },
    gridBtn: {
        flex: 1,
        minHeight: 58,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 6,
        backgroundColor: '#F8FAFC',
        paddingVertical: 6,
        paddingHorizontal: 2,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
    },
    gridBtnPressed: {
        backgroundColor: '#E2E8F0',
    },
    gridIcon: {
        width: 18,
        height: 18,
        backgroundColor: '#CBD5E1',
        borderRadius: 4,
    },
    gridLabel: {
        fontSize: 9.5,
        fontWeight: '600',
        color: '#334155',
        textAlign: 'center',
    },

    /* 5. FlatList Items */
    newsItem: {
        padding: 10,
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        gap: 4,
    },
    newsItemPressed: {
        backgroundColor: '#F1F5F9',
    },
    newsTitleText: {
        fontSize: 12.5,
        fontWeight: '700',
        color: '#1E293B',
        lineHeight: 17,
    },
    newsDateText: {
        fontSize: 9.5,
        color: '#64748B',
        fontWeight: '500',
    },
    newsSummaryText: {
        fontSize: 11.5,
        color: '#475569',
        lineHeight: 16,
    },
    listDivider: {
        height: 8,
    },
    listFooter: {
        paddingVertical: 14,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 11,
        color: '#94A3B8',
        fontStyle: 'italic',
    },

    /* Empty State */
    emptyContainer: {
        padding: 24,
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginTop: 6,
    },
    emptyTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#0F172A',
    },
    emptySub: {
        fontSize: 11,
        color: '#64748B',
        textAlign: 'center',
    },
    clearBtn: {
        marginTop: 6,
        backgroundColor: '#0284C7',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    clearBtnText: {
        color: '#FFFFFF',
        fontSize: 11,
        fontWeight: '600',
    },
});