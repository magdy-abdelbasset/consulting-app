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
            data-oid=":r9:2_6"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="yvfwwan"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="cs9vi50"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="yo5cb0o"
                    >
                        <span data-oid="iiaqssa">9:41</span>
                        <div className="flex gap-1" data-oid="6lbax:3">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="8.jrp1y"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="vustdv9"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid=":e:m691"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="codasea"
                    >
                        <div className="flex items-center justify-between" data-oid="kc174v9">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="5vtdmud"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="havgijo"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="5z2pl69"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="h1pq:fv">
                                الإشعارات
                            </h1>
                            <button
                                onClick={markAllAsRead}
                                className="text-white text-sm"
                                disabled={unreadCount === 0}
                                data-oid="u99b34d"
                            >
                                قراءة الكل
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="lqfb.4b">
                            {unreadCount > 0
                                ? `${unreadCount} إشعار غير مقروء`
                                : 'جميع الإشعارات مقروءة'}
                        </p>
                    </div>

                    {/* Filter Tabs */}
                    <div
                        className="flex overflow-x-auto bg-white border-b border-gray-200 px-4"
                        data-oid="l6ntllg"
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
                                data-oid="iw97yu9"
                            >
                                {tab.label} ({tab.count})
                            </button>
                        ))}
                    </div>

                    {/* Notifications List */}
                    <div className="flex-1 overflow-y-auto" data-oid="xb_o_lg">
                        {filteredNotifications.length === 0 ? (
                            <div
                                className="flex flex-col items-center justify-center h-full text-gray-500"
                                data-oid="7mdgakt"
                            >
                                <div className="text-4xl mb-4" data-oid="v:0rm.d">
                                    🔔
                                </div>
                                <p className="text-center" data-oid="a8ymwad">
                                    لا توجد إشعارات
                                </p>
                                <p className="text-sm text-center mt-2" data-oid="gouokxv">
                                    {filter === 'unread'
                                        ? 'جميع الإشعارات مقروءة'
                                        : 'ستظهر الإشعارات هنا'}
                                </p>
                            </div>
                        ) : (
                            <div className="divide-y divide-gray-100" data-oid="cwit.sx">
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
                                        data-oid="4jh65rb"
                                    >
                                        <div className="flex items-start gap-3" data-oid="fll6-m6">
                                            {/* Notification Icon/Avatar */}
                                            <div className="flex-shrink-0" data-oid="b2-3wto">
                                                {notification.consultantAvatar ? (
                                                    <div
                                                        className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm"
                                                        data-oid="sqqd5ch"
                                                    >
                                                        {notification.consultantAvatar}
                                                    </div>
                                                ) : (
                                                    <div
                                                        className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${getTypeColor(notification.type)}`}
                                                        data-oid="q72692:"
                                                    >
                                                        {getTypeIcon(notification.type)}
                                                    </div>
                                                )}
                                            </div>

                                            {/* Notification Content */}
                                            <div className="flex-1 text-right" data-oid="bxmw2x7">
                                                <div
                                                    className="flex items-center justify-between mb-1"
                                                    data-oid="fuch86v"
                                                >
                                                    <div
                                                        className="flex items-center gap-2"
                                                        data-oid="qxd.8la"
                                                    >
                                                        <span
                                                            className="text-xs text-gray-500"
                                                            data-oid="26w40ij"
                                                        >
                                                            {formatTime(notification.timestamp)}
                                                        </span>
                                                        {!notification.isRead && (
                                                            <div
                                                                className="w-2 h-2 bg-blue-600 rounded-full"
                                                                data-oid="9m87f91"
                                                            ></div>
                                                        )}
                                                    </div>
                                                    <h3
                                                        className="font-bold text-gray-800 text-sm"
                                                        data-oid="nd..lxr"
                                                    >
                                                        {notification.title}
                                                    </h3>
                                                </div>
                                                <p
                                                    className="text-sm text-gray-600 leading-relaxed"
                                                    data-oid="br2bbpl"
                                                >
                                                    {notification.message}
                                                </p>
                                                {notification.consultantName && (
                                                    <p
                                                        className="text-xs text-blue-600 mt-1"
                                                        data-oid="gmpb64s"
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
                                                data-oid="a3acus_"
                                            >
                                                <svg
                                                    className="w-4 h-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    data-oid="o9apdr8"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M6 18L18 6M6 6l12 12"
                                                        data-oid="wr4trvg"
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
