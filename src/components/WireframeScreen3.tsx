import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    ScrollView,
    SectionList,
    Pressable,
    Image,
    StyleSheet,
    SectionListRenderItem,
} from 'react-native';

// 1. Model dữ liệu thông báo
export interface Announcement {
    id: string;
    title: string;
    summary: string;
    category: 'academic' | 'event' | 'service';
    publishedAt: string;
}

// Model cho từng Section
export interface AnnouncementSection {
    title: string;
    data: Announcement[];
}

// 2. Dữ liệu phân nhóm theo Today, This Week, Earlier
const SECTIONED_ANNOUNCEMENTS: AnnouncementSection[] = [
    {
        title: 'Hôm nay (Today) — 5 thông báo mới',
        data: [
            {
                id: 'ann-01',
                title: 'Thông báo về việc đóng học phí học kỳ 2 năm học 2025-2026',
                summary: 'Sinh viên hoàn thành nghĩa vụ học phí đúng hạn trước ngày 28/02 để duy trì danh sách lớp.',
                category: 'service',
                publishedAt: '09:30 - Phòng Đào Tạo',
            },
            {
                id: 'ann-02',
                title: 'Kế hoạch tổ chức đánh giá rèn luyện sinh viên đợt 1',
                summary: 'Mở cổng nộp minh chứng hoạt động phong trào và chấm điểm rèn luyện trực tuyến.',
                category: 'academic',
                publishedAt: '08:15 - Phòng CTSV',
            },
            {
                id: 'ann-02b',
                title: 'Khẩn: Thay đổi phòng học môn Kiến trúc máy tính',
                summary: 'Lớp học phần chiều nay dời từ phòng B1.02 sang hội trường E4 do bảo trì máy chiếu.',
                category: 'academic',
                publishedAt: '07:45 - Khoa CNTT',
            },
            {
                id: 'ann-02c',
                title: 'Nhận thẻ sinh viên tích hợp thẻ ngân hàng đợt 2',
                summary: 'Sinh viên mang theo CCCD bản gốc đến bàn hỗ trợ sảnh nhà A để kích hoạt thẻ.',
                category: 'service',
                publishedAt: '07:15 - Phòng Công tác sinh viên',
            },
            {
                id: 'ann-02d',
                title: 'Cảnh báo lừa đảo mạo danh nhà trường đóng tiền giáo trình',
                summary: 'Nhà trường chỉ thu phí qua cổng thanh toán chính thức trên cổng thông tin sinh viên.',
                category: 'service',
                publishedAt: '06:50 - Ban Giám hiệu',
            },
        ],
    },
    {
        title: 'Tuần này (This Week) — 6 thông báo',
        data: [
            {
                id: 'ann-03',
                title: 'Hội thảo Công nghệ Di động và Điện toán đám mây 2026',
                summary: 'Diễn đàn gặp gỡ chuyên gia công nghệ và phỏng vấn tuyển dụng thực tập trực tiếp.',
                category: 'event',
                publishedAt: '14/08/2026 - Khoa CNTT',
            },
            {
                id: 'ann-04',
                title: 'Lịch thi kết thúc học phần đợt 1 HK2',
                summary: 'Tra cứu phòng thi và danh sách số báo danh chi tiết trên hệ thống LMS.',
                category: 'academic',
                publishedAt: '12/08/2026 - Phòng Khảo thí',
            },
            {
                id: 'ann-04b',
                title: 'Đăng ký xét học bổng khuyến khích học tập kỳ 1',
                summary: 'Hạn cuối nộp bảng điểm và giấy khen cấp khoa trước 17:00 ngày 20/08.',
                category: 'academic',
                publishedAt: '11/08/2026 - Phòng CTSV',
            },
            {
                id: 'ann-04c',
                title: 'Mở lớp kỹ năng mềm: Giao tiếp & Thuyết trình chuyên nghiệp',
                summary: 'Được tính 5 điểm rèn luyện khi tham gia đầy đủ 3 buổi học tại hội trường.',
                category: 'event',
                publishedAt: '10/08/2026 - Trung tâm Kỹ năng',
            },
            {
                id: 'ann-04d',
                title: 'Khảo sát ý kiến người học về chất lượng phục vụ thư viện',
                summary: 'Sinh viên hoàn thành phiếu khảo sát online để nhận 2 lượt mượn sách ưu tiên.',
                category: 'service',
                publishedAt: '09/08/2026 - Thư viện Trung tâm',
            },
            {
                id: 'ann-04e',
                title: 'Phát động cuộc thi Lập trình sinh viên Smart Hackathon 2026',
                summary: 'Tổng giải thưởng lên đến 50 triệu đồng kèm cơ hội thực tập tại doanh nghiệp đối tác.',
                category: 'event',
                publishedAt: '08/08/2026 - CLB Học thuật CNTT',
            },
        ],
    },
    {
        title: 'Trước đó (Earlier) — Lưu trữ',
        data: [
            {
                id: 'ann-05',
                title: 'Bảo trì nâng cấp hạ tầng mạng Wifi Campus',
                summary: 'Hệ thống mạng thư viện tạm gián đoạn để nâng cấp băng thông máy chủ.',
                category: 'service',
                publishedAt: '05/08/2026 - Trung tâm QTM',
            },
            {
                id: 'ann-06',
                title: 'Ngày hội Hiến máu nhân đạo "Giọt hồng sẻ chia"',
                summary: 'Đoàn Thanh niên phát động chương trình hiến máu tình nguyện tại Nhà thi đấu.',
                category: 'event',
                publishedAt: '01/08/2026 - Đoàn Thanh niên',
            },
            {
                id: 'ann-07',
                title: 'Thông báo xét tốt nghiệp đợt tháng 6/2026',
                summary: 'Sinh viên khóa cũ kiểm tra chuẩn đầu ra ngoại ngữ và tin học trên trang cá nhân.',
                category: 'academic',
                publishedAt: '25/07/2026 - Phòng Đào tạo',
            },
            {
                id: 'ann-08',
                title: 'Đăng ký tham gia câu lạc bộ Thể thao và Văn nghệ',
                summary: 'Tuyển thành viên mới cho các đội tuyển bóng rổ, cầu lông và văn nghệ xung kích.',
                category: 'event',
                publishedAt: '20/07/2026 - Đoàn Hội',
            },
        ],
    },
];

