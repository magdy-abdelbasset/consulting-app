'use client';

import { useState } from 'react';

interface Reservation {
    id: number;
    consultantName: string;
    consultantAvatar: string;
    specialty: string;
    date: string;
    time: string;
    type: 'written' | 'voice';
    status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
    price: string;
    description?: string;
    bookingDate: string;
    consultantId: number;
}

// Sample reservations data - in a real app this would come from an API
const reservations: Reservation[] = [
    {
        id: 1,
        consultantName: 'د. أحمد محمد',
        consultantAvatar: 'أ',
        specialty: 'استشاري قانوني',
        date: '2024-01-20',
        time: '2:00 م',
        type: 'voice',
        status: 'confirmed',
        price: '200',
        description: 'استشارة حول عقد عمل جديد',
        bookingDate: '2024-01-15',
        consultantId: 1,
    },
    {
        id: 2,
        consultantName: 'د. فاطمة علي',
        consultantAvatar: 'ف',
        specialty: 'استشارية طبية',
        date: '2024-01-22',
        time: '10:00 ص',
        type: 'written',
        status: 'pending',
        price: '120',
        description: 'استشارة حول أعراض مرضية',
        bookingDate: '2024-01-16',
        consultantId: 2,
    },
    {
        id: 3,
        consultantName: 'م. سارة أحمد',
        consultantAvatar: 'س',
        specialty: 'استشارية تقنية',
        date: '2024-01-10',
        time: '3:00 م',
        type: 'written',
        status: 'completed',
        price: '80',
        description: 'استشارة حول تطوير تطبيق موبايل',
        bookingDate: '2024-01-05',
        consultantId: 3,
    },
    {
        id: 4,
        consultantName: 'د. محمد حسن',
        consultantAvatar: 'م',
        specialty: 'استشاري مالي',
        date: '2024-01-08',
        time: '4:00 م',
        type: 'voice',
        status: 'completed',
        price: '220',
        description: 'استشارة حول الاستثمار في الأسهم',
        bookingDate: '2024-01-03',
        consultantId: 4,
    },
    {
        id: 5,
        consultantName: 'د. أحمد محمد',
        consultantAvatar: 'أ',
        specialty: 'استشاري قانوني',
        date: '2024-01-05',
        time: '11:00 ص',
        type: 'written',
        status: 'cancelled',
        price: '100',
        description: 'استشارة حول قضية إيجار',
        bookingDate: '2024-01-01',
        consultantId: 1,
    },
];

