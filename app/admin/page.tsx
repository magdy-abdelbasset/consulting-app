'use client';

import { useState } from 'react';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('overview');

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="admin-main"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="admin-frame"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="admin-container"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="admin-status"
                    >
                        <span data-oid="admin-time">9:41</span>
                        <div className="flex gap-1" data-oid="admin-battery">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="battery-1"
                            ></div>
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="battery-2"
                            ></div>
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="battery-3"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white"
                        data-oid="admin-header"
                    >
                        <div
                            className="flex items-center justify-between mb-2"
                            data-oid="admin-header-content"
                        >
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="admin-back"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="back-icon"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="back-path"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="admin-title">
                                لوحة الإدارة
                            </h1>
                            <button className="relative text-white" data-oid="admin-notifications">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="notification-icon"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 17h5l-5 5v-5z"
                                        data-oid="notification-path"
                                    />
                                </svg>
                                <div
                                    className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full flex items-center justify-center"
                                    data-oid="notification-badge"
                                >
                                    <span
                                        className="text-xs text-white font-bold"
                                        data-oid="notification-count"
                                    >
                                        12
                                    </span>
                                </div>
                            </button>
                        </div>
                        <p className="text-center text-red-100 text-sm" data-oid="admin-subtitle">
                            إدارة شاملة للمنصة والتطبيقات
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="admin-content">
                        {activeTab === 'overview' && (
                            <div className="p-6" data-oid="overview-tab">
                                {/* Platform Stats */}
                                <div
                                    className="grid grid-cols-2 gap-3 mb-6"
                                    data-oid="platform-stats"
                                >
                                    <div
                                        className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white"
                                        data-oid="total-users"
                                    >
                                        <div className="text-2xl font-bold" data-oid="users-count">
                                            2,847
                                        </div>
                                        <div className="text-sm opacity-90" data-oid="users-label">
                                            إجمالي المستخدمين
                                        </div>
                                    </div>
                                    <div
                                        className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white"
                                        data-oid="total-consultants"
                                    >
                                        <div
                                            className="text-2xl font-bold"
                                            data-oid="consultants-count"
                                        >
                                            156
                                        </div>
                                        <div
                                            className="text-sm opacity-90"
                                            data-oid="consultants-label"
                                        >
                                            المستشارين النشطين
                                        </div>
                                    </div>
                                    <div
                                        className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-4 text-white"
                                        data-oid="total-consultations"
                                    >
                                        <div
                                            className="text-2xl font-bold"
                                            data-oid="consultations-count"
                                        >
                                            12,456
                                        </div>
                                        <div
                                            className="text-sm opacity-90"
                                            data-oid="consultations-label"
                                        >
                                            إجمالي الاستشارات
                                        </div>
                                    </div>
                                    <div
                                        className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-4 text-white"
                                        data-oid="total-revenue"
                                    >
                                        <div
                                            className="text-2xl font-bold"
                                            data-oid="revenue-count"
                                        >
                                            485K
                                        </div>
                                        <div
                                            className="text-sm opacity-90"
                                            data-oid="revenue-label"
                                        >
                                            الإيرادات (ريال)
                                        </div>
                                    </div>
                                </div>

                                {/* Recent Activities */}
                                <div className="mb-6" data-oid="recent-activities">
                                    <h2
                                        className="text-lg font-bold text-right mb-3"
                                        data-oid="activities-title"
                                    >
                                        الأنشطة الأخيرة
                                    </h2>
                                    <div className="space-y-3" data-oid="activities-list">
                                        {[
                                            {
                                                type: 'new-user',
                                                message: 'انضم مستخدم جديد: أحمد محمد',
                                                time: 'منذ 5 دقائق',
                                                color: 'bg-blue-100 text-blue-600',
                                            },
                                            {
                                                type: 'consultation',
                                                message: 'تمت استشارة جديدة مع د. فاطمة علي',
                                                time: 'منذ 15 دقيقة',
                                                color: 'bg-green-100 text-green-600',
                                            },
                                            {
                                                type: 'payment',
                                                message: 'تم دفع 200 ريال لاستشارة قانونية',
                                                time: 'منذ 30 دقيقة',
                                                color: 'bg-purple-100 text-purple-600',
                                            },
                                            {
                                                type: 'report',
                                                message: 'تم الإبلاغ عن مشكلة تقنية',
                                                time: 'منذ ساعة',
                                                color: 'bg-red-100 text-red-600',
                                            },
                                        ].map((activity, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                                data-oid={`activity-${index}`}
                                            >
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid={`activity-content-${index}`}
                                                >
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-xs ${activity.color}`}
                                                        data-oid={`activity-badge-${index}`}
                                                    >
                                                        {activity.time}
                                                    </span>
                                                    <div
                                                        className="text-right flex-1 mr-3"
                                                        data-oid={`activity-text-${index}`}
                                                    >
                                                        <p
                                                            className="text-sm text-gray-800"
                                                            data-oid={`activity-message-${index}`}
                                                        >
                                                            {activity.message}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Quick Actions */}
                                <div className="mb-6" data-oid="quick-actions">
                                    <h2
                                        className="text-lg font-bold text-right mb-3"
                                        data-oid="actions-title"
                                    >
                                        إجراءات سريعة
                                    </h2>
                                    <div className="grid grid-cols-2 gap-3" data-oid="actions-grid">
                                        <button
                                            onClick={() => setActiveTab('users')}
                                            className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center hover:bg-blue-100 transition-colors"
                                            data-oid="action-users"
                                        >
                                            <div className="text-2xl mb-2" data-oid="users-icon">
                                                👥
                                            </div>
                                            <div
                                                className="text-sm font-medium text-blue-600"
                                                data-oid="users-text"
                                            >
                                                إدارة المستخدمين
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => setActiveTab('consultants')}
                                            className="bg-green-50 border border-green-200 rounded-xl p-4 text-center hover:bg-green-100 transition-colors"
                                            data-oid="action-consultants"
                                        >
                                            <div
                                                className="text-2xl mb-2"
                                                data-oid="consultants-icon"
                                            >
                                                👨‍💼
                                            </div>
                                            <div
                                                className="text-sm font-medium text-green-600"
                                                data-oid="consultants-text"
                                            >
                                                إدارة المستشارين
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => setActiveTab('reports')}
                                            className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-center hover:bg-purple-100 transition-colors"
                                            data-oid="action-reports"
                                        >
                                            <div className="text-2xl mb-2" data-oid="reports-icon">
                                                📊
                                            </div>
                                            <div
                                                className="text-sm font-medium text-purple-600"
                                                data-oid="reports-text"
                                            >
                                                التقارير والإحصائيات
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => setActiveTab('settings')}
                                            className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center hover:bg-orange-100 transition-colors"
                                            data-oid="action-settings"
                                        >
                                            <div className="text-2xl mb-2" data-oid="settings-icon">
                                                ⚙️
                                            </div>
                                            <div
                                                className="text-sm font-medium text-orange-600"
                                                data-oid="settings-text"
                                            >
                                                إعدادات النظام
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'users' && (
                            <div className="p-6" data-oid="users-tab">
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid="users-header"
                                >
                                    <div className="flex gap-2" data-oid="users-actions">
                                        <button
                                            className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
                                            data-oid="add-user"
                                        >
                                            + مستخدم جديد
                                        </button>
                                        <button
                                            className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-xs"
                                            data-oid="export-users"
                                        >
                                            تصدير
                                        </button>
                                    </div>
                                    <h2
                                        className="text-lg font-bold text-right"
                                        data-oid="users-title"
                                    >
                                        إدارة المستخدمين
                                    </h2>
                                </div>

                                {/* Search and Filter */}
                                <div className="mb-4" data-oid="users-search">
                                    <div className="relative" data-oid="search-container">
                                        <input
                                            type="text"
                                            placeholder="البحث عن مستخدم..."
                                            className="w-full p-3 pr-10 border border-gray-200 rounded-xl bg-gray-50 text-right"
                                            data-oid="search-input"
                                        />

                                        <svg
                                            className="w-5 h-5 absolute right-3 top-3.5 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="search-icon"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                                data-oid="search-path"
                                            />
                                        </svg>
                                    </div>
                                </div>

                                {/* Filter Tabs */}
                                <div
                                    className="flex gap-2 mb-4 overflow-x-auto"
                                    data-oid="users-filters"
                                >
                                    {['الكل', 'العملاء', 'المستشارين', 'نشط', 'محظور', 'جديد'].map(
                                        (filter, index) => (
                                            <button
                                                key={index}
                                                className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${
                                                    index === 0
                                                        ? 'bg-red-600 text-white'
                                                        : 'bg-gray-100 text-gray-600'
                                                }`}
                                                data-oid={`filter-${index}`}
                                            >
                                                {filter}
                                            </button>
                                        ),
                                    )}
                                </div>

                                {/* Users List */}
                                <div className="space-y-3" data-oid="users-list">
                                    {[
                                        {
                                            name: 'أحمد محمد',
                                            email: 'ahmed@example.com',
                                            type: 'عميل',
                                            status: 'نشط',
                                            joinDate: '2024-01-15',
                                            consultations: 5,
                                        },
                                        {
                                            name: 'د. فاطمة علي',
                                            email: 'fatima@example.com',
                                            type: 'مستشار',
                                            status: 'نشط',
                                            joinDate: '2023-12-10',
                                            consultations: 89,
                                        },
                                        {
                                            name: 'محمد سالم',
                                            email: 'mohammed@example.com',
                                            type: 'عميل',
                                            status: 'محظور',
                                            joinDate: '2024-02-01',
                                            consultations: 2,
                                        },
                                        {
                                            name: 'د. سارة أحمد',
                                            email: 'sara@example.com',
                                            type: 'مستشار',
                                            status: 'نشط',
                                            joinDate: '2023-11-20',
                                            consultations: 156,
                                        },
                                    ].map((user, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                            data-oid={`user-${index}`}
                                        >
                                            <div
                                                className="flex items-center justify-between"
                                                data-oid={`user-content-${index}`}
                                            >
                                                <div
                                                    className="flex gap-2"
                                                    data-oid={`user-actions-${index}`}
                                                >
                                                    <button
                                                        className="bg-blue-600 text-white px-2 py-1 rounded text-xs"
                                                        data-oid={`edit-${index}`}
                                                    >
                                                        تعديل
                                                    </button>
                                                    <button
                                                        className={`px-2 py-1 rounded text-xs ${user.status === 'محظور' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}
                                                        data-oid={`status-${index}`}
                                                    >
                                                        {user.status === 'محظور'
                                                            ? 'إلغاء الحظر'
                                                            : 'حظر'}
                                                    </button>
                                                </div>
                                                <div
                                                    className="text-right flex-1 mr-3"
                                                    data-oid={`user-info-${index}`}
                                                >
                                                    <div
                                                        className="flex items-center gap-2 mb-1"
                                                        data-oid={`user-header-${index}`}
                                                    >
                                                        <span
                                                            className={`px-2 py-1 rounded-full text-xs ${user.status === 'نشط' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}
                                                            data-oid={`user-status-${index}`}
                                                        >
                                                            {user.status}
                                                        </span>
                                                        <span
                                                            className={`px-2 py-1 rounded-full text-xs ${user.type === 'مستشار' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}
                                                            data-oid={`user-type-${index}`}
                                                        >
                                                            {user.type}
                                                        </span>
                                                    </div>
                                                    <h3
                                                        className="font-bold text-gray-800"
                                                        data-oid={`user-name-${index}`}
                                                    >
                                                        {user.name}
                                                    </h3>
                                                    <p
                                                        className="text-sm text-gray-500"
                                                        data-oid={`user-email-${index}`}
                                                    >
                                                        {user.email}
                                                    </p>
                                                    <div
                                                        className="flex justify-between text-xs text-gray-400 mt-1"
                                                        data-oid={`user-details-${index}`}
                                                    >
                                                        <span
                                                            data-oid={`user-consultations-${index}`}
                                                        >
                                                            {user.consultations} استشارة
                                                        </span>
                                                        <span data-oid={`user-join-${index}`}>
                                                            انضم: {user.joinDate}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'consultants' && (
                            <div className="p-6" data-oid="consultants-tab">
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid="consultants-header"
                                >
                                    <div className="flex gap-2" data-oid="consultants-actions">
                                        <button
                                            className="bg-green-600 text-white px-3 py-1 rounded text-xs"
                                            data-oid="approve-consultant"
                                        >
                                            موافقة معلقة
                                        </button>
                                        <button
                                            className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-xs"
                                            data-oid="export-consultants"
                                        >
                                            تصدير
                                        </button>
                                    </div>
                                    <h2
                                        className="text-lg font-bold text-right"
                                        data-oid="consultants-title"
                                    >
                                        إدارة المستشارين
                                    </h2>
                                </div>

                                {/* Consultant Stats */}
                                <div
                                    className="grid grid-cols-3 gap-2 mb-4"
                                    data-oid="consultant-stats"
                                >
                                    <div
                                        className="bg-green-50 border border-green-200 rounded-lg p-3 text-center"
                                        data-oid="active-consultants"
                                    >
                                        <div
                                            className="text-lg font-bold text-green-600"
                                            data-oid="active-count"
                                        >
                                            142
                                        </div>
                                        <div
                                            className="text-xs text-green-600"
                                            data-oid="active-label"
                                        >
                                            نشط
                                        </div>
                                    </div>
                                    <div
                                        className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-center"
                                        data-oid="pending-consultants"
                                    >
                                        <div
                                            className="text-lg font-bold text-yellow-600"
                                            data-oid="pending-count"
                                        >
                                            14
                                        </div>
                                        <div
                                            className="text-xs text-yellow-600"
                                            data-oid="pending-label"
                                        >
                                            معلق
                                        </div>
                                    </div>
                                    <div
                                        className="bg-red-50 border border-red-200 rounded-lg p-3 text-center"
                                        data-oid="blocked-consultants"
                                    >
                                        <div
                                            className="text-lg font-bold text-red-600"
                                            data-oid="blocked-count"
                                        >
                                            8
                                        </div>
                                        <div
                                            className="text-xs text-red-600"
                                            data-oid="blocked-label"
                                        >
                                            محظور
                                        </div>
                                    </div>
                                </div>

                                {/* Consultants List */}
                                <div className="space-y-3" data-oid="consultants-list">
                                    {[
                                        {
                                            name: 'د. أحمد محمد',
                                            specialty: 'استشاري قانوني',
                                            rating: 4.9,
                                            consultations: 89,
                                            earnings: '12,450',
                                            status: 'نشط',
                                            verified: true,
                                        },
                                        {
                                            name: 'د. فاطمة علي',
                                            specialty: 'استشارية طبية',
                                            rating: 4.8,
                                            consultations: 156,
                                            earnings: '28,900',
                                            status: 'نشط',
                                            verified: true,
                                        },
                                        {
                                            name: 'د. محمد سالم',
                                            specialty: 'استشاري مالي',
                                            rating: 4.7,
                                            consultations: 67,
                                            earnings: '9,800',
                                            status: 'معلق',
                                            verified: false,
                                        },
                                        {
                                            name: 'د. سارة أحمد',
                                            specialty: 'استشارية تقنية',
                                            rating: 4.9,
                                            consultations: 134,
                                            earnings: '19,600',
                                            status: 'نشط',
                                            verified: true,
                                        },
                                    ].map((consultant, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                            data-oid={`consultant-${index}`}
                                        >
                                            <div
                                                className="flex items-center justify-between mb-2"
                                                data-oid={`consultant-header-${index}`}
                                            >
                                                <div
                                                    className="flex gap-2"
                                                    data-oid={`consultant-actions-${index}`}
                                                >
                                                    <button
                                                        className="bg-blue-600 text-white px-2 py-1 rounded text-xs"
                                                        data-oid={`view-${index}`}
                                                    >
                                                        عرض
                                                    </button>
                                                    {consultant.status === 'معلق' && (
                                                        <button
                                                            className="bg-green-600 text-white px-2 py-1 rounded text-xs"
                                                            data-oid={`approve-${index}`}
                                                        >
                                                            موافقة
                                                        </button>
                                                    )}
                                                    <button
                                                        className="bg-red-600 text-white px-2 py-1 rounded text-xs"
                                                        data-oid={`suspend-${index}`}
                                                    >
                                                        إيقاف
                                                    </button>
                                                </div>
                                                <div
                                                    className="flex items-center gap-2"
                                                    data-oid={`consultant-badges-${index}`}
                                                >
                                                    {consultant.verified && (
                                                        <span
                                                            className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs"
                                                            data-oid={`verified-${index}`}
                                                        >
                                                            ✓ موثق
                                                        </span>
                                                    )}
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-xs ${
                                                            consultant.status === 'نشط'
                                                                ? 'bg-green-100 text-green-600'
                                                                : consultant.status === 'معلق'
                                                                  ? 'bg-yellow-100 text-yellow-600'
                                                                  : 'bg-red-100 text-red-600'
                                                        }`}
                                                        data-oid={`consultant-status-${index}`}
                                                    >
                                                        {consultant.status}
                                                    </span>
                                                </div>
                                            </div>
                                            <div
                                                className="text-right"
                                                data-oid={`consultant-info-${index}`}
                                            >
                                                <h3
                                                    className="font-bold text-gray-800"
                                                    data-oid={`consultant-name-${index}`}
                                                >
                                                    {consultant.name}
                                                </h3>
                                                <p
                                                    className="text-sm text-gray-500 mb-2"
                                                    data-oid={`consultant-specialty-${index}`}
                                                >
                                                    {consultant.specialty}
                                                </p>
                                                <div
                                                    className="grid grid-cols-4 gap-2 text-xs"
                                                    data-oid={`consultant-stats-${index}`}
                                                >
                                                    <div
                                                        className="text-center"
                                                        data-oid={`rating-${index}`}
                                                    >
                                                        <div
                                                            className="font-bold text-yellow-600"
                                                            data-oid={`rating-value-${index}`}
                                                        >
                                                            ⭐ {consultant.rating}
                                                        </div>
                                                        <div
                                                            className="text-gray-500"
                                                            data-oid={`rating-label-${index}`}
                                                        >
                                                            التقييم
                                                        </div>
                                                    </div>
                                                    <div
                                                        className="text-center"
                                                        data-oid={`consultations-${index}`}
                                                    >
                                                        <div
                                                            className="font-bold text-blue-600"
                                                            data-oid={`consultations-value-${index}`}
                                                        >
                                                            {consultant.consultations}
                                                        </div>
                                                        <div
                                                            className="text-gray-500"
                                                            data-oid={`consultations-label-${index}`}
                                                        >
                                                            استشارة
                                                        </div>
                                                    </div>
                                                    <div
                                                        className="text-center"
                                                        data-oid={`earnings-${index}`}
                                                    >
                                                        <div
                                                            className="font-bold text-green-600"
                                                            data-oid={`earnings-value-${index}`}
                                                        >
                                                            {consultant.earnings}
                                                        </div>
                                                        <div
                                                            className="text-gray-500"
                                                            data-oid={`earnings-label-${index}`}
                                                        >
                                                            ريال
                                                        </div>
                                                    </div>
                                                    <div
                                                        className="text-center"
                                                        data-oid={`commission-${index}`}
                                                    >
                                                        <div
                                                            className="font-bold text-purple-600"
                                                            data-oid={`commission-value-${index}`}
                                                        >
                                                            15%
                                                        </div>
                                                        <div
                                                            className="text-gray-500"
                                                            data-oid={`commission-label-${index}`}
                                                        >
                                                            عمولة
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'reports' && (
                            <div className="p-6" data-oid="reports-tab">
                                <h2
                                    className="text-lg font-bold text-right mb-4"
                                    data-oid="reports-title"
                                >
                                    التقارير والإحصائيات
                                </h2>

                                {/* Revenue Report */}
                                <div
                                    className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-4 text-white mb-6"
                                    data-oid="revenue-report"
                                >
                                    <div className="text-center" data-oid="revenue-content">
                                        <div className="text-3xl font-bold mb-2" data-oid="5gn0ovn">
                                            485,670 ريال
                                        </div>
                                        <div
                                            className="text-sm opacity-90 mb-2"
                                            data-oid="revenue-period"
                                        >
                                            إجمالي الإيرادات هذا الشهر
                                        </div>
                                        <div
                                            className="flex justify-center items-center gap-4 text-sm"
                                            data-oid="revenue-breakdown"
                                        >
                                            <span data-oid="platform-commission">
                                                عمولة المنصة: 72,850 ريال
                                            </span>
                                            <span data-oid="consultant-earnings">
                                                أرباح المستشارين: 412,820 ريال
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Monthly Reports */}
                                <div className="mb-6" data-oid="monthly-reports">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="monthly-title"
                                    >
                                        التقارير الشهرية
                                    </h3>
                                    <div className="space-y-3" data-oid="monthly-list">
                                        {[
                                            {
                                                month: 'ديسمبر 2024',
                                                users: 2847,
                                                consultations: 1456,
                                                revenue: '485,670',
                                                growth: '+18%',
                                            },
                                            {
                                                month: 'نوفمبر 2024',
                                                users: 2654,
                                                consultations: 1289,
                                                revenue: '412,340',
                                                growth: '+12%',
                                            },
                                            {
                                                month: 'أكتوبر 2024',
                                                users: 2398,
                                                consultations: 1156,
                                                revenue: '368,920',
                                                growth: '+8%',
                                            },
                                        ].map((report, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                                data-oid={`report-${index}`}
                                            >
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid={`report-content-${index}`}
                                                >
                                                    <div
                                                        className="text-left"
                                                        data-oid={`report-stats-${index}`}
                                                    >
                                                        <div
                                                            className="grid grid-cols-3 gap-4 text-sm"
                                                            data-oid={`stats-grid-${index}`}
                                                        >
                                                            <div
                                                                className="text-center"
                                                                data-oid={`users-stat-${index}`}
                                                            >
                                                                <div
                                                                    className="font-bold text-blue-600"
                                                                    data-oid={`users-count-${index}`}
                                                                >
                                                                    {report.users}
                                                                </div>
                                                                <div
                                                                    className="text-gray-500 text-xs"
                                                                    data-oid={`users-label-${index}`}
                                                                >
                                                                    مستخدم
                                                                </div>
                                                            </div>
                                                            <div
                                                                className="text-center"
                                                                data-oid={`consultations-stat-${index}`}
                                                            >
                                                                <div
                                                                    className="font-bold text-green-600"
                                                                    data-oid={`consultations-count-${index}`}
                                                                >
                                                                    {report.consultations}
                                                                </div>
                                                                <div
                                                                    className="text-gray-500 text-xs"
                                                                    data-oid={`consultations-label-${index}`}
                                                                >
                                                                    استشارة
                                                                </div>
                                                            </div>
                                                            <div
                                                                className="text-center"
                                                                data-oid={`revenue-stat-${index}`}
                                                            >
                                                                <div
                                                                    className="font-bold text-purple-600"
                                                                    data-oid={`revenue-amount-${index}`}
                                                                >
                                                                    {report.revenue}
                                                                </div>
                                                                <div
                                                                    className="text-gray-500 text-xs"
                                                                    data-oid={`revenue-label-${index}`}
                                                                >
                                                                    ريال
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="text-center mt-2"
                                                            data-oid={`growth-${index}`}
                                                        >
                                                            <span
                                                                className="text-xs text-green-600 font-bold"
                                                                data-oid={`growth-value-${index}`}
                                                            >
                                                                {report.growth}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div
                                                        className="text-right"
                                                        data-oid={`report-header-${index}`}
                                                    >
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid={`month-${index}`}
                                                        >
                                                            {report.month}
                                                        </h3>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Category Performance */}
                                <div className="mb-6" data-oid="category-performance">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="category-title"
                                    >
                                        أداء التخصصات
                                    </h3>
                                    <div className="space-y-3" data-oid="category-list">
                                        {[
                                            {
                                                name: 'الاستشارات القانونية',
                                                consultations: 456,
                                                revenue: '68,400',
                                                consultants: 23,
                                                color: 'bg-blue-500',
                                            },
                                            {
                                                name: 'الاستشارات الطبية',
                                                consultations: 389,
                                                revenue: '77,800',
                                                consultants: 18,
                                                color: 'bg-green-500',
                                            },
                                            {
                                                name: 'الاستشارات المالية',
                                                consultations: 334,
                                                revenue: '60,120',
                                                consultants: 15,
                                                color: 'bg-yellow-500',
                                            },
                                            {
                                                name: 'الاستشارات التقنية',
                                                consultations: 277,
                                                revenue: '55,400',
                                                consultants: 12,
                                                color: 'bg-purple-500',
                                            },
                                        ].map((category, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                                data-oid={`category-${index}`}
                                            >
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid={`category-content-${index}`}
                                                >
                                                    <div
                                                        className="grid grid-cols-3 gap-4 text-sm"
                                                        data-oid={`category-stats-${index}`}
                                                    >
                                                        <div
                                                            className="text-center"
                                                            data-oid={`category-consultations-${index}`}
                                                        >
                                                            <div
                                                                className="font-bold text-gray-800"
                                                                data-oid={`consultations-num-${index}`}
                                                            >
                                                                {category.consultations}
                                                            </div>
                                                            <div
                                                                className="text-gray-500 text-xs"
                                                                data-oid={`consultations-text-${index}`}
                                                            >
                                                                استشارة
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="text-center"
                                                            data-oid={`category-revenue-${index}`}
                                                        >
                                                            <div
                                                                className="font-bold text-green-600"
                                                                data-oid={`revenue-num-${index}`}
                                                            >
                                                                {category.revenue}
                                                            </div>
                                                            <div
                                                                className="text-gray-500 text-xs"
                                                                data-oid={`revenue-text-${index}`}
                                                            >
                                                                ريال
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="text-center"
                                                            data-oid={`category-consultants-${index}`}
                                                        >
                                                            <div
                                                                className="font-bold text-blue-600"
                                                                data-oid={`consultants-num-${index}`}
                                                            >
                                                                {category.consultants}
                                                            </div>
                                                            <div
                                                                className="text-gray-500 text-xs"
                                                                data-oid={`consultants-text-${index}`}
                                                            >
                                                                مستشار
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div
                                                        className="text-right flex items-center gap-3"
                                                        data-oid={`category-header-${index}`}
                                                    >
                                                        <div data-oid={`category-info-${index}`}>
                                                            <h3
                                                                className="font-bold text-gray-800"
                                                                data-oid={`category-name-${index}`}
                                                            >
                                                                {category.name}
                                                            </h3>
                                                        </div>
                                                        <div
                                                            className={`w-4 h-4 ${category.color} rounded-full`}
                                                            data-oid={`category-color-${index}`}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'settings' && (
                            <div className="p-6" data-oid="settings-tab">
                                <h2
                                    className="text-lg font-bold text-right mb-4"
                                    data-oid="settings-title"
                                >
                                    إعدادات النظام
                                </h2>

                                {/* Platform Settings */}
                                <div className="mb-6" data-oid="platform-settings">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="platform-title"
                                    >
                                        إعدادات المنصة
                                    </h3>
                                    <div className="space-y-3" data-oid="platform-list">
                                        {[
                                            {
                                                title: 'عمولة المنصة',
                                                value: '15%',
                                                description: 'النسبة المئوية من كل استشارة',
                                            },
                                            {
                                                title: 'الحد الأدنى للسحب',
                                                value: '100 ريال',
                                                description: 'أقل مبلغ يمكن للمستشار سحبه',
                                            },
                                            {
                                                title: 'مدة الاستشارة الافتراضية',
                                                value: '30 دقيقة',
                                                description: 'المدة الافتراضية لكل جلسة استشارة',
                                            },
                                            {
                                                title: 'عدد المحاولات المسموحة',
                                                value: '3 مرات',
                                                description: 'عدد محاولات تسجيل الدخول الخاطئة',
                                            },
                                        ].map((setting, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                                data-oid={`setting-${index}`}
                                            >
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid={`setting-content-${index}`}
                                                >
                                                    <button
                                                        className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
                                                        data-oid={`edit-setting-${index}`}
                                                    >
                                                        تعديل
                                                    </button>
                                                    <div
                                                        className="text-right flex-1 mr-3"
                                                        data-oid={`setting-info-${index}`}
                                                    >
                                                        <div
                                                            className="flex items-center gap-2 mb-1"
                                                            data-oid={`setting-header-${index}`}
                                                        >
                                                            <span
                                                                className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs font-bold"
                                                                data-oid={`setting-value-${index}`}
                                                            >
                                                                {setting.value}
                                                            </span>
                                                            <h3
                                                                className="font-bold text-gray-800"
                                                                data-oid={`setting-title-${index}`}
                                                            >
                                                                {setting.title}
                                                            </h3>
                                                        </div>
                                                        <p
                                                            className="text-sm text-gray-500"
                                                            data-oid={`setting-desc-${index}`}
                                                        >
                                                            {setting.description}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Security Settings */}
                                <div className="mb-6" data-oid="security-settings">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="security-title"
                                    >
                                        إعدادات الأمان
                                    </h3>
                                    <div className="space-y-3" data-oid="security-list">
                                        {[
                                            {
                                                title: 'المصادقة الثنائية',
                                                enabled: true,
                                                description: 'تفعيل المصادقة الثنائية للمدراء',
                                            },
                                            {
                                                title: 'تشفير البيانات',
                                                enabled: true,
                                                description: 'تشفير جميع البيانات الحساسة',
                                            },
                                            {
                                                title: 'سجل الأنشطة',
                                                enabled: true,
                                                description: 'تسجيل جميع العمليات الإدارية',
                                            },
                                            {
                                                title: 'النسخ الاحتياطي التلقائي',
                                                enabled: false,
                                                description: 'إنشاء نسخة احتياطية يومياً',
                                            },
                                        ].map((security, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                                data-oid={`security-${index}`}
                                            >
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid={`security-content-${index}`}
                                                >
                                                    <button
                                                        className={`px-3 py-1 rounded text-xs ${security.enabled ? 'bg-green-600 text-white' : 'bg-gray-600 text-white'}`}
                                                        data-oid={`toggle-security-${index}`}
                                                    >
                                                        {security.enabled ? 'مفعل' : 'معطل'}
                                                    </button>
                                                    <div
                                                        className="text-right flex-1 mr-3"
                                                        data-oid={`security-info-${index}`}
                                                    >
                                                        <h3
                                                            className="font-bold text-gray-800 mb-1"
                                                            data-oid={`security-title-${index}`}
                                                        >
                                                            {security.title}
                                                        </h3>
                                                        <p
                                                            className="text-sm text-gray-500"
                                                            data-oid={`security-desc-${index}`}
                                                        >
                                                            {security.description}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* System Maintenance */}
                                <div className="mb-6" data-oid="maintenance-settings">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="maintenance-title"
                                    >
                                        صيانة النظام
                                    </h3>
                                    <div
                                        className="grid grid-cols-2 gap-3"
                                        data-oid="maintenance-actions"
                                    >
                                        <button
                                            className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center hover:bg-blue-100 transition-colors"
                                            data-oid="clear-cache"
                                        >
                                            <div className="text-2xl mb-2" data-oid="cache-icon">
                                                🗑️
                                            </div>
                                            <div
                                                className="text-sm font-medium text-blue-600"
                                                data-oid="cache-text"
                                            >
                                                مسح الذاكرة المؤقتة
                                            </div>
                                        </button>
                                        <button
                                            className="bg-green-50 border border-green-200 rounded-xl p-4 text-center hover:bg-green-100 transition-colors"
                                            data-oid="backup-data"
                                        >
                                            <div className="text-2xl mb-2" data-oid="backup-icon">
                                                💾
                                            </div>
                                            <div
                                                className="text-sm font-medium text-green-600"
                                                data-oid="backup-text"
                                            >
                                                نسخة احتياطية
                                            </div>
                                        </button>
                                        <button
                                            className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center hover:bg-yellow-100 transition-colors"
                                            data-oid="update-system"
                                        >
                                            <div className="text-2xl mb-2" data-oid="update-icon">
                                                🔄
                                            </div>
                                            <div
                                                className="text-sm font-medium text-yellow-600"
                                                data-oid="update-text"
                                            >
                                                تحديث النظام
                                            </div>
                                        </button>
                                        <button
                                            className="bg-red-50 border border-red-200 rounded-xl p-4 text-center hover:bg-red-100 transition-colors"
                                            data-oid="maintenance-mode"
                                        >
                                            <div
                                                className="text-2xl mb-2"
                                                data-oid="maintenance-icon"
                                            >
                                                ⚠️
                                            </div>
                                            <div
                                                className="text-sm font-medium text-red-600"
                                                data-oid="maintenance-text"
                                            >
                                                وضع الصيانة
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Bottom Navigation */}
                    <div className="border-t border-gray-200 bg-white" data-oid="admin-nav">
                        <div className="flex justify-around py-2" data-oid="nav-container">
                            {[
                                { id: 'overview', icon: '📊', label: 'نظرة عامة' },
                                { id: 'users', icon: '👥', label: 'المستخدمين' },
                                { id: 'consultants', icon: '👨‍💼', label: 'المستشارين' },
                                { id: 'reports', icon: '📈', label: 'التقارير' },
                                { id: 'settings', icon: '⚙️', label: 'الإعدادات' },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex flex-col items-center py-2 px-2 rounded-lg ${
                                        activeTab === tab.id
                                            ? 'text-red-600 bg-red-50'
                                            : 'text-gray-500'
                                    }`}
                                    data-oid={`nav-${tab.id}`}
                                >
                                    <span className="text-lg mb-1" data-oid={`nav-icon-${tab.id}`}>
                                        {tab.icon}
                                    </span>
                                    <span
                                        className="text-xs font-medium"
                                        data-oid={`nav-label-${tab.id}`}
                                    >
                                        {tab.label}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
