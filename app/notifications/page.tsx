'use client';

import { useState } from 'react';

interface Notification {
    id: number;
    title: string;
    message: string;
    type: 'booking' | 'payment' | 'chat' | 'system';
    timestamp: string;
    isRead: boolean;
    actionUrl?: string;
    consultantName?: string;
    consultantAvatar?: string;
}

const notifications: Notification[] = [
    {
        id: 1,
        title: 'تم تأكيد حجزك',
        message: 'تم تأكيد حجزك مع د. أحمد محمد لجلسة استشارة قانونية غداً في تمام الساعة 2:00 م',
        type: 'booking',
        timestamp: '2024-01-20T10:30:00',
        isRead: false,
        actionUrl: '/my-reservations',
        consultantName: 'د. أحمد محمد',
        consultantAvatar: 'أ',
    },
    {
        id: 2,
        title: 'رسالة جديدة',
        message: 'لديك رسالة جديدة من د. فاطمة علي بخصوص استشارتك الطبية',
        type: 'chat',
        timestamp: '2024-01-20T09:15:00',
        isRead: false,
        actionUrl: '/chat',
        consultantName: 'د. فاطمة علي',
        consultantAvatar: 'ف',
    },
    {
        id: 3,
        title: 'تم الدفع بنجاح',
        message: 'تم خصم 150 ريال من بطاقتك الائتمانية لاستشارة قانونية',
        type: 'payment',
        timestamp: '2024-01-19T16:45:00',
        isRead: true,
        actionUrl: '/profile',
    },
    {
        id: 4,
        title: 'تذكير بالموعد',
        message: 'لديك موعد مع م. سارة أحمد خلال ساعة واحدة',
        type: 'booking',
        timestamp: '2024-01-19T13:00:00',
        isRead: true,
        actionUrl: '/my-reservations',
        consultantName: 'م. سارة أحمد',
        consultantAvatar: 'س',
    },
    {
        id: 5,
        title: 'تحديث التطبيق',
        message: 'يتوفر إصدار جديد من التطبيق مع ميزات محسنة',
        type: 'system',
        timestamp: '2024-01-18T08:00:00',
        isRead: true,
    },
];

