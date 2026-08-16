import React, { useState } from 'react';
import {
    SafeAreaView,
    View,
    Text,
    TextInput,
    ScrollView,
    FlatList,
    Pressable,
    StyleSheet,
    Image,
    StatusBar,
} from 'react-native';

// Bộ dữ liệu Stress Test đa ngôn ngữ (Tiếng Việt, Tiếng Tây Ban Nha, Tiếng Nhật)
const TRANSLATIONS = {
    vi: {
        userName: 'Nguyễn Văn A',
        userRole: 'Sinh viên',
        searchPlaceholder: '🔍 Tra cứu thông báo, dịch vụ...',
        scheduleTitle: 'Lịch học hôm nay',
        viewSchedule: 'Xem TKB →',
        period1: '• TIẾT 1-3 (SẮP BẮT ĐẦU)',
        course1: 'Lập trình di động',
        room1: 'Phòng: B1.02',
        period2: 'Tiết 7-9',
        course2: 'Cơ sở dữ liệu',
        room2: 'Phòng: X12.04',
        quickActionsTitle: 'Chức năng trực tuyến',
        actionCreate: 'Tạo đơn',
        actionDebt: 'Công nợ',
        actionResult: 'Kết quả HT',
        actionScore: 'Điểm RL',
        newsTitle: 'Thông báo mới nhất',
        news1Title: 'Thông báo về việc đóng học phí học kỳ 2 năm học 2025-2026',
        news1Date: '15/08/2026 - Phòng Đào Tạo',
        news2Title: 'Kế hoạch tổ chức đánh giá rèn luyện sinh viên',
        news2Date: '12/08/2026 - Phòng CTSV',
    },
    es: {
        userName: 'Juan Carlos de la Cruz',
        userRole: 'Estudiante Universitario',
        searchPlaceholder: '🔍 Buscar avisos, trámites y servicios en línea...',
        scheduleTitle: 'Horario de clases para el día de hoy',
        viewSchedule: 'Ver calendario completo →',
        period1: '• SESIÓN 1-3 (EMPIEZA PRONTO)',
        course1: 'Desarrollo de Aplicaciones Móviles',
        room1: 'Aula: B1.02',
        period2: 'Sesión 7-9',
        course2: 'Sistemas de Bases de Datos Distribuidas',
        room2: 'Aula: X12.04',
        quickActionsTitle: 'Servicios y trámites en línea',
        actionCreate: 'Nueva solicitud',
        actionDebt: 'Estado de cuenta',
        actionResult: 'Calificaciones',
        actionScore: 'Puntuación conductual',
        newsTitle: 'Últimas notificaciones y avisos oficiales',
        news1Title: 'Aviso importante sobre el pago de matrícula y aranceles semestrales',
        news1Date: '15/08/2026 - Oficina de Asuntos Académicos',
        news2Title: 'Plan de evaluación de conducta y participación estudiantil',
        news2Date: '12/08/2026 - Dirección de Bienestar Estudiantil',
    },
    ja: {
        userName: '山田 太郎（学生番号：20260101）',
        userRole: '情報工学部 2年生',
        searchPlaceholder: '🔍 お知らせ、各種申請、オンラインサービスを検索...',
        scheduleTitle: '本日の授業スケジュール・講義一覧',
        viewSchedule: '時間割詳細を確認 →',
        period1: '• 1〜3限（まもなく講義開始）',
        course1: 'モバイルアプリケーション開発論',
        room1: '教室: B1.02教室',
        period2: '7〜9限',
        course2: 'データベース管理システム特論',
        room2: '教室: X12.04教室',
        quickActionsTitle: 'オンライン各種手続き・機能',
        actionCreate: '申請書作成',
        actionDebt: '学費納入状況',
        actionResult: '成績照会結果',
        actionScore: '活動実績評価点',
        newsTitle: '最新のお知らせ・重要なお知らせ一覧',
        news1Title: '2026年度第2セメスター授業料納入に関する重要なお知らせ',
        news1Date: '2026年8月15日 - 教務課',
        news2Title: '学生生活における行動規範評価およびガイダンスの実施について',
        news2Date: '2026年8月12日 - 学生支援センター',
    },
};

