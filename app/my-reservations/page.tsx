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
            data-oid="x.gcrt8"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="5eu:8eh"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="7j032bq"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="gsub_es"
                    >
                        <span data-oid="fvxtvoi">9:41</span>
                        <div className="flex gap-1" data-oid="akvzrk9">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="pycfo5p"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="0p.5hd:"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="i1-p_rt"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="5m-b.l."
                    >
                        <div className="flex items-center justify-between" data-oid="784bhu3">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="zyczn8v"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="jxcd7pj"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="ra:vs8g"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="mhej825">
                                حجوزاتي
                            </h1>
                            <div className="w-6" data-oid="qvq7r:o"></div>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="8dq174m">
                            إدارة جميع حجوزاتك
                        </p>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 bg-white" data-oid="ly7srka">
                        <button
                            onClick={() => setActiveTab('upcoming')}
                            className={`flex-1 py-3 px-4 text-sm font-medium ${
                                activeTab === 'upcoming'
                                    ? 'text-blue-600 border-b-2 border-blue-600'
                                    : 'text-gray-500'
                            }`}
                            data-oid="e.zlw_h"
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
                            data-oid="b8x-xjg"
                        >
                            السابقة ({pastReservations.length})
                        </button>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="0qguboj">
                        {!showDetails ? (
                            <div className="p-6" data-oid="av1twr-">
                                {currentReservations.length === 0 ? (
                                    <div className="text-center py-12" data-oid="q6nhwee">
                                        <div className="text-6xl mb-4" data-oid="g3a2-1h">
                                            📅
                                        </div>
                                        <h3
                                            className="text-lg font-bold text-gray-800 mb-2"
                                            data-oid="ryqj5fw"
                                        >
                                            {activeTab === 'upcoming'
                                                ? 'لا توجد حجوزات قادمة'
                                                : 'لا توجد حجوزات سابقة'}
                                        </h3>
                                        <p
                                            className="text-gray-500 text-sm mb-6"
                                            data-oid="xt36zjz"
                                        >
                                            {activeTab === 'upcoming'
                                                ? 'احجز استشارة جديدة للبدء'
                                                : 'ستظهر هنا حجوزاتك المكتملة والملغية'}
                                        </p>
                                        {activeTab === 'upcoming' && (
                                            <button
                                                onClick={() => (window.location.href = '/book-now')}
                                                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold"
                                                data-oid="y540g2h"
                                            >
                                                احجز الآن
                                            </button>
                                        )}
                                    </div>
                                ) : (
                                    <div className="space-y-4" data-oid="e9tbcg0">
                                        {currentReservations.map((reservation) => (
                                            <div
                                                key={reservation.id}
                                                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                                data-oid="z3heqj_"
                                            >
                                                <div
                                                    className="flex items-center justify-between mb-3"
                                                    data-oid="_0i1v.:"
                                                >
                                                    <span
                                                        className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                                                            reservation.status,
                                                        )}`}
                                                        data-oid="sqwyq6e"
                                                    >
                                                        {getStatusText(reservation.status)}
                                                    </span>
                                                    <div className="text-right" data-oid="yx74rfa">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid="r4nkurj"
                                                        >
                                                            {reservation.consultantName}
                                                        </h3>
                                                        <p
                                                            className="text-sm text-blue-600"
                                                            data-oid="mroysz5"
                                                        >
                                                            {reservation.specialty}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="space-y-2 mb-4" data-oid="3f4ykuf">
                                                    <div
                                                        className="flex items-center justify-between text-sm"
                                                        data-oid=":ol8--r"
                                                    >
                                                        <span
                                                            className="text-gray-600"
                                                            data-oid=".d9pb5x"
                                                        >
                                                            {formatDate(reservation.date)}
                                                        </span>
                                                        <span
                                                            className="text-gray-500"
                                                            data-oid="s.4euq9"
                                                        >
                                                            📅 التاريخ:
                                                        </span>
                                                    </div>
                                                    <div
                                                        className="flex items-center justify-between text-sm"
                                                        data-oid="bw9dvqm"
                                                    >
                                                        <span
                                                            className="text-gray-600"
                                                            data-oid="39a3f_f"
                                                        >
                                                            {reservation.time}
                                                        </span>
                                                        <span
                                                            className="text-gray-500"
                                                            data-oid="uy7kilk"
                                                        >
                                                            🕐 الوقت:
                                                        </span>
                                                    </div>
                                                    <div
                                                        className="flex items-center justify-between text-sm"
                                                        data-oid="8r7lhfc"
                                                    >
                                                        <span
                                                            className="text-gray-600"
                                                            data-oid="xxz62p6"
                                                        >
                                                            {reservation.type === 'written'
                                                                ? 'استشارة كتابية'
                                                                : 'مكالمة صوتية'}
                                                        </span>
                                                        <span
                                                            className="text-gray-500"
                                                            data-oid="hw77mm6"
                                                        >
                                                            {reservation.type === 'written'
                                                                ? '📝'
                                                                : '📞'}{' '}
                                                            النوع:
                                                        </span>
                                                    </div>
                                                    <div
                                                        className="flex items-center justify-between text-sm"
                                                        data-oid="g-jp1kf"
                                                    >
                                                        <span
                                                            className="text-blue-600 font-medium"
                                                            data-oid="m7nj06v"
                                                        >
                                                            {reservation.price} ريال
                                                        </span>
                                                        <span
                                                            className="text-gray-500"
                                                            data-oid=":u4kdec"
                                                        >
                                                            💰 التكلفة:
                                                        </span>
                                                    </div>
                                                </div>

                                                {reservation.description && (
                                                    <div className="mb-4" data-oid="2eooijx">
                                                        <p
                                                            className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg text-right"
                                                            data-oid="tcw36ep"
                                                        >
                                                            {reservation.description}
                                                        </p>
                                                    </div>
                                                )}

                                                <div className="flex gap-2" data-oid="3ip.vrk">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedReservation(reservation);
                                                            setShowDetails(true);
                                                        }}
                                                        className="flex-1 bg-blue-50 text-blue-600 py-2 px-3 rounded-lg text-sm font-medium hover:bg-blue-100"
                                                        data-oid="_lrsp5e"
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
                                                                    data-oid="gd8d524"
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
                                                                    data-oid="l1a7sow"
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
                                                            data-oid="6il75pd"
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
                            <div className="p-6" data-oid="knx0fve">
                                <div className="space-y-6" data-oid="7mqc1-b">
                                    {/* Consultant Info */}
                                    <div
                                        className="bg-white rounded-xl p-4 border border-gray-200"
                                        data-oid="9fex3e8"
                                    >
                                        <div
                                            className="flex items-center gap-4 mb-4"
                                            data-oid="7.0pt-b"
                                        >
                                            <div
                                                className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold"
                                                data-oid="wryakmt"
                                            >
                                                {selectedReservation?.consultantAvatar}
                                            </div>
                                            <div className="text-right" data-oid="wuix_uf">
                                                <h3
                                                    className="text-lg font-bold text-gray-800"
                                                    data-oid=".rf.mo-"
                                                >
                                                    {selectedReservation?.consultantName}
                                                </h3>
                                                <p
                                                    className="text-blue-600 font-medium"
                                                    data-oid="vyug0_k"
                                                >
                                                    {selectedReservation?.specialty}
                                                </p>
                                                <span
                                                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium border mt-2 ${getStatusColor(
                                                        selectedReservation?.status || '',
                                                    )}`}
                                                    data-oid="qqmmryd"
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
                                        data-oid="4r70q08"
                                    >
                                        <h3
                                            className="font-bold text-gray-800 mb-4 text-right"
                                            data-oid="pihbmi1"
                                        >
                                            تفاصيل الحجز
                                        </h3>
                                        <div className="space-y-3" data-oid="4v3:706">
                                            <div
                                                className="flex justify-between items-center"
                                                data-oid="-hd.zti"
                                            >
                                                <span className="text-gray-600" data-oid="atf6v2k">
                                                    {formatDate(selectedReservation?.date || '')}
                                                </span>
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid=".622oxe"
                                                >
                                                    التاريخ
                                                </span>
                                            </div>
                                            <div
                                                className="flex justify-between items-center"
                                                data-oid="3j2.okz"
                                            >
                                                <span className="text-gray-600" data-oid="sepgvu1">
                                                    {selectedReservation?.time}
                                                </span>
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid="nd5b:67"
                                                >
                                                    الوقت
                                                </span>
                                            </div>
                                            <div
                                                className="flex justify-between items-center"
                                                data-oid="lq_t9lr"
                                            >
                                                <span className="text-gray-600" data-oid="aft:syz">
                                                    {selectedReservation?.type === 'written'
                                                        ? 'استشارة كتابية'
                                                        : 'مكالمة صوتية'}
                                                </span>
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid="i6bywc9"
                                                >
                                                    نوع الاستشارة
                                                </span>
                                            </div>
                                            <div
                                                className="flex justify-between items-center"
                                                data-oid="tgl8tvk"
                                            >
                                                <span
                                                    className="text-blue-600 font-medium"
                                                    data-oid="mlin61v"
                                                >
                                                    {selectedReservation?.price} ريال
                                                </span>
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid="95px.sg"
                                                >
                                                    التكلفة
                                                </span>
                                            </div>
                                            <div
                                                className="flex justify-between items-center"
                                                data-oid="7z.9cwa"
                                            >
                                                <span className="text-gray-600" data-oid="wpq779y">
                                                    {formatDate(
                                                        selectedReservation?.bookingDate || '',
                                                    )}
                                                </span>
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid="0nqrwl_"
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
                                            data-oid="-wcb0n9"
                                        >
                                            <h3
                                                className="font-bold text-gray-800 mb-3 text-right"
                                                data-oid="mmrlkp5"
                                            >
                                                وصف الاستشارة
                                            </h3>
                                            <p
                                                className="text-gray-600 text-right leading-relaxed"
                                                data-oid="dwx7d:a"
                                            >
                                                {selectedReservation.description}
                                            </p>
                                        </div>
                                    )}

                                    {/* Action Buttons */}
                                    <div className="space-y-3" data-oid="a9xd_ve">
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
                                                        data-oid="dvu5222"
                                                    >
                                                        تواصل مع المستشار
                                                    </button>
                                                    <div className="flex gap-3" data-oid="mev29vt">
                                                        <button
                                                            onClick={() =>
                                                                handleRescheduleReservation(
                                                                    selectedReservation.id,
                                                                )
                                                            }
                                                            className="flex-1 bg-yellow-600 text-white py-3 rounded-xl font-bold hover:bg-yellow-700"
                                                            data-oid="ezd8k14"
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
                                                            data-oid="9-p1w:m"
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
                                                data-oid=":9perpl"
                                            >
                                                عرض الملف الشخصي للمستشار
                                            </button>
                                        )}

                                        <button
                                            onClick={() => setShowDetails(false)}
                                            className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300"
                                            data-oid="8a6jo.r"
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
