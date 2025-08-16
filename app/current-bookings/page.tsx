'use client';
import { useState, useEffect } from 'react';

interface CurrentBooking {
    id: number;
    consultantName: string;
    consultantAvatar: string;
    specialty: string;
    date: string;
    time: string;
    type: 'written' | 'voice';
    status: 'active' | 'waiting' | 'confirmed' | 'in-progress';
    price: string;
    description?: string;
    bookingDate: string;
    consultantId: number;
    startTime?: string;
    endTime?: string;
    duration?: number; // in minutes
    isLive?: boolean;
}

// Sample current bookings data - in a real app this would come from an API
const currentBookings: CurrentBooking[] = [
    // Active session (happening now)
    {
        id: 1,
        consultantName: 'د. أحمد محمد',
        consultantAvatar: 'أ',
        specialty: 'استشاري قانوني',
        date: new Date().toISOString().split('T')[0],
        time: '2:00 م',
        type: 'voice',
        status: 'in-progress',
        price: '200',
        description: 'استشارة حول عقد عمل جديد',
        bookingDate: '2024-01-15',
        consultantId: 1,
        startTime: '2:00 م',
        duration: 60,
        isLive: true,
    },
    // Waiting for consultant
    {
        id: 2,
        consultantName: 'د. فاطمة علي',
        consultantAvatar: 'ف',
        specialty: 'استشارية طبية',
        date: new Date().toISOString().split('T')[0],
        time: '4:30 م',
        type: 'written',
        status: 'waiting',
        price: '120',
        description: 'متابعة حالة مرضية',
        bookingDate: '2024-01-16',
        consultantId: 2,
    },
    // Confirmed for today
    {
        id: 3,
        consultantName: 'م. سارة أحمد',
        consultantAvatar: 'س',
        specialty: 'استشارية تقنية',
        date: new Date().toISOString().split('T')[0],
        time: '6:00 م',
        type: 'voice',
        status: 'confirmed',
        price: '160',
        description: 'استشارة حول تطوير موقع إلكتروني',
        bookingDate: '2024-01-18',
        consultantId: 3,
    },
];