type LangType = 'vi' | 'es' | 'ja';

interface NewsItem {
    id: string;
    title: string;
    date: string;
}

export default function WireframeScreen() {
    const [lang, setLang] = useState<LangType>('vi');
    const [isLargeFont, setIsLargeFont] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const t = TRANSLATIONS[lang];
    const fontScale = isLargeFont ? 1.25 : 1.0;

    const newsData: NewsItem[] = [
        { id: '1', title: t.news1Title, date: t.news1Date },
        { id: '2', title: t.news2Title, date: t.news2Date },
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

            {/* STRESS TEST CONTROLLER */}
            <View style={styles.testController}>
                <View style={styles.buttonGroup}>
                    <Pressable
                        style={[styles.testBtn, lang === 'vi' && styles.testBtnActive]}
                        onPress={() => setLang('vi')}>
                        <Text style={styles.testBtnText}>VN</Text>
                    </Pressable>
                    <Pressable
                        style={[styles.testBtn, lang === 'es' && styles.testBtnActive]}
                        onPress={() => setLang('es')}>
                        <Text style={styles.testBtnText}>ES (Dài)</Text>
                    </Pressable>
                    <Pressable
                        style={[styles.testBtn, lang === 'ja' && styles.testBtnActive]}
                        onPress={() => setLang('ja')}>
                        <Text style={styles.testBtnText}>JA (Nhật)</Text>
                    </Pressable>
                    <Pressable
                        style={[styles.testBtn, isLargeFont && styles.testBtnActiveAlert]}
                        onPress={() => setIsLargeFont(!isLargeFont)}>
                        <Text style={styles.testBtnText}>{isLargeFont ? 'Font: Lớn' : 'Font: Chuẩn'}</Text>
                    </Pressable>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

                {/* 1. Header: <View> (Row) */}
                <View style={styles.headerBox}>
                    <View style={styles.userLines}>
                        <Text style={[styles.userNameText, { fontSize: 14 * fontScale }]} numberOfLines={1}>
                            {t.userName}
                        </Text>
                        <Text style={[styles.userRoleText, { fontSize: 11 * fontScale }]}>
                            {t.userRole}
                        </Text>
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

                {/* 2. Search Box: BẮT BUỘC <TextInput> in <View> */}
                <View style={styles.searchBox}>
                    <TextInput
                        style={[styles.searchInput, { fontSize: 12 * fontScale }]}
                        placeholder={t.searchPlaceholder}
                        placeholderTextColor="#64748b"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

                {/* 3. Horizontal ScrollView: Lịch học hôm nay (Đã tích hợp Image Resilience) */}
                <View style={styles.sectionWrap}>
                    <View style={styles.sectionHead}>
                        <Text style={[styles.sectionTitle, { fontSize: 13 * fontScale }]}>{t.scheduleTitle}</Text>
                        <Pressable>
                            <Text style={[styles.headLink, { fontSize: 11 * fontScale }]}>{t.viewSchedule}</Text>
                        </Pressable>
                    </View>

                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.horizontalScrollContent}>

                        {/* Thẻ 1: Ảnh Remote tải thành công */}
                        <Pressable style={styles.courseCard}>
                            <View style={styles.courseCardTop}>
                                <Image
                                    source={{ uri: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=160' }}
                                    style={styles.courseThumb}
                                    resizeMode="cover"
                                    accessibilityLabel="Ảnh đại diện môn Lập trình di động"
                                />
                                <View style={styles.courseMetaCol}>
                                    <Text style={[styles.timeTagAlert, { fontSize: 9.5 * fontScale }]}>{t.period1}</Text>
                                    <Text style={[styles.courseName, { fontSize: 11 * fontScale }]} numberOfLines={2}>
                                        {t.course1}
                                    </Text>
                                    <Text style={[styles.roomTag, { fontSize: 9.5 * fontScale }]}>{t.room1}</Text>
                                </View>
                            </View>
                        </Pressable>

                        {/* Thẻ 2: Ảnh chết link / Lỗi 404 -> Fallback UI an toàn */}
                        <Pressable style={styles.courseCard}>
                            <View style={styles.courseCardTop}>
                                {/* Khung Fallback khi ảnh lỗi hoặc không có ảnh */}
                                <View style={styles.courseThumbFallback} accessibilityRole="none">
                                    <Text style={{ fontSize: 18 }}>📚</Text>
                                </View>
                                <View style={styles.courseMetaCol}>
                                    <Text style={[styles.timeTagNormal, { fontSize: 9.5 * fontScale }]}>{t.period2}</Text>
                                    <Text style={[styles.courseName, { fontSize: 11 * fontScale }]} numberOfLines={2}>
                                        {t.course2}
                                    </Text>
                                    <Text style={[styles.roomTag, { fontSize: 9.5 * fontScale }]}>{t.room2}</Text>
                                </View>
                            </View>
                        </Pressable>

                    </ScrollView>
                </View>

                {/* 4. Grid Container: Nút đại diện BẮT BUỘC <Pressable> */}
                <View style={styles.sectionWrap}>
                    <View style={styles.sectionHead}>
                        <Text style={[styles.sectionTitle, { fontSize: 13 * fontScale }]}>{t.quickActionsTitle}</Text>
                    </View>

                    <View style={styles.gridContainer}>
                        {/* Action 1: Nút đại diện tương tác bắt buộc Pressable */}
                        <Pressable
                            style={({ pressed }) => [styles.gridBtn, pressed && styles.gridBtnPressed]}
                            accessibilityRole="button">
                            <View style={styles.gridIcon} />
                            <Text style={[styles.gridLabel, { fontSize: 9.5 * fontScale }]}>
                                {t.actionCreate}
                            </Text>
                        </Pressable>

                        {/* Action 2 */}
                        <Pressable style={styles.gridBtn}>
                            <View style={styles.gridIcon} />
                            <Text style={[styles.gridLabel, { fontSize: 9.5 * fontScale }]}>
                                {t.actionDebt}
                            </Text>
                        </Pressable>

                        {/* Action 3 */}
                        <Pressable style={styles.gridBtn}>
                            <View style={styles.gridIcon} />
                            <Text style={[styles.gridLabel, { fontSize: 9.5 * fontScale }]}>
                                {t.actionResult}
                            </Text>
                        </Pressable>

                        {/* Action 4 */}
                        <Pressable style={styles.gridBtn}>
                            <View style={styles.gridIcon} />
                            <Text style={[styles.gridLabel, { fontSize: 9.5 * fontScale }]}>
                                {t.actionScore}
                            </Text>
                        </Pressable>
                    </View>
                </View>

                {/* 5. FlatList & Section Head: Tiêu đề BẮT BUỘC <Text> & List <FlatList> */}
                <View style={styles.sectionWrap}>
                    <View style={styles.sectionHead}>
                        <Text style={[styles.sectionTitle, { fontSize: 13 * fontScale }]}>
                            {t.newsTitle}
                        </Text>
                    </View>

                    <View style={styles.listWrapper}>
                        <FlatList
                            data={newsData}
                            keyExtractor={(item) => item.id}
                            scrollEnabled={false}
                            renderItem={({ item, index }) => (
                                <View style={[styles.listItem, index === newsData.length - 1 && styles.lastListItem]}>
                                    <Text style={[styles.newsTitleText, { fontSize: 11 * fontScale }]}>
                                        {item.title}
                                    </Text>
                                    <Text style={[styles.newsDateText, { fontSize: 9 * fontScale }]}>
                                        {item.date}
                                    </Text>
                                </View>
                            )}
                        />
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

    courseCardTop: {
        flexDirection: 'row',
        gap: 8,
        alignItems: 'center',
    },
    courseThumb: {
        width: 48,
        height: 48,
        borderRadius: 6,
        backgroundColor: '#cbd5e1',
    },
    courseThumbFallback: {
        width: 48,
        height: 48,
        borderRadius: 6,
        backgroundColor: '#e2e8f0',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#cbd5e1',
    },
    courseMetaCol: {
        flex: 1,
        gap: 2,
    },
    avatarCircle: {
        width: 42,
        height: 42,
        borderRadius: 21, // 42 / 2 = 21 để tạo hình tròn hoàn hảo
        overflow: 'hidden', // Cắt góc ảnh theo hình tròn
        backgroundColor: '#f1f5f9',
        borderWidth: 1,
        borderColor: '#cbd5e1',
    },
    avatarImage: {
        width: '100%',
        height: '100%',
    },

    safeArea: {
        flex: 1,
        backgroundColor: '#ffffff',
    },
    container: {
        paddingHorizontal: 14,
        paddingVertical: 18,
        gap: 18,
    },

    /* Stress Test Controller */
    testController: {
        backgroundColor: '#f1f5f9',
        padding: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#cbd5e1',
    },
    buttonGroup: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 4,
    },
    testBtn: {
        paddingVertical: 6,
        paddingHorizontal: 8,
        borderRadius: 6,
        backgroundColor: '#64748b',
        flex: 1,
        alignItems: 'center',
    },
    testBtnActive: {
        backgroundColor: '#0284c7',
    },
    testBtnActiveAlert: {
        backgroundColor: '#dc2626',
    },
    testBtnText: {
        color: '#ffffff',
        fontSize: 10,
        fontWeight: '700',
    },

    /* 1. Header Box */
    headerBox: {
        borderWidth: 1,
        borderColor: '#94a3b8',
        borderStyle: 'dashed',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    userLines: {
        flex: 1,
        gap: 4,
        marginRight: 10,
    },
    userNameText: {
        fontWeight: '700',
        color: '#0f172a',
    },
    userRoleText: {
        color: '#64748b',
    },

    avatarText: {
        fontWeight: '700',
        color: '#475569',
    },

    /* 2. Search Box */
    searchBox: {
        borderWidth: 1,
        borderColor: '#94a3b8',
        borderStyle: 'dashed',
        borderRadius: 8,
        backgroundColor: '#f8fafc',
        paddingHorizontal: 10,
        minHeight: 40,
        justifyContent: 'center',
    },
    searchInput: {
        paddingVertical: 4,
        color: '#0f172a',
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
        fontWeight: '700',
        color: '#0f172a',
        flex: 1,
    },
    headLink: {
        color: '#64748b',
        marginLeft: 8,
    },

    /* 3. Horizontal ScrollView */
    horizontalScrollContent: {
        flexDirection: 'row',
        gap: 8,
        borderWidth: 1,
        borderColor: '#94a3b8',
        borderStyle: 'dashed',
        borderRadius: 10,
        padding: 8,
    },
    courseCard: {
        width: 175,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 8,
        backgroundColor: '#ffffff',
        padding: 8,
        flexDirection: 'column',
        gap: 5,
        justifyContent: 'space-between',
    },
    timeTagAlert: {
        fontWeight: '700',
        color: '#ef4444',
    },
    timeTagNormal: {
        fontWeight: '600',
        color: '#475569',
    },
    courseName: {
        fontWeight: '600',
        color: '#334155',
    },
    roomTag: {
        color: '#64748b',
    },

    /* 4. Grid Container */
    gridContainer: {
        borderWidth: 1,
        borderColor: '#94a3b8',
        borderStyle: 'dashed',
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 6,
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 6,
    },
    gridBtn: {
        flex: 1,
        minHeight: 65,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 6,
        backgroundColor: '#ffffff',
        paddingVertical: 8,
        paddingHorizontal: 2,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
    },
    gridBtnPressed: {
        backgroundColor: '#f1f5f9',
        opacity: 0.8,
    },
    gridIcon: {
        width: 18,
        height: 18,
        backgroundColor: '#cbd5e1',
        borderRadius: 4,
    },
    gridLabel: {
        fontWeight: '600',
        color: '#334155',
        textAlign: 'center',
        flexWrap: 'wrap',
    },

    /* 5. FlatList Container */
    listWrapper: {
        borderWidth: 1,
        borderColor: '#94a3b8',
        borderStyle: 'dashed',
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 8,
    },
    listItem: {
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
        borderStyle: 'dashed',
        gap: 4,
    },
    lastListItem: {
        borderBottomWidth: 0,
    },
    newsTitleText: {
        fontWeight: '500',
        color: '#334155',
        lineHeight: 16,
    },
    newsDateText: {
        color: '#94a3b8',
    },
});