export default function MyReservationsPage() {
    const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
    const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
    const [showDetails, setShowDetails] = useState(false);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'confirmed':
                return 'bg-green-100 text-green-700 border-green-200';
            case 'pending':
                return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'completed':
                return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'cancelled':
                return 'bg-red-100 text-red-700 border-red-200';
            default:
                return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'confirmed':
                return 'مؤكد';
            case 'pending':
                return 'في الانتظار';
            case 'completed':
                return 'مكتمل';
            case 'cancelled':
                return 'ملغي';
            default:
                return status;
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('ar-SA', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const isUpcoming = (dateString: string) => {
        const reservationDate = new Date(dateString);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return reservationDate >= today;
    };

    const upcomingReservations = reservations.filter(
        (reservation) => isUpcoming(reservation.date) && reservation.status !== 'cancelled',
    );

    const pastReservations = reservations.filter(
        (reservation) => !isUpcoming(reservation.date) || reservation.status === 'cancelled',
    );

    const handleCancelReservation = (reservationId: number) => {
        if (confirm('هل أنت متأكد من إلغاء هذا الحجز؟')) {
            alert('تم إلغاء الحجز بنجاح');
            // In a real app, this would make an API call to cancel the reservation
        }
    };

    const handleRescheduleReservation = (reservationId: number) => {
        alert('سيتم توجيهك لصفحة إعادة الجدولة');
        // In a real app, this would navigate to a reschedule page
    };

    const handleContactConsultant = (consultantId: number) => {
        window.location.href = '/chat';
    };

    const handleViewConsultantProfile = (consultantId: number) => {
        window.location.href = '/consultant-profile';
    };

    const currentReservations = activeTab === 'upcoming' ? upcomingReservations : pastReservations;

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="dqnk5q3"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="3ukib2a"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="4xaydsw"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="ayn89yj"
                    >
                        <span data-oid="gks191h">9:41</span>
                        <div className="flex gap-1" data-oid="i63vhrs">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="qty1_ec"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="3:f8843"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="rlt7ftl"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="6mbm6iz"
                    >
                        <div className="flex items-center justify-between" data-oid="mayq53.">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="aiiaj:x"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="vf4:owc"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="o9-i4jw"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="ofj_rms">
                                حجوزاتي
                            </h1>
                            <div className="w-6" data-oid="nziht2l"></div>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="u6jgroy">
                            إدارة جميع حجوزاتك
                        </p>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 bg-white" data-oid="lq_1rx1">
                        <button
                            onClick={() => setActiveTab('upcoming')}
                            className={`flex-1 py-3 px-4 text-sm font-medium ${
                                activeTab === 'upcoming'
                                    ? 'text-blue-600 border-b-2 border-blue-600'
                                    : 'text-gray-500'
                            }`}
                            data-oid="o_mum5c"
                        >
                            القادمة ({upcomingReservations.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('past')}
                            className={`flex-1 py-3 px-4 text-sm font-medium ${
                                activeTab === 'past'
                                    ? 'text-blue-600 border-b-2 border-blue-600'
                                    : 'text-gray-500'
                            }`}
                            data-oid="n:cjbtw"
                        >
                            السابقة ({pastReservations.length})
                        </button>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="pcq_vt_">
                        {!showDetails ? (
                            <div className="p-6" data-oid="gcma45o">
                                {currentReservations.length === 0 ? (
                                    <div className="text-center py-12" data-oid="zgu8mvc">
                                        <div className="text-6xl mb-4" data-oid="6od9l98">
                                            📅
                                        </div>
                                        <h3
                                            className="text-lg font-bold text-gray-800 mb-2"
                                            data-oid="s0o-g-o"
                                        >
                                            {activeTab === 'upcoming'
                                                ? 'لا توجد حجوزات قادمة'
                                                : 'لا توجد حجوزات سابقة'}
                                        </h3>
                                        <p
                                            className="text-gray-500 text-sm mb-6"
                                            data-oid="wwodda_"
                                        >
                                            {activeTab === 'upcoming'
                                                ? 'احجز استشارة جديدة للبدء'
                                                : 'ستظهر هنا حجوزاتك المكتملة والملغية'}
                                        </p>
                                        {activeTab === 'upcoming' && (
                                            <button
                                                onClick={() => (window.location.href = '/book-now')}
                                                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold"
                                                data-oid="0ds7ktk"
                                            >
                                                احجز الآن
                                            </button>
                                        )}
                                    </div>
                                ) : (
                                    <div className="space-y-4" data-oid="ylrnldg">
                                        {currentReservations.map((reservation) => (
                                            <div
                                                key={reservation.id}
                                                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                                data-oid="1o_6ysp"
                                            >
                                                <div
                                                    className="flex items-center justify-between mb-3"
                                                    data-oid="f:odp75"
                                                >
                                                    <span
                                                        className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                                                            reservation.status,
                                                        )}`}
                                                        data-oid="gzhcro1"
                                                    >
                                                        {getStatusText(reservation.status)}
                                                    </span>
                                                    <div className="text-right" data-oid="j2-9m1s">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid="1ur:.az"
                                                        >
                                                            {reservation.consultantName}
                                                        </h3>
                                                        <p
                                                            className="text-sm text-blue-600"
                                                            data-oid="u.49jdy"
                                                        >
                                                            {reservation.specialty}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="space-y-2 mb-4" data-oid="dofs.zf">
                                                    <div
                                                        className="flex items-center justify-between text-sm"
                                                        data-oid="nzjv42c"
                                                    >
                                                        <span
                                                            className="text-gray-600"
                                                            data-oid="hdn4zw2"
                                                        >
                                                            {formatDate(reservation.date)}
                                                        </span>
                                                        <span
                                                            className="text-gray-500"
                                                            data-oid="0hk:8h:"
                                                        >
                                                            📅 التاريخ:
                                                        </span>
                                                    </div>
                                                    <div
                                                        className="flex items-center justify-between text-sm"
                                                        data-oid="od8sdgv"
                                                    >
                                                        <span
                                                            className="text-gray-600"
                                                            data-oid="j4hu7c7"
                                                        >
                                                            {reservation.time}
                                                        </span>
                                                        <span
                                                            className="text-gray-500"
                                                            data-oid="v.ey6wt"
                                                        >
                                                            🕐 الوقت:
                                                        </span>
                                                    </div>
                                                    <div
                                                        className="flex items-center justify-between text-sm"
                                                        data-oid=":yvj6l."
                                                    >
                                                        <span
                                                            className="text-gray-600"
                                                            data-oid="m4dlkow"
                                                        >
                                                            {reservation.type === 'written'
                                                                ? 'استشارة كتابية'
                                                                : 'مكالمة صوتية'}
                                                        </span>
                                                        <span
                                                            className="text-gray-500"
                                                            data-oid="fya1ayj"
                                                        >
                                                            {reservation.type === 'written'
                                                                ? '📝'
                                                                : '📞'}{' '}
                                                            النوع:
                                                        </span>
                                                    </div>
                                                    <div
                                                        className="flex items-center justify-between text-sm"
                                                        data-oid="5nmh-uo"
                                                    >
                                                        <span
                                                            className="text-blue-600 font-medium"
                                                            data-oid="_24wkmg"
                                                        >
                                                            {reservation.price} ريال
                                                        </span>
                                                        <span
                                                            className="text-gray-500"
                                                            data-oid="ytihwfm"
                                                        >
                                                            💰 التكلفة:
                                                        </span>
                                                    </div>
                                                </div>

                                                {reservation.description && (
                                                    <div className="mb-4" data-oid="9685ryi">
                                                        <p
                                                            className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg text-right"
                                                            data-oid="-:d1eo2"
                                                        >
                                                            {reservation.description}
                                                        </p>
                                                    </div>
                                                )}

                                                <div className="flex gap-2" data-oid="0mon9fk">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedReservation(reservation);
                                                            setShowDetails(true);
                                                        }}
                                                        className="flex-1 bg-blue-50 text-blue-600 py-2 px-3 rounded-lg text-sm font-medium hover:bg-blue-100"
                                                        data-oid="v8hpmkd"
                                                    >
                                                        التفاصيل
                                                    </button>

                                                    {reservation.status === 'confirmed' &&
                                                        activeTab === 'upcoming' && (
                                                            <>
                                                                <button
                                                                    onClick={() =>
                                                                        handleContactConsultant(
                                                                            reservation.consultantId,
                                                                        )
                                                                    }
                                                                    className="flex-1 bg-green-50 text-green-600 py-2 px-3 rounded-lg text-sm font-medium hover:bg-green-100"
                                                                    data-oid="uuusf:l"
                                                                >
                                                                    تواصل
                                                                </button>
                                                                <button
                                                                    onClick={() =>
                                                                        handleRescheduleReservation(
                                                                            reservation.id,
                                                                        )
                                                                    }
                                                                    className="flex-1 bg-yellow-50 text-yellow-600 py-2 px-3 rounded-lg text-sm font-medium hover:bg-yellow-100"
                                                                    data-oid="fcycple"
                                                                >
                                                                    إعادة جدولة
                                                                </button>
                                                            </>
                                                        )}

                                                    {reservation.status === 'completed' && (
                                                        <button
                                                            onClick={() =>
                                                                handleViewConsultantProfile(
                                                                    reservation.consultantId,
                                                                )
                                                            }
                                                            className="flex-1 bg-purple-50 text-purple-600 py-2 px-3 rounded-lg text-sm font-medium hover:bg-purple-100"
                                                            data-oid="g1or_vi"
                                                        >
                                                            الملف الشخصي
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            /* Reservation Details View */
                            <div className="p-6" data-oid="cta.d6f">
                                <div className="space-y-6" data-oid="qe1s8ue">
                                    {/* Consultant Info */}
                                    <div
                                        className="bg-white rounded-xl p-4 border border-gray-200"
                                        data-oid="3ek7xgr"
                                    >
                                        <div
                                            className="flex items-center gap-4 mb-4"
                                            data-oid="onf8.94"
                                        >
                                            <div
                                                className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold"
                                                data-oid="jatw3ce"
                                            >
                                                {selectedReservation?.consultantAvatar}
                                            </div>
                                            <div className="text-right" data-oid="52_v9ba">
                                                <h3
                                                    className="text-lg font-bold text-gray-800"
                                                    data-oid="qdzfgwt"
                                                >
                                                    {selectedReservation?.consultantName}
                                                </h3>
                                                <p
                                                    className="text-blue-600 font-medium"
                                                    data-oid="4-_h651"
                                                >
                                                    {selectedReservation?.specialty}
                                                </p>
                                                <span
                                                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium border mt-2 ${getStatusColor(
                                                        selectedReservation?.status || '',
                                                    )}`}
                                                    data-oid="bpt7q_v"
                                                >
                                                    {getStatusText(
                                                        selectedReservation?.status || '',
                                                    )}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Reservation Details */}
                                    <div
                                        className="bg-white rounded-xl p-4 border border-gray-200"
                                        data-oid="auudfhd"
                                    >
                                        <h3
                                            className="font-bold text-gray-800 mb-4 text-right"
                                            data-oid=":2.5d.7"
                                        >
                                            تفاصيل الحجز
                                        </h3>
                                        <div className="space-y-3" data-oid="rt6qg5d">
                                            <div
                                                className="flex justify-between items-center"
                                                data-oid="kajg_zt"
                                            >
                                                <span className="text-gray-600" data-oid=":9pjnvu">
                                                    {formatDate(selectedReservation?.date || '')}
                                                </span>
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid="bay:7ox"
                                                >
                                                    التاريخ
                                                </span>
                                            </div>
                                            <div
                                                className="flex justify-between items-center"
                                                data-oid="1fd:gd8"
                                            >
                                                <span className="text-gray-600" data-oid="t.2w_mu">
                                                    {selectedReservation?.time}
                                                </span>
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid="6bcp7zi"
                                                >
                                                    الوقت
                                                </span>
                                            </div>
                                            <div
                                                className="flex justify-between items-center"
                                                data-oid="u0alz:n"
                                            >
                                                <span className="text-gray-600" data-oid="rkc.w1d">
                                                    {selectedReservation?.type === 'written'
                                                        ? 'استشارة كتابية'
                                                        : 'مكالمة صوتية'}
                                                </span>
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid="49j8g-q"
                                                >
                                                    نوع الاستشارة
                                                </span>
                                            </div>
                                            <div
                                                className="flex justify-between items-center"
                                                data-oid="ip4he_4"
                                            >
                                                <span
                                                    className="text-blue-600 font-medium"
                                                    data-oid="fn187cr"
                                                >
                                                    {selectedReservation?.price} ريال
                                                </span>
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid="81fb89u"
                                                >
                                                    التكلفة
                                                </span>
                                            </div>
                                            <div
                                                className="flex justify-between items-center"
                                                data-oid="jkitj3q"
                                            >
                                                <span className="text-gray-600" data-oid="ixcvtna">
                                                    {formatDate(
                                                        selectedReservation?.bookingDate || '',
                                                    )}
                                                </span>
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid="4d3nrd_"
                                                >
                                                    تاريخ الحجز
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    {selectedReservation?.description && (
                                        <div
                                            className="bg-white rounded-xl p-4 border border-gray-200"
                                            data-oid="q:2rg6p"
                                        >
                                            <h3
                                                className="font-bold text-gray-800 mb-3 text-right"
                                                data-oid="wo7n9ke"
                                            >
                                                وصف الاستشارة
                                            </h3>
                                            <p
                                                className="text-gray-600 text-right leading-relaxed"
                                                data-oid="8r6bob2"
                                            >
                                                {selectedReservation.description}
                                            </p>
                                        </div>
                                    )}

                                    {/* Action Buttons */}
                                    <div className="space-y-3" data-oid=":scltqh">
                                        {selectedReservation?.status === 'confirmed' &&
                                            isUpcoming(selectedReservation.date) && (
                                                <>
                                                    <button
                                                        onClick={() =>
                                                            handleContactConsultant(
                                                                selectedReservation.consultantId,
                                                            )
                                                        }
                                                        className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700"
                                                        data-oid="ia--n87"
                                                    >
                                                        تواصل مع المستشار
                                                    </button>
                                                    <div className="flex gap-3" data-oid="tc4935m">
                                                        <button
                                                            onClick={() =>
                                                                handleRescheduleReservation(
                                                                    selectedReservation.id,
                                                                )
                                                            }
                                                            className="flex-1 bg-yellow-600 text-white py-3 rounded-xl font-bold hover:bg-yellow-700"
                                                            data-oid="umrl4q9"
                                                        >
                                                            إعادة جدولة
                                                        </button>
                                                        <button
                                                            onClick={() =>
                                                                handleCancelReservation(
                                                                    selectedReservation.id,
                                                                )
                                                            }
                                                            className="flex-1 bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700"
                                                            data-oid="gou90s-"
                                                        >
                                                            إلغاء الحجز
                                                        </button>
                                                    </div>
                                                </>
                                            )}

                                        {selectedReservation?.status === 'completed' && (
                                            <button
                                                onClick={() =>
                                                    handleViewConsultantProfile(
                                                        selectedReservation.consultantId,
                                                    )
                                                }
                                                className="w-full bg-purple-600 text-white py-3 rounded-xl font-bold hover:bg-purple-700"
                                                data-oid="jj8os5r"
                                            >
                                                عرض الملف الشخصي للمستشار
                                            </button>
                                        )}

                                        <button
                                            onClick={() => setShowDetails(false)}
                                            className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300"
                                            data-oid="imw3mcj"
                                        >
                                            العودة للقائمة
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
