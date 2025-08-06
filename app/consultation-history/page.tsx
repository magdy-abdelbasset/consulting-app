'use client';
import { useState, useEffect } from 'react';

interface ConsultationRecord {
    id: number;
    consultantName: string;
    consultantAvatar: string;
    specialty: string;
    date: string;
    time: string;
    type: 'written' | 'voice';
    status: 'completed' | 'cancelled';
    price: string;
    description: string;
    bookingDate: string;
    consultantId: number;
    duration?: number; // in minutes
    rating?: number; // 1-5 stars
    review?: string;
    tags?: string[];
    summary?: string;
    followUpNeeded?: boolean;
    attachments?: string[];
    outcome?: 'resolved' | 'partial' | 'referred' | 'ongoing';
}

// Sample consultation history data - in a real app this would come from an API
const consultationHistory: ConsultationRecord[] = [
    {
        id: 1,
        consultantName: 'د. أحمد محمد',
        consultantAvatar: 'أ',
        specialty: 'استشاري قانوني',
        date: '2024-01-15',
        time: '2:00 م',
        type: 'voice',
        status: 'completed',
        price: '200',
        description: 'استشارة حول عقد عمل جديد وشروط التوظيف',
        bookingDate: '2024-01-10',
        consultantId: 1,
        duration: 45,
        rating: 5,
        review: 'استشارة ممتازة، المستشار كان واضحاً ومفيداً جداً',
        tags: ['عقود', 'توظيف', 'قانون عمل'],
        summary:
            'تم مراجعة عقد العمل وتوضيح جميع البنود المهمة. نصح بتعديل بعض الشروط قبل التوقيع.',
        followUpNeeded: false,
        outcome: 'resolved',
        attachments: ['عقد_العمل.pdf'],
    },
    {
        id: 2,
        consultantName: 'د. فاطمة علي',
        consultantAvatar: 'ف',
        specialty: 'استشارية طبية',
        date: '2024-01-12',
        time: '10:30 ص',
        type: 'written',
        status: 'completed',
        price: '120',
        description: 'استشارة حول أعراض مرضية وخطة العلاج',
        bookingDate: '2024-01-08',
        consultantId: 2,
        duration: 30,
        rating: 4,
        review: 'مفيدة جداً، لكن كنت أحتاج لمزيد من التفاصيل',
        tags: ['طب عام', 'أعراض', 'تشخيص'],
        summary: 'تم تقييم الأعراض وإعطاء توصيات أولية. نصح بإجراء فحوصات إضافية.',
        followUpNeeded: true,
        outcome: 'partial',
        attachments: ['تقرير_طبي.pdf', 'نتائج_التحاليل.jpg'],
    },
    {
        id: 3,
        consultantName: 'م. سارة أحمد',
        consultantAvatar: 'س',
        specialty: 'استشارية تقنية',
        date: '2024-01-08',
        time: '3:00 م',
        type: 'written',
        status: 'completed',
        price: '80',
        description: 'استشارة حول تطوير تطبيق موبايل وأفضل التقنيات',
        bookingDate: '2024-01-03',
        consultantId: 3,
        duration: 60,
        rating: 5,
        review: 'ممتازة! حصلت على خطة واضحة للمشروع',
        tags: ['تطوير', 'موبايل', 'تقنية'],
        summary: 'تم وضع خطة شاملة لتطوير التطبيق مع اختيار التقنيات المناسبة.',
        followUpNeeded: false,
        outcome: 'resolved',
        attachments: ['خطة_المشروع.docx'],
    },
    {
        id: 4,
        consultantName: 'د. محمد حسن',
        consultantAvatar: 'م',
        specialty: 'استشاري مالي',
        date: '2024-01-05',
        time: '4:00 م',
        type: 'voice',
        status: 'completed',
        price: '220',
        description: 'استشارة حول الاستثمار في الأسهم وإدارة المحفظة',
        bookingDate: '2024-01-01',
        consultantId: 4,
        duration: 50,
        rating: 4,
        review: 'مفيدة، لكن أحتاج لمتابعة دورية',
        tags: ['استثمار', 'أسهم', 'محفظة مالية'],
        summary: 'تم وضع استراتيجية استثمار متوازنة مع توزيع المخاطر.',
        followUpNeeded: true,
        outcome: 'ongoing',
        attachments: ['تحليل_المحفظة.xlsx'],
    },
    {
        id: 5,
        consultantName: 'د. أحمد محمد',
        consultantAvatar: 'أ',
        specialty: 'استشاري قانوني',
        date: '2023-12-28',
        time: '11:00 ص',
        type: 'written',
        status: 'cancelled',
        price: '100',
        description: 'استشارة حول قضية إيجار',
        bookingDate: '2023-12-25',
        consultantId: 1,
        tags: ['إيجار', 'عقارات'],
        summary: 'تم إلغاء الاستشارة من قبل العميل',
        outcome: 'referred',
    },
    {
        id: 6,
        consultantName: 'د. ليلى سالم',
        consultantAvatar: 'ل',
        specialty: 'استشارية نفسية',
        date: '2023-12-20',
        time: '6:00 م',
        type: 'voice',
        status: 'completed',
        price: '180',
        description: 'استشارة حول إدارة التوتر والضغط النفسي',
        bookingDate: '2023-12-15',
        consultantId: 5,
        duration: 40,
        rating: 5,
        review: 'ممتازة جداً، ساعدتني كثيراً في فهم نفسي',
        tags: ['نفسية', 'توتر', 'ضغط نفسي'],
        summary: 'تم تعلم تقنيات إدارة التوتر وخطة للتحسن النفسي.',
        followUpNeeded: true,
        outcome: 'resolved',
        attachments: ['تمارين_الاسترخاء.pdf'],
    },
];

