'use client';

import { useState } from 'react';

interface Notification {
    id: number;
    title: string;
    message: string;
    type: 'booking' | 'payment' | 'chat' | 'system' | 'reminder' | 'promotion';
    priority: 'high' | 'medium' | 'low';
    timestamp: string;
    isRead: boolean;
    actionUrl?: string;
    consultantName?: string;
    consultantAvatar?: string;
    category?: string;
    hasAction?: boolean;
    actionText?: string;
}

const notifications: Notification[] = [
    {
        id: 1,
        title: 'تم تأكيد حجزك',
        message: 'تم تأكيد حجزك مع د. أحمد محمد لجلسة استشارة قانونية غداً في تمام الساعة 2:00 م',
        type: 'booking',
        priority: 'high',
        timestamp: '2024-01-20T10:30:00',
        isRead: false,
        actionUrl: '/my-reservations',
        consultantName: 'د. أحمد محمد',
        consultantAvatar: 'أ',
        category: 'حجوزات',
        hasAction: true,
        actionText: 'عرض التفاصيل',
    },
    {
        id: 2,
        title: 'رسالة جديدة',
        message: 'لديك رسالة جديدة من د. فاطمة علي بخصوص استشارتك الطبية',
        type: 'chat',
        priority: 'high',
        timestamp: '2024-01-20T09:15:00',
        isRead: false,
        actionUrl: '/chat',
        consultantName: 'د. فاطمة علي',
        consultantAvatar: 'ف',
        category: 'رسائل',
        hasAction: true,
        actionText: 'قراءة الرسالة',
    },
    {
        id: 3,
        title: 'تم الدفع بنجاح',
        message: 'تم خصم 150 ريال من بطاقتك الائتمانية لاستشارة قانونية',
        type: 'payment',
        priority: 'medium',
        timestamp: '2024-01-19T16:45:00',
        isRead: true,
        actionUrl: '/payment',
        category: 'مدفوعات',
        hasAction: true,
        actionText: 'عرض الفاتورة',
    },
    {
        id: 4,
        title: 'تذكير بالموعد',
        message: 'لديك موعد مع م. سارة أحمد خلال ساعة واحدة',
        type: 'reminder',
        priority: 'high',
        timestamp: '2024-01-19T13:00:00',
        isRead: false,
        actionUrl: '/my-reservations',
        consultantName: 'م. سارة أحمد',
        consultantAvatar: 'س',
        category: 'تذكيرات',
        hasAction: true,
        actionText: 'الانضمام الآن',
    },
    {
        id: 5,
        title: 'تحديث التطبيق',
        message: 'يتوفر إصدار جديد من التطبيق مع ميزات محسنة',
        type: 'system',
        priority: 'low',
        timestamp: '2024-01-18T08:00:00',
        isRead: true,
        category: 'نظام',
    },
    {
        id: 6,
        title: 'عرض خاص',
        message: 'احصل على خصم 20% على جميع الاستشارات القانونية لفترة محدودة',
        type: 'promotion',
        priority: 'medium',
        timestamp: '2024-01-17T14:20:00',
        isRead: false,
        actionUrl: '/consultants',
        category: 'عروض',
        hasAction: true,
        actionText: 'استفد من العرض',
    },
    {
        id: 7,
        title: 'تقييم الاستشارة',
        message: 'يرجى تقييم استشارتك مع د. محمد حسن لمساعدة المستخدمين الآخرين',
        type: 'system',
        priority: 'medium',
        timestamp: '2024-01-16T11:30:00',
        isRead: true,
        actionUrl: '/reviews',
        consultantName: 'د. محمد حسن',
        consultantAvatar: 'م',
        category: 'تقييمات',
        hasAction: true,
        actionText: 'إضافة تقييم',
    },
    {
        id: 8,
        title: 'تم إلغاء الموعد',
        message: 'تم إلغاء موعدك مع د. علي أحمد بناءً على طلبك. تم استرداد المبلغ',
        type: 'booking',
        priority: 'medium',
        timestamp: '2024-01-15T09:45:00',
        isRead: true,
        actionUrl: '/payment',
        consultantName: 'د. علي أحمد',
        consultantAvatar: 'ع',
        category: 'حجوزات',
    },
];

