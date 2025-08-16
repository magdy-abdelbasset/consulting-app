'use client';

import { useState } from 'react';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('overview');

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
                            <div className="w-4 h-2 bg-green-500 rounded-sm"></div>
                            <div className="w-4 h-2 bg-green-500 rounded-sm"></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div className="px-6 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white">
                        <div className="flex items-center justify-between mb-2">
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
                            <h1 className="text-xl font-bold">لوحة الإدارة</h1>
                            <button className="relative text-white">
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
                                        d="M15 17h5l-5 5v-5z"
                                    />
                                </svg>
                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full flex items-center justify-center">
                                    <span className="text-xs text-white font-bold">12</span>
                                </div>
                            </button>
                        </div>
                        <p className="text-center text-red-100 text-sm">
                            إدارة شاملة للمنصة والتطبيقات
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto">
                        {activeTab === 'overview' && (
                            <div className="p-6">
                                {/* Platform Stats */}
                                <div className="grid grid-cols-2 gap-3 mb-6">
                                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white">
                                        <div className="text-2xl font-bold">2,847</div>
                                        <div className="text-sm opacity-90">إجمالي المستخدمين</div>
                                    </div>
                                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white">
                                        <div className="text-2xl font-bold">156</div>
                                        <div className="text-sm opacity-90">المستشارين النشطين</div>
                                    </div>
                                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-4 text-white">
                                        <div className="text-2xl font-bold">12,456</div>
                                        <div className="text-sm opacity-90">إجمالي الاستشارات</div>
                                    </div>
                                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-4 text-white">
                                        <div className="text-2xl font-bold">485K</div>
                                        <div className="text-sm opacity-90">الإيرادات (ريال)</div>
                                    </div>
                                </div>

                                {/* Recent Activities */}
                                <div className="mb-6">
                                    <h2 className="text-lg font-bold text-right mb-3">
                                        الأنشطة الأخيرة
                                    </h2>
                                    <div className="space-y-3">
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
                                            >
                                                <div className="flex items-center justify-between">
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-xs ${activity.color}`}
                                                    >
                                                        {activity.time}
                                                    </span>
                                                    <div className="text-right flex-1 mr-3">
                                                        <p className="text-sm text-gray-800">
                                                            {activity.message}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Quick Actions */}
                                <div className="mb-6">
                                    <h2 className="text-lg font-bold text-right mb-3">
                                        إجراءات سريعة
                                    </h2>
                                    <div className="grid grid-cols-2 gap-3">
                                        <button
                                            onClick={() => setActiveTab('users')}
                                            className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center hover:bg-blue-100 transition-colors"
                                        >
                                            <div className="text-2xl mb-2">👥</div>
                                            <div className="text-sm font-medium text-blue-600">
                                                إدارة المستخدمين
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => setActiveTab('consultants')}
                                            className="bg-green-50 border border-green-200 rounded-xl p-4 text-center hover:bg-green-100 transition-colors"
                                        >
                                            <div className="text-2xl mb-2">👨‍💼</div>
                                            <div className="text-sm font-medium text-green-600">
                                                إدارة المستشارين
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => setActiveTab('reports')}
                                            className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-center hover:bg-purple-100 transition-colors"
                                        >
                                            <div className="text-2xl mb-2">📊</div>
                                            <div className="text-sm font-medium text-purple-600">
                                                التقارير والإحصائيات
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => setActiveTab('settings')}
                                            className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center hover:bg-orange-100 transition-colors"
                                        >
                                            <div className="text-2xl mb-2">⚙️</div>
                                            <div className="text-sm font-medium text-orange-600">
                                                إعدادات النظام
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'users' && (
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex gap-2">
                                        <button className="bg-blue-600 text-white px-3 py-1 rounded text-xs">
                                            + مستخدم جديد
                                        </button>
                                        <button className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-xs">
                                            تصدير
                                        </button>
                                    </div>
                                    <h2 className="text-lg font-bold text-right">
                                        إدارة المستخدمين
                                    </h2>
                                </div>

                                {/* Search and Filter */}
                                <div className="mb-4">
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="البحث عن مستخدم..."
                                            className="w-full p-3 pr-10 border border-gray-200 rounded-xl bg-gray-50 text-right"
                                        />

                                        <svg
                                            className="w-5 h-5 absolute right-3 top-3.5 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                            />
                                        </svg>
                                    </div>
                                </div>

                                {/* Filter Tabs */}
                                <div className="flex gap-2 mb-4 overflow-x-auto">
                                    {['الكل', 'العملاء', 'المستشارين', 'نشط', 'محظور', 'جديد'].map(
                                        (filter, index) => (
                                            <button
                                                key={index}
                                                className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${
                                                    index === 0
                                                        ? 'bg-red-600 text-white'
                                                        : 'bg-gray-100 text-gray-600'
                                                }`}
                                            >
                                                {filter}
                                            </button>
                                        ),
                                    )}
                                </div>

                                {/* Users List */}
                                <div className="space-y-3">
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
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex gap-2">
                                                    <button className="bg-blue-600 text-white px-2 py-1 rounded text-xs">
                                                        تعديل
                                                    </button>
                                                    <button
                                                        className={`px-2 py-1 rounded text-xs ${user.status === 'محظور' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}
                                                    >
                                                        {user.status === 'محظور'
                                                            ? 'إلغاء الحظر'
                                                            : 'حظر'}
                                                    </button>
                                                </div>
                                                <div className="text-right flex-1 mr-3">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span
                                                            className={`px-2 py-1 rounded-full text-xs ${user.status === 'نشط' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}
                                                        >
                                                            {user.status}
                                                        </span>
                                                        <span
                                                            className={`px-2 py-1 rounded-full text-xs ${user.type === 'مستشار' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}
                                                        >
                                                            {user.type}
                                                        </span>
                                                    </div>
                                                    <h3 className="font-bold text-gray-800">
                                                        {user.name}
                                                    </h3>
                                                    <p className="text-sm text-gray-500">
                                                        {user.email}
                                                    </p>
                                                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                                                        <span>{user.consultations} استشارة</span>
                                                        <span>انضم: {user.joinDate}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'consultants' && (
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex gap-2">
                                        <button className="bg-green-600 text-white px-3 py-1 rounded text-xs">
                                            موافقة معلقة
                                        </button>
                                        <button className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-xs">
                                            تصدير
                                        </button>
                                    </div>
                                    <h2 className="text-lg font-bold text-right">
                                        إدارة المستشارين
                                    </h2>
                                </div>

                                {/* Consultant Stats */}
                                <div className="grid grid-cols-3 gap-2 mb-4">
                                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                                        <div className="text-lg font-bold text-green-600">142</div>
                                        <div className="text-xs text-green-600">نشط</div>
                                    </div>
                                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-center">
                                        <div className="text-lg font-bold text-yellow-600">14</div>
                                        <div className="text-xs text-yellow-600">معلق</div>
                                    </div>
                                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
                                        <div className="text-lg font-bold text-red-600">8</div>
                                        <div className="text-xs text-red-600">محظور</div>
                                    </div>
                                </div>

                                {/* Consultants List */}
                                <div className="space-y-3">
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
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex gap-2">
                                                    <button className="bg-blue-600 text-white px-2 py-1 rounded text-xs">
                                                        عرض
                                                    </button>
                                                    {consultant.status === 'معلق' && (
                                                        <button className="bg-green-600 text-white px-2 py-1 rounded text-xs">
                                                            موافقة
                                                        </button>
                                                    )}
                                                    <button className="bg-red-600 text-white px-2 py-1 rounded text-xs">
                                                        إيقاف
                                                    </button>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    {consultant.verified && (
                                                        <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs">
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
                                                    >
                                                        {consultant.status}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <h3 className="font-bold text-gray-800">
                                                    {consultant.name}
                                                </h3>
                                                <p className="text-sm text-gray-500 mb-2">
                                                    {consultant.specialty}
                                                </p>
                                                <div className="grid grid-cols-4 gap-2 text-xs">
                                                    <div className="text-center">
                                                        <div className="font-bold text-yellow-600">
                                                            ⭐ {consultant.rating}
                                                        </div>
                                                        <div className="text-gray-500">التقييم</div>
                                                    </div>
                                                    <div className="text-center">
                                                        <div className="font-bold text-blue-600">
                                                            {consultant.consultations}
                                                        </div>
                                                        <div className="text-gray-500">استشارة</div>
                                                    </div>
                                                    <div className="text-center">
                                                        <div className="font-bold text-green-600">
                                                            {consultant.earnings}
                                                        </div>
                                                        <div className="text-gray-500">ريال</div>
                                                    </div>
                                                    <div className="text-center">
                                                        <div className="font-bold text-purple-600">
                                                            15%
                                                        </div>
                                                        <div className="text-gray-500">عمولة</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'reports' && (
                            <div className="p-6">
                                <h2 className="text-lg font-bold text-right mb-4">
                                    التقارير والإحصائيات
                                </h2>

                                {/* Revenue Report */}
                                <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-4 text-white mb-6">
                                    <div className="text-center">
                                        <div className="text-3xl font-bold mb-2">485,670 ريال</div>
                                        <div className="text-sm opacity-90 mb-2">
                                            إجمالي الإيرادات هذا الشهر
                                        </div>
                                        <div className="flex justify-center items-center gap-4 text-sm">
                                            <span>عمولة المنصة: 72,850 ريال</span>
                                            <span>أرباح المستشارين: 412,820 ريال</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Monthly Reports */}
                                <div className="mb-6">
                                    <h3 className="font-bold text-gray-800 mb-3 text-right">
                                        التقارير الشهرية
                                    </h3>
                                    <div className="space-y-3">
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
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="text-left">
                                                        <div className="grid grid-cols-3 gap-4 text-sm">
                                                            <div className="text-center">
                                                                <div className="font-bold text-blue-600">
                                                                    {report.users}
                                                                </div>
                                                                <div className="text-gray-500 text-xs">
                                                                    مستخدم
                                                                </div>
                                                            </div>
                                                            <div className="text-center">
                                                                <div className="font-bold text-green-600">
                                                                    {report.consultations}
                                                                </div>
                                                                <div className="text-gray-500 text-xs">
                                                                    استشارة
                                                                </div>
                                                            </div>
                                                            <div className="text-center">
                                                                <div className="font-bold text-purple-600">
                                                                    {report.revenue}
                                                                </div>
                                                                <div className="text-gray-500 text-xs">
                                                                    ريال
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="text-center mt-2">
                                                            <span className="text-xs text-green-600 font-bold">
                                                                {report.growth}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <h3 className="font-bold text-gray-800">
                                                            {report.month}
                                                        </h3>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Category Performance */}
                                <div className="mb-6">
                                    <h3 className="font-bold text-gray-800 mb-3 text-right">
                                        أداء التخصصات
                                    </h3>
                                    <div className="space-y-3">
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
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="grid grid-cols-3 gap-4 text-sm">
                                                        <div className="text-center">
                                                            <div className="font-bold text-gray-800">
                                                                {category.consultations}
                                                            </div>
                                                            <div className="text-gray-500 text-xs">
                                                                استشارة
                                                            </div>
                                                        </div>
                                                        <div className="text-center">
                                                            <div className="font-bold text-green-600">
                                                                {category.revenue}
                                                            </div>
                                                            <div className="text-gray-500 text-xs">
                                                                ريال
                                                            </div>
                                                        </div>
                                                        <div className="text-center">
                                                            <div className="font-bold text-blue-600">
                                                                {category.consultants}
                                                            </div>
                                                            <div className="text-gray-500 text-xs">
                                                                مستشار
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right flex items-center gap-3">
                                                        <div>
                                                            <h3 className="font-bold text-gray-800">
                                                                {category.name}
                                                            </h3>
                                                        </div>
                                                        <div
                                                            className={`w-4 h-4 ${category.color} rounded-full`}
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
                            <div className="p-6">
                                <h2 className="text-lg font-bold text-right mb-4">
                                    إعدادات النظام
                                </h2>

                                {/* Platform Settings */}
                                <div className="mb-6">
                                    <h3 className="font-bold text-gray-800 mb-3 text-right">
                                        إعدادات المنصة
                                    </h3>
                                    <div className="space-y-3">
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
                                            >
                                                <div className="flex items-center justify-between">
                                                    <button className="bg-blue-600 text-white px-3 py-1 rounded text-xs">
                                                        تعديل
                                                    </button>
                                                    <div className="text-right flex-1 mr-3">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs font-bold">
                                                                {setting.value}
                                                            </span>
                                                            <h3 className="font-bold text-gray-800">
                                                                {setting.title}
                                                            </h3>
                                                        </div>
                                                        <p className="text-sm text-gray-500">
                                                            {setting.description}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Security Settings */}
                                <div className="mb-6">
                                    <h3 className="font-bold text-gray-800 mb-3 text-right">
                                        إعدادات الأمان
                                    </h3>
                                    <div className="space-y-3">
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
                                            >
                                                <div className="flex items-center justify-between">
                                                    <button
                                                        className={`px-3 py-1 rounded text-xs ${security.enabled ? 'bg-green-600 text-white' : 'bg-gray-600 text-white'}`}
                                                    >
                                                        {security.enabled ? 'مفعل' : 'معطل'}
                                                    </button>
                                                    <div className="text-right flex-1 mr-3">
                                                        <h3 className="font-bold text-gray-800 mb-1">
                                                            {security.title}
                                                        </h3>
                                                        <p className="text-sm text-gray-500">
                                                            {security.description}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* System Maintenance */}
                                <div className="mb-6">
                                    <h3 className="font-bold text-gray-800 mb-3 text-right">
                                        صيانة النظام
                                    </h3>
                                    <div className="grid grid-cols-2 gap-3">
                                        <button className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center hover:bg-blue-100 transition-colors">
                                            <div className="text-2xl mb-2">🗑️</div>
                                            <div className="text-sm font-medium text-blue-600">
                                                مسح الذاكرة المؤقتة
                                            </div>
                                        </button>
                                        <button className="bg-green-50 border border-green-200 rounded-xl p-4 text-center hover:bg-green-100 transition-colors">
                                            <div className="text-2xl mb-2">💾</div>
                                            <div className="text-sm font-medium text-green-600">
                                                نسخة احتياطية
                                            </div>
                                        </button>
                                        <button className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center hover:bg-yellow-100 transition-colors">
                                            <div className="text-2xl mb-2">🔄</div>
                                            <div className="text-sm font-medium text-yellow-600">
                                                تحديث النظام
                                            </div>
                                        </button>
                                        <button className="bg-red-50 border border-red-200 rounded-xl p-4 text-center hover:bg-red-100 transition-colors">
                                            <div className="text-2xl mb-2">⚠️</div>
                                            <div className="text-sm font-medium text-red-600">
                                                وضع الصيانة
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Bottom Navigation */}
                    <div className="border-t border-gray-200 bg-white">
                        <div className="flex justify-around py-2">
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
                                >
                                    <span className="text-lg mb-1">{tab.icon}</span>
                                    <span className="text-xs font-medium">{tab.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