export default function ConsultationHistoryPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSpecialty, setSelectedSpecialty] = useState('all');
    const [selectedType, setSelectedType] = useState('all');
    const [selectedOutcome, setSelectedOutcome] = useState('all');
    const [selectedConsultation, setSelectedConsultation] = useState<ConsultationRecord | null>(
        null,
    );
    const [showDetails, setShowDetails] = useState(false);
    const [sortBy, setSortBy] = useState<'date' | 'rating' | 'price'>('date');
    const [showStats, setShowStats] = useState(false);

    // Filter and sort consultations
    const filteredConsultations = consultationHistory
        .filter((consultation) => {
            const matchesSearch =
                consultation.consultantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                consultation.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                consultation.tags?.some((tag) =>
                    tag.toLowerCase().includes(searchTerm.toLowerCase()),
                );

            const matchesSpecialty =
                selectedSpecialty === 'all' || consultation.specialty.includes(selectedSpecialty);
            const matchesType = selectedType === 'all' || consultation.type === selectedType;
            const matchesOutcome =
                selectedOutcome === 'all' || consultation.outcome === selectedOutcome;

            return matchesSearch && matchesSpecialty && matchesType && matchesOutcome;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case 'date':
                    return new Date(b.date).getTime() - new Date(a.date).getTime();
                case 'rating':
                    return (b.rating || 0) - (a.rating || 0);
                case 'price':
                    return parseInt(b.price) - parseInt(a.price);
                default:
                    return 0;
            }
        });

    // Calculate statistics
    const stats = {
        total: consultationHistory.filter((c) => c.status === 'completed').length,
        totalSpent: consultationHistory
            .filter((c) => c.status === 'completed')
            .reduce((sum, c) => sum + parseInt(c.price), 0),
        averageRating:
            consultationHistory
                .filter((c) => c.rating)
                .reduce((sum, c) => sum + (c.rating || 0), 0) /
            consultationHistory.filter((c) => c.rating).length,
        totalDuration: consultationHistory
            .filter((c) => c.duration)
            .reduce((sum, c) => sum + (c.duration || 0), 0),
        followUpNeeded: consultationHistory.filter((c) => c.followUpNeeded).length,
        bySpecialty: consultationHistory.reduce(
            (acc, c) => {
                if (c.status === 'completed') {
                    acc[c.specialty] = (acc[c.specialty] || 0) + 1;
                }
                return acc;
            },
            {} as Record<string, number>,
        ),
    };

    const getOutcomeColor = (outcome: string) => {
        switch (outcome) {
            case 'resolved':
                return 'bg-green-100 text-green-700 border-green-200';
            case 'partial':
                return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'ongoing':
                return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'referred':
                return 'bg-purple-100 text-purple-700 border-purple-200';
            default:
                return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    const getOutcomeText = (outcome: string) => {
        switch (outcome) {
            case 'resolved':
                return 'تم الحل';
            case 'partial':
                return 'حل جزئي';
            case 'ongoing':
                return 'مستمر';
            case 'referred':
                return 'محول';
            default:
                return outcome;
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('ar-SA', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, i) => (
            <span
                key={i}
                className={i < rating ? 'text-yellow-500' : 'text-gray-300'}
                data-oid="3rl_m:y"
            >
                ⭐
            </span>
        ));
    };

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="0:ifii0"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="i.4czk8"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="187--lb"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="xn8ahm2"
                    >
                        <span data-oid="8-jzfdw">9:41</span>
                        <div className="flex gap-1" data-oid="iihvgv:">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="vp1vgpo"
                            ></div>
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="j2h:-k4"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="4vk6ecj"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white"
                        data-oid="57.n6aa"
                    >
                        <div className="flex items-center justify-between" data-oid="qbtmydx">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="pj2yr8u"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="c:k3ggo"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="nqjervx"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="14ydalc">
                                سجل الاستشارات
                            </h1>
                            <button
                                onClick={() => setShowStats(!showStats)}
                                className="text-white"
                                data-oid="p9goifr"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="jw_:oia"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                        data-oid=":7ppff_"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-purple-100 text-sm mt-1" data-oid="nylc1ew">
                            تاريخ جميع استشاراتك المكتملة
                        </p>
                    </div>

                    {/* Statistics Panel */}
                    {showStats && (
                        <div
                            className="px-6 py-4 bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-indigo-100"
                            data-oid="is-4hyy"
                        >
                            <div className="grid grid-cols-2 gap-3 text-center" data-oid="w5g9ubh">
                                <div
                                    className="bg-white rounded-lg p-3 shadow-sm"
                                    data-oid="3by.tv8"
                                >
                                    <div
                                        className="text-lg font-bold text-indigo-600"
                                        data-oid="0zdo4h3"
                                    >
                                        {stats.total}
                                    </div>
                                    <div className="text-xs text-gray-600" data-oid="_jt.g.7">
                                        استشارة مكتملة
                                    </div>
                                </div>
                                <div
                                    className="bg-white rounded-lg p-3 shadow-sm"
                                    data-oid="l7w_3gl"
                                >
                                    <div
                                        className="text-lg font-bold text-green-600"
                                        data-oid="j12p5-3"
                                    >
                                        {stats.totalSpent}
                                    </div>
                                    <div className="text-xs text-gray-600" data-oid="k.4eb6g">
                                        ريال مُنفق
                                    </div>
                                </div>
                                <div
                                    className="bg-white rounded-lg p-3 shadow-sm"
                                    data-oid="lgsgrot"
                                >
                                    <div
                                        className="text-lg font-bold text-yellow-600"
                                        data-oid="nlb4y2z"
                                    >
                                        {stats.averageRating.toFixed(1)}
                                    </div>
                                    <div className="text-xs text-gray-600" data-oid=":i_-jt2">
                                        متوسط التقييم
                                    </div>
                                </div>
                                <div
                                    className="bg-white rounded-lg p-3 shadow-sm"
                                    data-oid="brzm4em"
                                >
                                    <div
                                        className="text-lg font-bold text-blue-600"
                                        data-oid="u.5sd6h"
                                    >
                                        {Math.round(stats.totalDuration / 60)}
                                    </div>
                                    <div className="text-xs text-gray-600" data-oid="ycfk6kq">
                                        ساعة استشارة
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Search and Filters */}
                    <div className="px-6 py-4 bg-white border-b border-gray-200" data-oid="gbbw-e7">
                        {/* Search Bar */}
                        <div className="relative mb-3" data-oid="kxwf0gz">
                            <input
                                type="text"
                                placeholder="ابحث في الاستشارات..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full p-2 pr-8 border border-gray-200 rounded-lg bg-gray-50 text-right text-sm"
                                data-oid="oa6j1ii"
                            />

                            <svg
                                className="w-4 h-4 absolute right-2.5 top-2.5 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                data-oid=".ej--t2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    data-oid="gg8yckt"
                                />
                            </svg>
                        </div>

                        {/* Filters */}
                        <div className="flex gap-2 mb-3" data-oid="izaxlza">
                            <select
                                value={selectedSpecialty}
                                onChange={(e) => setSelectedSpecialty(e.target.value)}
                                className="flex-1 p-2 border border-gray-200 rounded-lg text-sm"
                                data-oid="wv72j_j"
                            >
                                <option value="all" data-oid="ezapeqt">
                                    جميع التخصصات
                                </option>
                                <option value="قانوني" data-oid="u9h-nw8">
                                    قانوني
                                </option>
                                <option value="طبية" data-oid=".q9ksor">
                                    طبية
                                </option>
                                <option value="تقنية" data-oid="h0cua7_">
                                    تقنية
                                </option>
                                <option value="مالي" data-oid="3bn4t6.">
                                    مالي
                                </option>
                                <option value="نفسية" data-oid=":mxu-96">
                                    نفسية
                                </option>
                            </select>
                            <select
                                value={selectedType}
                                onChange={(e) => setSelectedType(e.target.value)}
                                className="flex-1 p-2 border border-gray-200 rounded-lg text-sm"
                                data-oid="b1btbev"
                            >
                                <option value="all" data-oid="h8vg.m8">
                                    جميع الأنواع
                                </option>
                                <option value="voice" data-oid="zl1fbev">
                                    صوتية
                                </option>
                                <option value="written" data-oid="l-.vwvl">
                                    كتابية
                                </option>
                            </select>
                        </div>

                        <div className="flex gap-2" data-oid="6m_oo-z">
                            <select
                                value={selectedOutcome}
                                onChange={(e) => setSelectedOutcome(e.target.value)}
                                className="flex-1 p-2 border border-gray-200 rounded-lg text-sm"
                                data-oid="kchp9.m"
                            >
                                <option value="all" data-oid="d4zu0bt">
                                    جميع النتائج
                                </option>
                                <option value="resolved" data-oid="kgxsxrc">
                                    تم الحل
                                </option>
                                <option value="partial" data-oid="jk775ve">
                                    حل جزئي
                                </option>
                                <option value="ongoing" data-oid="uu1wq55">
                                    مستمر
                                </option>
                                <option value="referred" data-oid="vm_.s5i">
                                    محول
                                </option>
                            </select>
                            <select
                                value={sortBy}
                                onChange={(e) =>
                                    setSortBy(e.target.value as 'date' | 'rating' | 'price')
                                }
                                className="flex-1 p-2 border border-gray-200 rounded-lg text-sm"
                                data-oid="9a47c6r"
                            >
                                <option value="date" data-oid="uw0xr70">
                                    ترتيب بالتاريخ
                                </option>
                                <option value="rating" data-oid="9kqcm.m">
                                    ترتيب بالتقييم
                                </option>
                                <option value="price" data-oid="u6_9p9d">
                                    ترتيب بالسعر
                                </option>
                            </select>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="ente2ls">
                        {!showDetails ? (
                            <div className="p-6" data-oid="q2bql1n">
                                {filteredConsultations.length === 0 ? (
                                    <div className="text-center py-12" data-oid="t2qi1h4">
                                        <div className="text-6xl mb-4" data-oid="n59yjdw">
                                            📋
                                        </div>
                                        <h3
                                            className="text-lg font-bold text-gray-800 mb-2"
                                            data-oid="x2ns4ke"
                                        >
                                            لا توجد استشارات مطابقة
                                        </h3>
                                        <p
                                            className="text-gray-500 text-sm mb-6"
                                            data-oid=".mo5d5u"
                                        >
                                            جرب تغيير معايير البحث أو المرشحات
                                        </p>
                                        <button
                                            onClick={() => {
                                                setSearchTerm('');
                                                setSelectedSpecialty('all');
                                                setSelectedType('all');
                                                setSelectedOutcome('all');
                                            }}
                                            className="bg-purple-600 text-white px-6 py-3 rounded-xl font-bold"
                                            data-oid="b_cicw2"
                                        >
                                            مسح المرشحات
                                        </button>
                                    </div>
                                ) : (
                                    <div className="space-y-4" data-oid="_r16pot">
                                        {filteredConsultations.map((consultation) => (
                                            <div
                                                key={consultation.id}
                                                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
                                                onClick={() => {
                                                    setSelectedConsultation(consultation);
                                                    setShowDetails(true);
                                                }}
                                                data-oid="mvmn8qf"
                                            >
                                                {/* Header */}
                                                <div
                                                    className="flex items-center justify-between mb-3"
                                                    data-oid="k:mg7p9"
                                                >
                                                    <div
                                                        className="flex items-center gap-2"
                                                        data-oid="m07ref_"
                                                    >
                                                        {consultation.outcome && (
                                                            <span
                                                                className={`px-2 py-1 rounded-full text-xs font-medium border ${getOutcomeColor(consultation.outcome)}`}
                                                                data-oid="8u3p5:q"
                                                            >
                                                                {getOutcomeText(
                                                                    consultation.outcome,
                                                                )}
                                                            </span>
                                                        )}
                                                        {consultation.followUpNeeded && (
                                                            <span
                                                                className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium"
                                                                data-oid="kicihqq"
                                                            >
                                                                متابعة مطلوبة
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="text-right" data-oid="ibkfqj2">
                                                        <h3
                                                            className="font-bold text-gray-800 text-sm"
                                                            data-oid="ro9lsnq"
                                                        >
                                                            {consultation.consultantName}
                                                        </h3>
                                                        <p
                                                            className="text-xs text-blue-600"
                                                            data-oid="nl8hfy5"
                                                        >
                                                            {consultation.specialty}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Content */}
                                                <div className="space-y-2 mb-3" data-oid="orlwt1g">
                                                    <div
                                                        className="flex items-center justify-between text-sm"
                                                        data-oid="a5wrd6f"
                                                    >
                                                        <span
                                                            className="text-gray-600"
                                                            data-oid="rn3eihk"
                                                        >
                                                            {formatDate(consultation.date)}
                                                        </span>
                                                        <span
                                                            className="text-gray-500"
                                                            data-oid=":6mtx95"
                                                        >
                                                            📅 التاريخ:
                                                        </span>
                                                    </div>
                                                    <div
                                                        className="flex items-center justify-between text-sm"
                                                        data-oid="1d7xatf"
                                                    >
                                                        <span
                                                            className="text-gray-600"
                                                            data-oid="72t7kxg"
                                                        >
                                                            {consultation.type === 'written'
                                                                ? 'استشارة كتابية'
                                                                : 'مكالمة صوتية'}
                                                        </span>
                                                        <span
                                                            className="text-gray-500"
                                                            data-oid="qy4r2mq"
                                                        >
                                                            {consultation.type === 'written'
                                                                ? '📝'
                                                                : '📞'}{' '}
                                                            النوع:
                                                        </span>
                                                    </div>
                                                    {consultation.duration && (
                                                        <div
                                                            className="flex items-center justify-between text-sm"
                                                            data-oid="al3zkai"
                                                        >
                                                            <span
                                                                className="text-gray-600"
                                                                data-oid="p65p1xf"
                                                            >
                                                                {consultation.duration} دقيقة
                                                            </span>
                                                            <span
                                                                className="text-gray-500"
                                                                data-oid="ubk2880"
                                                            >
                                                                ⏱️ المدة:
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Description */}
                                                <p
                                                    className="text-sm text-gray-600 mb-3 line-clamp-2"
                                                    data-oid="xemg3ni"
                                                >
                                                    {consultation.description}
                                                </p>

                                                {/* Tags */}
                                                {consultation.tags &&
                                                    consultation.tags.length > 0 && (
                                                        <div
                                                            className="flex flex-wrap gap-1 mb-3"
                                                            data-oid="hs:.hd:"
                                                        >
                                                            {consultation.tags
                                                                .slice(0, 3)
                                                                .map((tag, index) => (
                                                                    <span
                                                                        key={index}
                                                                        className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
                                                                        data-oid="f2tu9y7"
                                                                    >
                                                                        #{tag}
                                                                    </span>
                                                                ))}
                                                            {consultation.tags.length > 3 && (
                                                                <span
                                                                    className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
                                                                    data-oid="j27d6lm"
                                                                >
                                                                    +{consultation.tags.length - 3}
                                                                </span>
                                                            )}
                                                        </div>
                                                    )}

                                                {/* Footer */}
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid="x0h:ijw"
                                                >
                                                    <div
                                                        className="flex items-center gap-2"
                                                        data-oid="07zf03g"
                                                    >
                                                        {consultation.rating && (
                                                            <div
                                                                className="flex items-center gap-1"
                                                                data-oid="-8-ducp"
                                                            >
                                                                <div
                                                                    className="flex text-xs"
                                                                    data-oid="oubqsr9"
                                                                >
                                                                    {renderStars(
                                                                        consultation.rating,
                                                                    )}
                                                                </div>
                                                            </div>
                                                        )}
                                                        <span
                                                            className="text-blue-600 font-medium text-sm"
                                                            data-oid="gye316."
                                                        >
                                                            {consultation.price} ريال
                                                        </span>
                                                    </div>
                                                    <div
                                                        className="flex items-center gap-1"
                                                        data-oid="dk582r4"
                                                    >
                                                        {consultation.attachments &&
                                                            consultation.attachments.length > 0 && (
                                                                <span
                                                                    className="text-gray-400 text-xs"
                                                                    data-oid="98rclx4"
                                                                >
                                                                    📎{' '}
                                                                    {
                                                                        consultation.attachments
                                                                            .length
                                                                    }
                                                                </span>
                                                            )}
                                                        <svg
                                                            className="w-4 h-4 text-gray-400"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                            data-oid="2hkfohw"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M9 5l7 7-7 7"
                                                                data-oid="j9om.wd"
                                                            />
                                                        </svg>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            /* Consultation Details View */
                            <div className="p-6" data-oid="0uz5ohg">
                                <div className="space-y-6" data-oid="hp:w4.g">
                                    {/* Consultant Info */}
                                    <div
                                        className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
                                        data-oid="qmira.h"
                                    >
                                        <div
                                            className="flex items-center gap-4 mb-4"
                                            data-oid="ksy_k.d"
                                        >
                                            <div
                                                className="w-16 h-16 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center text-white text-xl font-bold"
                                                data-oid="a61._hx"
                                            >
                                                {selectedConsultation?.consultantAvatar}
                                            </div>
                                            <div className="text-right flex-1" data-oid="8loxzb1">
                                                <h3
                                                    className="text-lg font-bold text-gray-800"
                                                    data-oid="_m:uz7p"
                                                >
                                                    {selectedConsultation?.consultantName}
                                                </h3>
                                                <p
                                                    className="text-purple-600 font-medium"
                                                    data-oid="o1-nivm"
                                                >
                                                    {selectedConsultation?.specialty}
                                                </p>
                                                <div
                                                    className="flex items-center gap-2 mt-2"
                                                    data-oid="7:xw0jo"
                                                >
                                                    {selectedConsultation?.outcome && (
                                                        <span
                                                            className={`px-3 py-1 rounded-full text-xs font-bold border ${getOutcomeColor(selectedConsultation.outcome)}`}
                                                            data-oid="asxysu7"
                                                        >
                                                            {getOutcomeText(
                                                                selectedConsultation.outcome,
                                                            )}
                                                        </span>
                                                    )}
                                                    {selectedConsultation?.followUpNeeded && (
                                                        <span
                                                            className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold"
                                                            data-oid="pagrq4i"
                                                        >
                                                            متابعة مطلوبة
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Consultation Details */}
                                    <div
                                        className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
                                        data-oid="tjeflq3"
                                    >
                                        <h3
                                            className="font-bold text-gray-800 mb-4 text-right"
                                            data-oid="a9c4zr7"
                                        >
                                            تفاصيل الاستشارة
                                        </h3>
                                        <div className="space-y-3" data-oid="pv.o67_">
                                            <div
                                                className="flex justify-between items-center"
                                                data-oid="fzz7qi8"
                                            >
                                                <span
                                                    className="text-gray-600 font-medium"
                                                    data-oid="3h94c47"
                                                >
                                                    {formatDate(selectedConsultation?.date || '')}
                                                </span>
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid=":njxr-g"
                                                >
                                                    التاريخ
                                                </span>
                                            </div>
                                            <div
                                                className="flex justify-between items-center"
                                                data-oid="t_228yn"
                                            >
                                                <span className="text-gray-600" data-oid="x6pa5fz">
                                                    {selectedConsultation?.time}
                                                </span>
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid="ywqynjy"
                                                >
                                                    الوقت
                                                </span>
                                            </div>
                                            <div
                                                className="flex justify-between items-center"
                                                data-oid="k3x097w"
                                            >
                                                <span className="text-gray-600" data-oid="8..u:t1">
                                                    {selectedConsultation?.type === 'written'
                                                        ? 'استشارة كتابية'
                                                        : 'مكالمة صوتية'}
                                                </span>
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid="-bequyy"
                                                >
                                                    نوع الاستشارة
                                                </span>
                                            </div>
                                            {selectedConsultation?.duration && (
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="5:x3_n3"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="1_kpmcx"
                                                    >
                                                        {selectedConsultation.duration} دقيقة
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="cmoi:_a"
                                                    >
                                                        مدة الاستشارة
                                                    </span>
                                                </div>
                                            )}
                                            <div
                                                className="flex justify-between items-center"
                                                data-oid="9s8.9e_"
                                            >
                                                <span
                                                    className="text-purple-600 font-bold"
                                                    data-oid="ll33v91"
                                                >
                                                    {selectedConsultation?.price} ريال
                                                </span>
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid="mkbl0pg"
                                                >
                                                    التكلفة
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <div
                                        className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
                                        data-oid="_19t89f"
                                    >
                                        <h3
                                            className="font-bold text-gray-800 mb-3 text-right"
                                            data-oid="wh9svun"
                                        >
                                            وصف الاستشارة
                                        </h3>
                                        <p
                                            className="text-gray-600 text-right leading-relaxed"
                                            data-oid="5dumrjm"
                                        >
                                            {selectedConsultation?.description}
                                        </p>
                                    </div>

                                    {/* Summary */}
                                    {selectedConsultation?.summary && (
                                        <div
                                            className="bg-blue-50 rounded-xl p-4 border border-blue-200"
                                            data-oid="p1mpiwz"
                                        >
                                            <h3
                                                className="font-bold text-blue-800 mb-3 text-right"
                                                data-oid="cw3c2hs"
                                            >
                                                📋 ملخص الاستشارة
                                            </h3>
                                            <p
                                                className="text-blue-700 text-right leading-relaxed"
                                                data-oid="0.s5zlj"
                                            >
                                                {selectedConsultation.summary}
                                            </p>
                                        </div>
                                    )}

                                    {/* Rating and Review */}
                                    {selectedConsultation?.rating && (
                                        <div
                                            className="bg-yellow-50 rounded-xl p-4 border border-yellow-200"
                                            data-oid="1_2t:yg"
                                        >
                                            <h3
                                                className="font-bold text-yellow-800 mb-3 text-right"
                                                data-oid="cv-4759"
                                            >
                                                ⭐ التقييم والمراجعة
                                            </h3>
                                            <div
                                                className="flex items-center justify-between mb-3"
                                                data-oid="tkh0gvj"
                                            >
                                                <div className="flex text-lg" data-oid="yuml7nd">
                                                    {renderStars(selectedConsultation.rating)}
                                                </div>
                                                <span
                                                    className="text-yellow-700 font-bold"
                                                    data-oid="ugd:7z_"
                                                >
                                                    {selectedConsultation.rating}/5
                                                </span>
                                            </div>
                                            {selectedConsultation.review && (
                                                <p
                                                    className="text-yellow-700 text-right leading-relaxed"
                                                    data-oid="x-ywn-s"
                                                >
                                                    "{selectedConsultation.review}"
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    {/* Tags */}
                                    {selectedConsultation?.tags &&
                                        selectedConsultation.tags.length > 0 && (
                                            <div
                                                className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
                                                data-oid="v.amf4s"
                                            >
                                                <h3
                                                    className="font-bold text-gray-800 mb-3 text-right"
                                                    data-oid="b8zx05j"
                                                >
                                                    🏷️ العلامات
                                                </h3>
                                                <div
                                                    className="flex flex-wrap gap-2"
                                                    data-oid="zc17lk0"
                                                >
                                                    {selectedConsultation.tags.map((tag, index) => (
                                                        <span
                                                            key={index}
                                                            className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium"
                                                            data-oid="z1nunaq"
                                                        >
                                                            #{tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                    {/* Attachments */}
                                    {selectedConsultation?.attachments &&
                                        selectedConsultation.attachments.length > 0 && (
                                            <div
                                                className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
                                                data-oid="el8_fz0"
                                            >
                                                <h3
                                                    className="font-bold text-gray-800 mb-3 text-right"
                                                    data-oid="7j60ww."
                                                >
                                                    📎 المرفقات
                                                </h3>
                                                <div className="space-y-2" data-oid="92c347y">
                                                    {selectedConsultation.attachments.map(
                                                        (attachment, index) => (
                                                            <div
                                                                key={index}
                                                                className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                                                                data-oid="t:drumt"
                                                            >
                                                                <button
                                                                    className="text-blue-600 text-sm hover:underline"
                                                                    data-oid="1:8jbae"
                                                                >
                                                                    تحميل
                                                                </button>
                                                                <span
                                                                    className="text-gray-700 text-sm"
                                                                    data-oid="9by46xq"
                                                                >
                                                                    {attachment}
                                                                </span>
                                                            </div>
                                                        ),
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                    {/* Action Buttons */}
                                    <div className="space-y-3" data-oid="0faoki:">
                                        {selectedConsultation?.followUpNeeded && (
                                            <button
                                                onClick={() => (window.location.href = '/book-now')}
                                                className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-bold text-lg hover:from-orange-600 hover:to-red-600"
                                                data-oid="8fy3uyr"
                                            >
                                                📅 حجز متابعة
                                            </button>
                                        )}

                                        <div className="flex gap-3" data-oid="opf2htu">
                                            <button
                                                onClick={() => (window.location.href = '/chat')}
                                                className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700"
                                                data-oid="nyiwnh1"
                                            >
                                                تواصل مرة أخرى
                                            </button>
                                            <button
                                                onClick={() =>
                                                    (window.location.href = '/consultant-profile')
                                                }
                                                className="flex-1 bg-purple-600 text-white py-3 rounded-xl font-bold hover:bg-purple-700"
                                                data-oid="5u8ptdp"
                                            >
                                                الملف الشخصي
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => setShowDetails(false)}
                                            className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300"
                                            data-oid="1n_pzeo"
                                        >
                                            العودة للقائمة
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Quick Actions Footer */}
                    <div className="p-4 bg-gray-50 border-t border-gray-200" data-oid="i_v2maj">
                        <div className="flex gap-2" data-oid="-v3ng1l">
                            <button
                                onClick={() => (window.location.href = '/my-reservations')}
                                className="flex-1 bg-white text-gray-700 py-2 px-3 rounded-lg text-sm font-medium border border-gray-200 hover:bg-gray-50"
                                data-oid="din4_7-"
                            >
                                جميع الحجوزات
                            </button>
                            <button
                                onClick={() => (window.location.href = '/book-now')}
                                className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-2 px-3 rounded-lg text-sm font-bold hover:from-purple-700 hover:to-indigo-700"
                                data-oid="tq8uxob"
                            >
                                استشارة جديدة
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