export default function WireframeScreen3() {
    const [query, setQuery] = useState('');
    const [isSticky, setIsSticky] = useState(false); // Nút toggle kiểm thử Sticky Header

    // Lọc dữ liệu theo Search Query cho từng Section
    const filteredSections = SECTIONED_ANNOUNCEMENTS.map(section => ({
        ...section,
        data: section.data.filter(item => {
            const searchTarget = `${item.title} ${item.summary} ${item.category}`.toLowerCase();
            return searchTarget.includes(query.trim().toLowerCase());
        }),
    })).filter(section => section.data.length > 0);

    // Render từng dòng Item
    const renderItem: SectionListRenderItem<Announcement, AnnouncementSection> = ({ item }) => (
        <Pressable
            style={({ pressed }) => [styles.newsItem, pressed && styles.newsItemPressed]}
            accessibilityRole="button"
            accessibilityLabel={`${item.title}, thời gian: ${item.publishedAt}`}
        >
            <Text style={styles.newsTitleText}>{item.title}</Text>
            <Text style={styles.newsDateText}>{item.publishedAt}</Text>
            <Text style={styles.newsSummaryText} numberOfLines={2}>
                {item.summary}
            </Text>
        </Pressable>
    );

    // Render Header của từng Section (Today / This Week / Earlier)
    const renderSectionHeader = ({ section: { title } }: { section: AnnouncementSection }) => (
        <View style={styles.sectionHeaderWrap}>
            <Text accessibilityRole="header" style={styles.sectionHeaderText}>
                📌 {title}
            </Text>
        </View>
    );

    // Render Phần đầu Dashboard (HeaderComponent)
    const renderHeader = () => (
        <View style={styles.headerContentWrapper}>
            {/* Nút Toggle Sticky Header để phục vụ trả lời đề bài */}
            <View style={styles.toggleStickyRow}>
                <Text style={styles.toggleStickyLabel}>
                    Sticky Header: <Text style={{ fontWeight: 'bold' }}>{isSticky ? 'BẬT' : 'TẮT'}</Text>
                </Text>
                <Pressable
                    style={[styles.toggleStickyBtn, isSticky && styles.toggleStickyBtnActive]}
                    onPress={() => setIsSticky(!isSticky)}
                >
                    <Text style={styles.toggleStickyBtnText}>
                        {isSticky ? 'Tắt Sticky' : 'Bật Thử Sticky'}
                    </Text>
                </Pressable>
            </View>

            {/* 1. Header Info Bar */}
            <View style={styles.headerBox}>
                <View style={styles.userLines}>
                    <Text style={styles.userNameText}>Nguyễn Văn A</Text>
                    <Text style={styles.userRoleText}>Sinh viên</Text>
                </View>
                <View style={styles.avatarCircle}>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' }}
                        style={styles.avatarImage}
                        resizeMode="cover"
                    />
                </View>
            </View>

            {/* 2. Search Box */}
            <View style={styles.searchBox}>
                <Text style={{ fontSize: 13, marginRight: 6 }}>🔍</Text>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Tra cứu thông báo theo nhóm..."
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

            {/* 3. Lịch học hôm nay */}
            <View style={styles.sectionWrap}>
                <View style={styles.sectionHead}>
                    <Text style={styles.sectionTitle}>Lịch học hôm nay</Text>
                    <Text style={styles.headLink}>Xem TKB →</Text>
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.horizontalScrollContent}
                >
                    <View style={styles.courseCard}>
                        <View style={styles.courseCardTop}>
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=160' }}
                                style={styles.courseThumb}
                                resizeMode="cover"
                            />
                            <View style={styles.courseMetaCol}>
                                <Text style={styles.timeTagAlert}>• TIẾT 1-3</Text>
                                <Text style={styles.courseName} numberOfLines={2}>Lập trình di động</Text>
                                <Text style={styles.roomTag}>Phòng: B1.02</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.courseCard}>
                        <View style={styles.courseCardTop}>
                            <View style={styles.courseThumbFallback}>
                                <Text style={{ fontSize: 18 }}>📚</Text>
                            </View>
                            <View style={styles.courseMetaCol}>
                                <Text style={styles.timeTagNormal}>Tiết 7-9</Text>
                                <Text style={styles.courseName} numberOfLines={2}>Cơ sở dữ liệu</Text>
                                <Text style={styles.roomTag}>Phòng: X12.04</Text>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </View>

            {/* 4. Grid Chức năng */}
            <View style={styles.sectionWrap}>
                <View style={styles.sectionHead}>
                    <Text style={styles.sectionTitle}>Chức năng trực tuyến</Text>
                </View>

                <View style={styles.gridContainer}>
                    <View style={styles.gridBtn}>
                        <View style={styles.gridIcon} />
                        <Text style={styles.gridLabel}>Tạo đơn</Text>
                    </View>
                    <View style={styles.gridBtn}>
                        <View style={styles.gridIcon} />
                        <Text style={styles.gridLabel}>Công nợ</Text>
                    </View>
                    <View style={styles.gridBtn}>
                        <View style={styles.gridIcon} />
                        <Text style={styles.gridLabel}>Kết quả HT</Text>
                    </View>
                    <View style={styles.gridBtn}>
                        <View style={styles.gridIcon} />
                        <Text style={styles.gridLabel}>Điểm RL</Text>
                    </View>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            {/* SECTIONLIST QUẢN LÝ DỮ LIỆU PHÂN NHÓM */}
            <SectionList
                sections={filteredSections}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                renderSectionHeader={renderSectionHeader}
                ItemSeparatorComponent={() => <View style={styles.listDivider} />}
                ListHeaderComponent={renderHeader}
                ListFooterComponent={() => (
                    <View style={styles.listFooter}>
                        <Text style={styles.footerText}>— Bạn đã xem hết tất cả thông báo —</Text>
                    </View>
                )}
                ListEmptyComponent={() => (
                    <View style={styles.emptyContainer}>
                        <Text style={{ fontSize: 24 }}>🔍</Text>
                        <Text style={styles.emptyTitle}>Không có thông báo nào</Text>
                    </View>
                )}
                stickySectionHeadersEnabled={isSticky} // Cấu hình dính header theo state kiểm thử
                contentContainerStyle={styles.listContentContainer}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8FAFC' },
    listContentContainer: { paddingHorizontal: 14, paddingVertical: 14 },
    headerContentWrapper: { gap: 14, marginBottom: 10 },

    /* Toggle Sticky Controller */
    toggleStickyRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#E2E8F0',
        padding: 8,
        borderRadius: 8,
    },
    toggleStickyLabel: { fontSize: 12, color: '#334155' },
    toggleStickyBtn: { backgroundColor: '#64748B', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 6 },
    toggleStickyBtnActive: { backgroundColor: '#0284C7' },
    toggleStickyBtnText: { color: '#FFF', fontSize: 11, fontWeight: '700' },

    /* Header Box */
    headerBox: {
        borderWidth: 1,
        borderColor: '#94A3B8',
        borderStyle: 'dashed',
        borderRadius: 10,
        padding: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    userLines: { flex: 1, gap: 2 },
    userNameText: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
    userRoleText: { fontSize: 11, color: '#64748B' },
    avatarCircle: { width: 42, height: 42, borderRadius: 21, overflow: 'hidden', backgroundColor: '#F1F5F9' },
    avatarImage: { width: '100%', height: '100%' },

    /* Search */
    searchBox: {
        borderWidth: 1,
        borderColor: '#94A3B8',
        borderStyle: 'dashed',
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 10,
        minHeight: 40,
        flexDirection: 'row',
        alignItems: 'center',
    },
    searchInput: { flex: 1, fontSize: 12, color: '#0F172A', paddingVertical: 4 },

    /* Section Structure */
    sectionWrap: { gap: 6 },
    sectionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    sectionTitle: { fontSize: 13, fontWeight: '700', color: '#0F172A' },
    headLink: { fontSize: 11, color: '#64748B' },

    /* Horizontal Scroll */
    horizontalScrollContent: { flexDirection: 'row', gap: 8, borderWidth: 1, borderColor: '#94A3B8', borderStyle: 'dashed', borderRadius: 10, padding: 8, backgroundColor: '#FFFFFF' },
    courseCard: { width: 185, borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 8, backgroundColor: '#FFFFFF', padding: 8 },
    courseCardTop: { flexDirection: 'row', gap: 8, alignItems: 'center' },
    courseThumb: { width: 46, height: 46, borderRadius: 6, backgroundColor: '#CBD5E1' },
    courseThumbFallback: { width: 46, height: 46, borderRadius: 6, backgroundColor: '#E2E8F0', justifyContent: 'center', alignItems: 'center' },
    courseMetaCol: { flex: 1, gap: 2 },
    timeTagAlert: { fontSize: 9, fontWeight: '700', color: '#EF4444' },
    timeTagNormal: { fontSize: 9, fontWeight: '600', color: '#475569' },
    courseName: { fontSize: 11, fontWeight: '600', color: '#334155' },
    roomTag: { fontSize: 9, color: '#64748B' },

    /* Grid */
    gridContainer: { borderWidth: 1, borderColor: '#94A3B8', borderStyle: 'dashed', borderRadius: 10, padding: 8, flexDirection: 'row', justifyContent: 'space-between', gap: 6, backgroundColor: '#FFFFFF' },
    gridBtn: { flex: 1, minHeight: 56, borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 6, backgroundColor: '#F8FAFC', padding: 4, alignItems: 'center', justifyContent: 'center', gap: 4 },
    gridIcon: { width: 18, height: 18, backgroundColor: '#CBD5E1', borderRadius: 4 },
    gridLabel: { fontSize: 9.5, fontWeight: '600', color: '#334155' },

    /* Section Header của từng nhóm (Today, This Week, Earlier) */
    sectionHeaderWrap: {
        // backgroundColor: '#F1F5F9',
        backgroundColor: '#E2E8F0', // Nền đặc để che nội dung cuộn bên dưới
        paddingVertical: 6,
        paddingHorizontal: 8,
        borderRadius: 6,
        marginVertical: 4,
        borderLeftWidth: 3,
        borderLeftColor: '#0284C7',
        // zIndex: 10, // Đảm bảo nổi lên trên
    },
    sectionHeaderText: {
        fontSize: 12,
        fontWeight: '800',
        color: '#0F172A',
    },

    /* Items */
    newsItem: { padding: 10, backgroundColor: '#FFFFFF', borderRadius: 8, borderWidth: 1, borderColor: '#E2E8F0', gap: 4 },
    newsItemPressed: { backgroundColor: '#F1F5F9' },
    newsTitleText: { fontSize: 12.5, fontWeight: '700', color: '#1E293B' },
    newsDateText: { fontSize: 9.5, color: '#64748B', fontWeight: '500' },
    newsSummaryText: { fontSize: 11.5, color: '#475569' },
    listDivider: { height: 6 },
    listFooter: { paddingVertical: 14, alignItems: 'center' },
    footerText: { fontSize: 11, color: '#94A3B8', fontStyle: 'italic' },
    emptyContainer: { padding: 20, alignItems: 'center', backgroundColor: '#FFF', borderRadius: 8 },
    emptyTitle: { fontSize: 13, fontWeight: '600', color: '#64748B', marginTop: 4 },
});