export default function CurrentBookingsPage() {
    const [selectedBooking, setSelectedBooking] = useState<CurrentBooking | null>(null);
    const [showDetails, setShowDetails] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());

    // Update current time every minute
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 60000);

        return () => clearInterval(timer);
    }, []);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'in-progress':
                return 'bg-green-100 text-green-700 border-green-200';
            case 'waiting':
                return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'confirmed':
                return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'active':
                return 'bg-purple-100 text-purple-700 border-purple-200';
            default:
                return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'in-progress':
                return 'جارية الآن';
            case 'waiting':
                return 'في الانتظار';
            case 'confirmed':
                return 'مؤكدة';
            case 'active':
                return 'نشطة';
            default:
                return status;
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'in-progress':
                return '🟢';
            case 'waiting':
                return '🟡';
            case 'confirmed':
                return '🔵';
            case 'active':
                return '🟣';
            default:
                return '⚪';
        }
    };

    const formatTime = (timeString: string) => {
        return timeString;
    };

    const isTimeForBooking = (bookingTime: string) => {
        const now = new Date();
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();

        // Simple time comparison - in a real app this would be more sophisticated
        return bookingTime.includes(currentHour.toString());
    };

    const handleJoinSession = (booking: CurrentBooking) => {
        if (booking.type === 'voice') {
            // Store booking context for phone call
            localStorage.setItem(
                'activeBooking',
                JSON.stringify({
                    id: booking.id,
                    consultant: booking.consultantName,
                    date: booking.date,
                    time: booking.time,
                    type: booking.type,
                    isLive: booking.isLive,
                }),
            );
            window.location.href = '/phone-call';
        } else {
            // Store booking context for chat
            localStorage.setItem(
                'activeBooking',
                JSON.stringify({
                    id: booking.id,
                    consultant: booking.consultantName,
                    date: booking.date,
                    time: booking.time,
                    type: booking.type,
                    isLive: booking.isLive,
                }),
            );
            window.location.href = '/chat';
        }
    };

    const handleContactConsultant = (booking: CurrentBooking) => {
        // Pre-fill message for quick contact
        localStorage.setItem(
            'quickMessage',
            `مرحباً، أنا العميل صاحب الحجز رقم ${booking.id} المقرر اليوم في ${booking.time}`,
        );
        window.location.href = '/chat';
    };

    const getTimeUntilBooking = (bookingTime: string) => {
        // Simple implementation - in a real app this would calculate actual time difference
        const now = new Date();
        const currentHour = now.getHours();

        if (bookingTime.includes('2:00') && currentHour < 14) {
            return `${14 - currentHour} ساعة متبقية`;
        } else if (bookingTime.includes('4:30') && currentHour < 16) {
            return `${16 - currentHour} ساعة و 30 دقيقة متبقية`;
        } else if (bookingTime.includes('6:00') && currentHour < 18) {
            return `${18 - currentHour} ساعة متبقية`;
        }

        return 'قريباً';
    };

    // Sort bookings by priority: in-progress > waiting > confirmed
    const sortedBookings = [...currentBookings].sort((a, b) => {
        const statusPriority = {
            'in-progress': 1,
            waiting: 2,
            confirmed: 3,
            active: 4,
        };
        return statusPriority[a.status] - statusPriority[b.status];
    });

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4">
            {/* Mobile Phone Frame */}
            <div className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl">
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col">
                    {/* Status Bar */}
                    <div className="flex justify-between items-center px-6 py-2 text-sm font-medium">
                        <span>
                            {currentTime.toLocaleTimeString('ar-SA', {
                                hour: '2-digit',
                                minute: '2-digit',
                            })}
                        </span>
                        <div className="flex gap-1">
                            <div className="w-4 h-2 bg-green-500 rounded-sm"></div>
                            <div className="w-4 h-2 bg-green-500 rounded-sm"></div>
                            <div className="w-4 h-2 bg-gray-300 rounded-sm"></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div className="px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white">
                        <div className="flex items-center justify-between">
                            <button onClick={() => window.history.back()} className="text-white">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold">الحجوزات الجارية</h1>
                            <div className="w-6"></div>
                        </div>
                        <p className="text-center text-green-100 text-sm mt-1">
                            الاستشارات النشطة والجارية اليوم
                        </p>
                    </div>

                    {/* Live Status Indicator */}
                    <div className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white">
                        <div className="flex items-center justify-center gap-2">
                            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                            <span className="text-sm font-bold">مباشر الآن</span>
                            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto">
                        {!showDetails ? (
                            <div className="p-6">
                                {sortedBookings.length === 0 ? (
                                    <div className="text-center py-12">
                                        <div className="text-6xl mb-4">📅</div>
                                        <h3 className="text-lg font-bold text-gray-800 mb-2">
                                            لا توجد حجوزات جارية
                                        </h3>
                                        <p className="text-gray-500 text-sm mb-6">
                                            ستظهر هنا الاستشارات النشطة والجارية
                                        </p>
                                        <button
                                            onClick={() => (window.location.href = '/book-now')}
                                            className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-3 rounded-xl font-bold"
                                        >
                                            احجز استشارة جديدة
                                        </button>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {sortedBookings.map((booking) => (
                                            <div
                                                key={booking.id}
                                                className={`rounded-xl p-4 shadow-lg border-2 ${
                                                    booking.status === 'in-progress'
                                                        ? 'bg-gradient-to-r from-green-50 to-blue-50 border-green-300'
                                                        : booking.status === 'waiting'
                                                          ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-300'
                                                          : 'bg-white border-blue-200'
                                                }`}
                                            >
                                                {/* Status Header */}
                                                <div className="flex items-center justify-between mb-3">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-lg">
                                                            {getStatusIcon(booking.status)}
                                                        </span>
                                                        <span
                                                            className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(booking.status)}`}
                                                        >
                                                            {getStatusText(booking.status)}
                                                        </span>
                                                        {booking.isLive && (
                                                            <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full font-bold animate-pulse">
                                                                LIVE
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="text-right">
                                                        <h3 className="font-bold text-gray-800 text-sm">
                                                            {booking.consultantName}
                                                        </h3>
                                                        <p className="text-xs text-blue-600">
                                                            {booking.specialty}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Booking Details */}
                                                <div className="space-y-2 mb-4">
                                                    <div className="flex items-center justify-between text-sm">
                                                        <span className="font-medium text-gray-800">
                                                            {booking.time}
                                                        </span>
                                                        <span className="text-gray-500">
                                                            🕐 الوقت:
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center justify-between text-sm">
                                                        <span className="text-gray-600">
                                                            {booking.type === 'written'
                                                                ? 'استشارة كتابية'
                                                                : 'مكالمة صوتية'}
                                                        </span>
                                                        <span className="text-gray-500">
                                                            {booking.type === 'written'
                                                                ? '📝'
                                                                : '📞'}{' '}
                                                            النوع:
                                                        </span>
                                                    </div>
                                                    {booking.status === 'confirmed' && (
                                                        <div className="flex items-center justify-between text-sm">
                                                            <span className="text-blue-600 font-medium">
                                                                {getTimeUntilBooking(booking.time)}
                                                            </span>
                                                            <span className="text-gray-500">
                                                                ⏰ متبقي:
                                                            </span>
                                                        </div>
                                                    )}
                                                    {booking.duration &&
                                                        booking.status === 'in-progress' && (
                                                            <div className="flex items-center justify-between text-sm">
                                                                <span className="text-green-600 font-medium">
                                                                    {booking.duration} دقيقة
                                                                </span>
                                                                <span className="text-gray-500">
                                                                    ⏱️ المدة:
                                                                </span>
                                                            </div>
                                                        )}
                                                </div>

                                                {/* Description */}
                                                {booking.description && (
                                                    <div className="mb-4">
                                                        <p className="text-xs text-gray-600 bg-gray-50 p-2 rounded-lg text-right">
                                                            {booking.description}
                                                        </p>
                                                    </div>
                                                )}

                                                {/* Action Buttons */}
                                                <div className="flex gap-2">
                                                    {booking.status === 'in-progress' && (
                                                        <button
                                                            onClick={() =>
                                                                handleJoinSession(booking)
                                                            }
                                                            className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 px-4 rounded-xl text-sm font-bold hover:from-green-700 hover:to-blue-700 flex items-center justify-center gap-2"
                                                        >
                                                            <span>
                                                                {booking.type === 'voice'
                                                                    ? '📞'
                                                                    : '💬'}
                                                            </span>
                                                            انضم الآن
                                                        </button>
                                                    )}

                                                    {booking.status === 'waiting' && (
                                                        <>
                                                            <button
                                                                onClick={() =>
                                                                    handleJoinSession(booking)
                                                                }
                                                                className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-3 px-4 rounded-xl text-sm font-bold hover:from-yellow-600 hover:to-orange-600"
                                                            >
                                                                دخول الانتظار
                                                            </button>
                                                            <button
                                                                onClick={() =>
                                                                    handleContactConsultant(booking)
                                                                }
                                                                className="flex-1 bg-blue-500 text-white py-3 px-4 rounded-xl text-sm font-bold hover:bg-blue-600"
                                                            >
                                                                تواصل سريع
                                                            </button>
                                                        </>
                                                    )}

                                                    {booking.status === 'confirmed' && (
                                                        <>
                                                            <button
                                                                onClick={() =>
                                                                    handleContactConsultant(booking)
                                                                }
                                                                className="flex-1 bg-blue-500 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-blue-600"
                                                            >
                                                                تواصل مسبق
                                                            </button>
                                                            <button
                                                                onClick={() => {
                                                                    setSelectedBooking(booking);
                                                                    setShowDetails(true);
                                                                }}
                                                                className="flex-1 bg-gray-100 text-gray-700 py-2 px-3 rounded-lg text-sm font-medium hover:bg-gray-200"
                                                            >
                                                                التفاصيل
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            /* Booking Details View */
                            <div className="p-6">
                                <div className="space-y-6">
                                    {/* Live Status for Details */}
                                    {selectedBooking?.isLive && (
                                        <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-4 rounded-xl text-center">
                                            <div className="flex items-center justify-center gap-2 mb-2">
                                                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                                                <span className="font-bold">
                                                    الاستشارة جارية الآن
                                                </span>
                                                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                                            </div>
                                            <p className="text-sm opacity-90">
                                                يمكنك الانضمام للاستشارة في أي وقت
                                            </p>
                                        </div>
                                    )}

                                    {/* Consultant Info */}
                                    <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                                                {selectedBooking?.consultantAvatar}
                                            </div>
                                            <div className="text-right flex-1">
                                                <h3 className="text-lg font-bold text-gray-800">
                                                    {selectedBooking?.consultantName}
                                                </h3>
                                                <p className="text-blue-600 font-medium">
                                                    {selectedBooking?.specialty}
                                                </p>
                                                <div className="flex items-center gap-2 mt-2">
                                                    <span className="text-lg">
                                                        {getStatusIcon(
                                                            selectedBooking?.status || '',
                                                        )}
                                                    </span>
                                                    <span
                                                        className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(selectedBooking?.status || '')}`}
                                                    >
                                                        {getStatusText(
                                                            selectedBooking?.status || '',
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Booking Details */}
                                    <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                                        <h3 className="font-bold text-gray-800 mb-4 text-right">
                                            تفاصيل الحجز الجاري
                                        </h3>
                                        <div className="space-y-3">
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-600 font-medium">
                                                    {selectedBooking?.time}
                                                </span>
                                                <span className="text-sm text-gray-500">الوقت</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-600">
                                                    {selectedBooking?.type === 'written'
                                                        ? 'استشارة كتابية'
                                                        : 'مكالمة صوتية'}
                                                </span>
                                                <span className="text-sm text-gray-500">
                                                    نوع الاستشارة
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-blue-600 font-bold">
                                                    {selectedBooking?.price} ريال
                                                </span>
                                                <span className="text-sm text-gray-500">
                                                    التكلفة
                                                </span>
                                            </div>
                                            {selectedBooking?.duration && (
                                                <div className="flex justify-between items-center">
                                                    <span className="text-green-600 font-medium">
                                                        {selectedBooking.duration} دقيقة
                                                    </span>
                                                    <span className="text-sm text-gray-500">
                                                        مدة الاستشارة
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Description */}
                                    {selectedBooking?.description && (
                                        <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                                            <h3 className="font-bold text-gray-800 mb-3 text-right">
                                                وصف الاستشارة
                                            </h3>
                                            <p className="text-gray-600 text-right leading-relaxed">
                                                {selectedBooking.description}
                                            </p>
                                        </div>
                                    )}

                                    {/* Action Buttons */}
                                    <div className="space-y-3">
                                        {selectedBooking?.status === 'in-progress' && (
                                            <button
                                                onClick={() => handleJoinSession(selectedBooking)}
                                                className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-green-700 hover:to-blue-700 flex items-center justify-center gap-3"
                                            >
                                                <span className="text-2xl">
                                                    {selectedBooking.type === 'voice' ? '📞' : '💬'}
                                                </span>
                                                انضم للاستشارة الآن
                                            </button>
                                        )}

                                        {selectedBooking?.status === 'waiting' && (
                                            <div className="space-y-3">
                                                <button
                                                    onClick={() =>
                                                        handleJoinSession(selectedBooking)
                                                    }
                                                    className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:from-yellow-600 hover:to-orange-600"
                                                >
                                                    دخول غرفة الانتظار
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleContactConsultant(selectedBooking)
                                                    }
                                                    className="w-full bg-blue-500 text-white py-3 rounded-xl font-bold hover:bg-blue-600"
                                                >
                                                    تواصل مع المستشار
                                                </button>
                                            </div>
                                        )}

                                        {selectedBooking?.status === 'confirmed' && (
                                            <div className="space-y-3">
                                                <button
                                                    onClick={() =>
                                                        handleContactConsultant(selectedBooking)
                                                    }
                                                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700"
                                                >
                                                    تواصل مع المستشار الآن
                                                </button>
                                                <div className="text-center p-3 bg-blue-50 rounded-xl">
                                                    <p className="text-blue-700 font-medium">
                                                        ⏰{' '}
                                                        {getTimeUntilBooking(selectedBooking.time)}
                                                    </p>
                                                </div>
                                            </div>
                                        )}

                                        <button
                                            onClick={() => setShowDetails(false)}
                                            className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300"
                                        >
                                            العودة للقائمة
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Quick Actions Footer */}
                    <div className="p-4 bg-gray-50 border-t border-gray-200">
                        <div className="flex gap-2">
                            <button
                                onClick={() => (window.location.href = '/my-reservations')}
                                className="flex-1 bg-white text-gray-700 py-2 px-3 rounded-lg text-sm font-medium border border-gray-200 hover:bg-gray-50"
                            >
                                جميع الحجوزات
                            </button>
                            <button
                                onClick={() => (window.location.href = '/book-now')}
                                className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 text-white py-2 px-3 rounded-lg text-sm font-bold hover:from-green-700 hover:to-blue-700"
                            >
                                حجز جديد
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