export default function NotificationsPage() {
    const [notificationList, setNotificationList] = useState(notifications);
    const [filter, setFilter] = useState<
        'all' | 'unread' | 'booking' | 'chat' | 'payment' | 'system'
    >('all');

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'booking':
                return '📅';
            case 'chat':
                return '💬';
            case 'payment':
                return '💳';
            case 'system':
                return '⚙️';
            default:
                return '🔔';
        }
    };

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'booking':
                return 'bg-blue-100 text-blue-700';
            case 'chat':
                return 'bg-green-100 text-green-700';
            case 'payment':
                return 'bg-purple-100 text-purple-700';
            case 'system':
                return 'bg-gray-100 text-gray-700';
            default:
                return 'bg-blue-100 text-blue-700';
        }
    };

    const formatTime = (timestamp: string) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

        if (diffInHours < 1) {
            return 'الآن';
        } else if (diffInHours < 24) {
            return `منذ ${diffInHours} ساعة`;
        } else {
            return date.toLocaleDateString('ar-SA');
        }
    };

    const markAsRead = (id: number) => {
        setNotificationList((prev) =>
            prev.map((notif) => (notif.id === id ? { ...notif, isRead: true } : notif)),
        );
    };

    const markAllAsRead = () => {
        setNotificationList((prev) => prev.map((notif) => ({ ...notif, isRead: true })));
    };

    const deleteNotification = (id: number) => {
        setNotificationList((prev) => prev.filter((notif) => notif.id !== id));
    };

    const filteredNotifications = notificationList.filter((notif) => {
        if (filter === 'all') return true;
        if (filter === 'unread') return !notif.isRead;
        return notif.type === filter;
    });

    const unreadCount = notificationList.filter((notif) => !notif.isRead).length;

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="l:fnxov"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="_stck1z"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="obt2i.-"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="qw_lzbg"
                    >
                        <span data-oid="0i.zi-.">9:41</span>
                        <div className="flex gap-1" data-oid=".l7-.vx">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="wjpdupq"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="i-c.9q."
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="rlvsyel"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="l43v_ea"
                    >
                        <div className="flex items-center justify-between" data-oid="d089:t:">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="3n9dpp_"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="-056on7"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="r.:8rlm"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="acamox9">
                                الإشعارات
                            </h1>
                            <button
                                onClick={markAllAsRead}
                                className="text-white text-sm"
                                disabled={unreadCount === 0}
                                data-oid="p..0y4g"
                            >
                                قراءة الكل
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid=".7nyl34">
                            {unreadCount > 0
                                ? `${unreadCount} إشعار غير مقروء`
                                : 'جميع الإشعارات مقروءة'}
                        </p>
                    </div>

                    {/* Filter Tabs */}
                    <div
                        className="flex overflow-x-auto bg-white border-b border-gray-200 px-4"
                        data-oid="acu_f0i"
                    >
                        {[
                            { key: 'all', label: 'الكل', count: notificationList.length },
                            { key: 'unread', label: 'غير مقروء', count: unreadCount },
                            {
                                key: 'booking',
                                label: 'الحجوزات',
                                count: notificationList.filter((n) => n.type === 'booking').length,
                            },
                            {
                                key: 'chat',
                                label: 'الرسائل',
                                count: notificationList.filter((n) => n.type === 'chat').length,
                            },
                        ].map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setFilter(tab.key as any)}
                                className={`flex-shrink-0 py-3 px-4 text-sm font-medium border-b-2 ${
                                    filter === tab.key
                                        ? 'text-blue-600 border-blue-600'
                                        : 'text-gray-500 border-transparent'
                                }`}
                                data-oid="pg4leg3"
                            >
                                {tab.label} ({tab.count})
                            </button>
                        ))}
                    </div>

                    {/* Notifications List */}
                    <div className="flex-1 overflow-y-auto" data-oid="ar8ls4b">
                        {filteredNotifications.length === 0 ? (
                            <div
                                className="flex flex-col items-center justify-center h-full text-gray-500"
                                data-oid="q-g72.6"
                            >
                                <div className="text-4xl mb-4" data-oid="y5dg8fa">
                                    🔔
                                </div>
                                <p className="text-center" data-oid="53j2.ar">
                                    لا توجد إشعارات
                                </p>
                                <p className="text-sm text-center mt-2" data-oid="z9qbz1g">
                                    {filter === 'unread'
                                        ? 'جميع الإشعارات مقروءة'
                                        : 'ستظهر الإشعارات هنا'}
                                </p>
                            </div>
                        ) : (
                            <div className="divide-y divide-gray-100" data-oid="kvd6.a:">
                                {filteredNotifications.map((notification) => (
                                    <div
                                        key={notification.id}
                                        className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                                            !notification.isRead ? 'bg-blue-50' : ''
                                        }`}
                                        onClick={() => {
                                            markAsRead(notification.id);
                                            if (notification.actionUrl) {
                                                window.location.href = notification.actionUrl;
                                            }
                                        }}
                                        data-oid="rk-_:75"
                                    >
                                        <div className="flex items-start gap-3" data-oid="tnpv5md">
                                            {/* Notification Icon/Avatar */}
                                            <div className="flex-shrink-0" data-oid="-ul-jax">
                                                {notification.consultantAvatar ? (
                                                    <div
                                                        className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm"
                                                        data-oid="57_fl3_"
                                                    >
                                                        {notification.consultantAvatar}
                                                    </div>
                                                ) : (
                                                    <div
                                                        className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${getTypeColor(notification.type)}`}
                                                        data-oid="icxfwi5"
                                                    >
                                                        {getTypeIcon(notification.type)}
                                                    </div>
                                                )}
                                            </div>

                                            {/* Notification Content */}
                                            <div className="flex-1 text-right" data-oid="a9butuk">
                                                <div
                                                    className="flex items-center justify-between mb-1"
                                                    data-oid="19g0u7g"
                                                >
                                                    <div
                                                        className="flex items-center gap-2"
                                                        data-oid="7j1t:4t"
                                                    >
                                                        <span
                                                            className="text-xs text-gray-500"
                                                            data-oid="-1onicd"
                                                        >
                                                            {formatTime(notification.timestamp)}
                                                        </span>
                                                        {!notification.isRead && (
                                                            <div
                                                                className="w-2 h-2 bg-blue-600 rounded-full"
                                                                data-oid="1588g0-"
                                                            ></div>
                                                        )}
                                                    </div>
                                                    <h3
                                                        className="font-bold text-gray-800 text-sm"
                                                        data-oid="rtxbo75"
                                                    >
                                                        {notification.title}
                                                    </h3>
                                                </div>
                                                <p
                                                    className="text-sm text-gray-600 leading-relaxed"
                                                    data-oid="dqql2d3"
                                                >
                                                    {notification.message}
                                                </p>
                                                {notification.consultantName && (
                                                    <p
                                                        className="text-xs text-blue-600 mt-1"
                                                        data-oid="pfnti:3"
                                                    >
                                                        {notification.consultantName}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Delete Button */}
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    deleteNotification(notification.id);
                                                }}
                                                className="flex-shrink-0 text-gray-400 hover:text-red-500 p-1"
                                                data-oid=".1834aw"
                                            >
                                                <svg
                                                    className="w-4 h-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    data-oid="-6vjbwg"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M6 18L18 6M6 6l12 12"
                                                        data-oid="52bxhcc"
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