export default function NotificationsPage() {
    const [notificationList, setNotificationList] = useState(notifications);
    const [filter, setFilter] = useState<
        'all' | 'unread' | 'booking' | 'chat' | 'payment' | 'system' | 'reminder' | 'promotion'
    >('all');
    const [showSettings, setShowSettings] = useState(false);
    const [notificationSettings, setNotificationSettings] = useState({
        booking: true,
        chat: true,
        payment: true,
        system: true,
        reminder: true,
        promotion: false,
        sound: true,
        vibration: true,
        email: false,
    });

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
            case 'reminder':
                return '⏰';
            case 'promotion':
                return '🎁';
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
            case 'reminder':
                return 'bg-orange-100 text-orange-700';
            case 'promotion':
                return 'bg-pink-100 text-pink-700';
            default:
                return 'bg-blue-100 text-blue-700';
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high':
                return 'border-r-4 border-red-500';
            case 'medium':
                return 'border-r-4 border-yellow-500';
            case 'low':
                return 'border-r-4 border-green-500';
            default:
                return '';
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

    const clearAllNotifications = () => {
        if (confirm('هل أنت متأكد من حذف جميع الإشعارات؟')) {
            setNotificationList([]);
        }
    };

    const filteredNotifications = notificationList.filter((notif) => {
        if (filter === 'all') return true;
        if (filter === 'unread') return !notif.isRead;
        return notif.type === filter;
    });

    const unreadCount = notificationList.filter((notif) => !notif.isRead).length;
    const highPriorityCount = notificationList.filter(
        (notif) => notif.priority === 'high' && !notif.isRead,
    ).length;

    const groupNotificationsByDate = (notifications: Notification[]) => {
        const groups: { [key: string]: Notification[] } = {};

        notifications.forEach((notif) => {
            const date = new Date(notif.timestamp);
            const today = new Date();
            const yesterday = new Date(today);
            yesterday.setDate(yesterday.getDate() - 1);

            let groupKey = '';
            if (date.toDateString() === today.toDateString()) {
                groupKey = 'اليوم';
            } else if (date.toDateString() === yesterday.toDateString()) {
                groupKey = 'أمس';
            } else {
                groupKey = date.toLocaleDateString('ar-SA', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                });
            }

            if (!groups[groupKey]) {
                groups[groupKey] = [];
            }
            groups[groupKey].push(notif);
        });

        return groups;
    };

    const groupedNotifications = groupNotificationsByDate(filteredNotifications);

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4">
            {/* Mobile Phone Frame */}
            <div className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl">
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col">
                    {/* Status Bar */}
                    <div className="flex justify-between items-center px-6 py-2 text-sm font-medium">
                        <span>9:41</span>
                        <div className="flex gap-1">
                            <div className="w-4 h-2 bg-green-500 rounded-sm"></div>
                            <div className="w-4 h-2 bg-gray-300 rounded-sm"></div>
                            <div className="w-4 h-2 bg-gray-300 rounded-sm"></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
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
                            <h1 className="text-xl font-bold">الإشعارات</h1>
                            <button onClick={() => setShowSettings(true)} className="text-white">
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
                                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                                    />

                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                </svg>
                            </button>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                            <div className="flex gap-4 text-blue-100 text-xs">
                                <span>المجموع: {notificationList.length}</span>
                                {highPriorityCount > 0 && (
                                    <span className="text-red-200">عاجل: {highPriorityCount}</span>
                                )}
                            </div>
                            <p className="text-blue-100 text-sm">
                                {unreadCount > 0
                                    ? `${unreadCount} غير مقروء`
                                    : 'جميع الإشعارات مقروءة'}
                            </p>
                        </div>
                    </div>

                    {/* Action Bar */}
                    <div className="bg-white border-b border-gray-200 px-4 py-2">
                        <div className="flex items-center justify-between">
                            <div className="flex gap-2">
                                <button
                                    onClick={markAllAsRead}
                                    disabled={unreadCount === 0}
                                    className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full disabled:opacity-50"
                                >
                                    قراءة الكل
                                </button>
                                <button
                                    onClick={clearAllNotifications}
                                    disabled={notificationList.length === 0}
                                    className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded-full disabled:opacity-50"
                                >
                                    حذف الكل
                                </button>
                            </div>
                            <div className="text-xs text-gray-500">آخر تحديث: الآن</div>
                        </div>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex overflow-x-auto bg-white border-b border-gray-200 px-2">
                        {[
                            {
                                key: 'all',
                                label: 'الكل',
                                count: notificationList.length,
                                icon: '📋',
                            },
                            { key: 'unread', label: 'غير مقروء', count: unreadCount, icon: '🔴' },
                            {
                                key: 'booking',
                                label: 'الحجوزات',
                                count: notificationList.filter((n) => n.type === 'booking').length,
                                icon: '📅',
                            },
                            {
                                key: 'chat',
                                label: 'الرسائل',
                                count: notificationList.filter((n) => n.type === 'chat').length,
                                icon: '💬',
                            },
                            {
                                key: 'reminder',
                                label: 'التذكيرات',
                                count: notificationList.filter((n) => n.type === 'reminder').length,
                                icon: '⏰',
                            },
                            {
                                key: 'promotion',
                                label: 'العروض',
                                count: notificationList.filter((n) => n.type === 'promotion')
                                    .length,
                                icon: '🎁',
                            },
                        ].map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setFilter(tab.key as any)}
                                className={`flex-shrink-0 py-2 px-3 text-xs font-medium border-b-2 flex items-center gap-1 ${
                                    filter === tab.key
                                        ? 'text-blue-600 border-blue-600'
                                        : 'text-gray-500 border-transparent'
                                }`}
                            >
                                <span>{tab.icon}</span>
                                <span>{tab.label}</span>
                                <span
                                    className={`text-xs px-1 rounded-full ${
                                        tab.count > 0 ? 'bg-gray-200' : 'text-gray-400'
                                    }`}
                                >
                                    {tab.count}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Notifications List */}
                    <div className="flex-1 overflow-y-auto">
                        {filteredNotifications.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-gray-500 p-8">
                                <div className="text-6xl mb-4">
                                    {filter === 'unread' ? '✅' : '🔔'}
                                </div>
                                <h3 className="text-lg font-bold mb-2">
                                    {filter === 'unread' ? 'رائع!' : 'لا توجد إشعارات'}
                                </h3>
                                <p className="text-center text-sm">
                                    {filter === 'unread'
                                        ? 'جميع الإشعارات مقروءة'
                                        : 'ستظهر الإشعارات الجديدة هنا'}
                                </p>
                                <button
                                    onClick={() => setFilter('all')}
                                    className="mt-4 bg-blue-100 text-blue-600 px-4 py-2 rounded-lg text-sm"
                                >
                                    عرض جميع الإشعارات
                                </button>
                            </div>
                        ) : (
                            <div>
                                {Object.entries(groupedNotifications).map(
                                    ([dateGroup, notifications]) => (
                                        <div key={dateGroup}>
                                            {/* Date Header */}
                                            <div className="sticky top-0 bg-gray-100 px-4 py-2 border-b border-gray-200">
                                                <h3 className="text-sm font-bold text-gray-700 text-right">
                                                    {dateGroup} ({notifications.length})
                                                </h3>
                                            </div>

                                            {/* Notifications for this date */}
                                            <div className="divide-y divide-gray-100">
                                                {notifications.map((notification) => (
                                                    <div
                                                        key={notification.id}
                                                        className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                                                            !notification.isRead ? 'bg-blue-50' : ''
                                                        } ${getPriorityColor(
                                                            notification.priority,
                                                        )}`}
                                                        onClick={() => {
                                                            markAsRead(notification.id);
                                                            if (notification.actionUrl) {
                                                                window.location.href =
                                                                    notification.actionUrl;
                                                            }
                                                        }}
                                                    >
                                                        <div className="flex items-start gap-3">
                                                            {/* Notification Icon/Avatar */}
                                                            <div className="flex-shrink-0 relative">
                                                                {notification.consultantAvatar ? (
                                                                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                                                        {
                                                                            notification.consultantAvatar
                                                                        }
                                                                    </div>
                                                                ) : (
                                                                    <div
                                                                        className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${getTypeColor(notification.type)}`}
                                                                    >
                                                                        {getTypeIcon(
                                                                            notification.type,
                                                                        )}
                                                                    </div>
                                                                )}
                                                                {notification.priority ===
                                                                    'high' && (
                                                                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
                                                                )}
                                                            </div>

                                                            {/* Notification Content */}
                                                            <div className="flex-1 text-right">
                                                                <div className="flex items-center justify-between mb-1">
                                                                    <div className="flex items-center gap-2">
                                                                        <span className="text-xs text-gray-500">
                                                                            {formatTime(
                                                                                notification.timestamp,
                                                                            )}
                                                                        </span>
                                                                        {notification.category && (
                                                                            <span
                                                                                className={`text-xs px-2 py-1 rounded-full ${getTypeColor(notification.type)}`}
                                                                            >
                                                                                {
                                                                                    notification.category
                                                                                }
                                                                            </span>
                                                                        )}
                                                                        {!notification.isRead && (
                                                                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                                                        )}
                                                                    </div>
                                                                    <h3 className="font-bold text-gray-800 text-sm">
                                                                        {notification.title}
                                                                    </h3>
                                                                </div>
                                                                <p className="text-sm text-gray-600 leading-relaxed mb-2">
                                                                    {notification.message}
                                                                </p>

                                                                {/* Action Buttons */}
                                                                <div className="flex items-center justify-between">
                                                                    <div className="flex gap-2">
                                                                        {notification.hasAction && (
                                                                            <button
                                                                                onClick={(e) => {
                                                                                    e.stopPropagation();
                                                                                    markAsRead(
                                                                                        notification.id,
                                                                                    );
                                                                                    if (
                                                                                        notification.actionUrl
                                                                                    ) {
                                                                                        window.location.href =
                                                                                            notification.actionUrl;
                                                                                    }
                                                                                }}
                                                                                className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full hover:bg-blue-200"
                                                                            >
                                                                                {notification.actionText ||
                                                                                    'عرض'}
                                                                            </button>
                                                                        )}
                                                                        <button
                                                                            onClick={(e) => {
                                                                                e.stopPropagation();
                                                                                deleteNotification(
                                                                                    notification.id,
                                                                                );
                                                                            }}
                                                                            className="text-xs text-gray-400 hover:text-red-500"
                                                                        >
                                                                            حذف
                                                                        </button>
                                                                    </div>
                                                                    {notification.consultantName && (
                                                                        <p className="text-xs text-blue-600">
                                                                            {
                                                                                notification.consultantName
                                                                            }
                                                                        </p>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ),
                                )}
                            </div>
                        )}
                    </div>

                    {/* Settings Modal */}
                    {showSettings && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                            <div className="bg-white rounded-xl p-6 w-full max-w-sm max-h-[90%] overflow-y-auto">
                                <div className="flex items-center justify-between mb-4">
                                    <button
                                        onClick={() => setShowSettings(false)}
                                        className="text-gray-500 hover:text-gray-700"
                                    >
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
                                                d="M6 18L18 6M6 6l12 12"
                                            />
                                        </svg>
                                    </button>
                                    <h2 className="text-lg font-bold">إعدادات الإشعارات</h2>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <h3 className="font-bold text-gray-800 mb-3 text-right">
                                            أنواع الإشعارات
                                        </h3>
                                        {[
                                            {
                                                key: 'booking',
                                                label: 'إشعارات الحجوزات',
                                                icon: '📅',
                                            },
                                            { key: 'chat', label: 'إشعارات الرسائل', icon: '💬' },
                                            {
                                                key: 'payment',
                                                label: 'إشعارات المدفوعات',
                                                icon: '💳',
                                            },
                                            { key: 'reminder', label: 'التذكيرات', icon: '⏰' },
                                            {
                                                key: 'promotion',
                                                label: 'العروض والخصومات',
                                                icon: '🎁',
                                            },
                                            { key: 'system', label: 'إشعارات النظام', icon: '⚙️' },
                                        ].map((option) => (
                                            <div
                                                key={option.key}
                                                className="flex items-center justify-between py-2"
                                            >
                                                <label className="flex items-center gap-3 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={
                                                            notificationSettings[
                                                                option.key as keyof typeof notificationSettings
                                                            ] as boolean
                                                        }
                                                        onChange={(e) =>
                                                            setNotificationSettings({
                                                                ...notificationSettings,
                                                                [option.key]: e.target.checked,
                                                            })
                                                        }
                                                        className="rounded"
                                                    />

                                                    <span className="text-sm">{option.label}</span>
                                                </label>
                                                <span className="text-lg">{option.icon}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="border-t pt-4">
                                        <h3 className="font-bold text-gray-800 mb-3 text-right">
                                            طريقة التسليم
                                        </h3>
                                        {[
                                            { key: 'sound', label: 'الصوت', icon: '🔊' },
                                            { key: 'vibration', label: 'الاهتزاز', icon: '📳' },
                                            {
                                                key: 'email',
                                                label: 'البريد الإلكتروني',
                                                icon: '📧',
                                            },
                                        ].map((option) => (
                                            <div
                                                key={option.key}
                                                className="flex items-center justify-between py-2"
                                            >
                                                <label className="flex items-center gap-3 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={
                                                            notificationSettings[
                                                                option.key as keyof typeof notificationSettings
                                                            ] as boolean
                                                        }
                                                        onChange={(e) =>
                                                            setNotificationSettings({
                                                                ...notificationSettings,
                                                                [option.key]: e.target.checked,
                                                            })
                                                        }
                                                        className="rounded"
                                                    />

                                                    <span className="text-sm">{option.label}</span>
                                                </label>
                                                <span className="text-lg">{option.icon}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="pt-4">
                                        <button
                                            onClick={() => {
                                                alert('تم حفظ الإعدادات بنجاح');
                                                setShowSettings(false);
                                            }}
                                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold"
                                        >
                                            حفظ الإعدادات
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
