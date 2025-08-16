'use client';

import { useState } from 'react';

export default function ConsultantDashboard() {
    const [activeTab, setActiveTab] = useState('dashboard');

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
                    <div className="px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white">
                        <div className="flex items-center justify-between mb-2">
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
                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
                                    <span className="text-xs text-white font-bold">5</span>
                                </div>
                            </button>
                            <h1 className="text-xl font-bold">لوحة المستشار</h1>
                            <button className="text-white">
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
                        <p className="text-center text-green-100 text-sm">
                            إدارة استشاراتك وعملائك
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto">
                        {activeTab === 'dashboard' && (
                            <div className="p-6">
                                {/* Stats Cards */}
                                <div className="grid grid-cols-2 gap-3 mb-6">
                                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white">
                                        <div className="text-2xl font-bold">24</div>
                                        <div className="text-sm opacity-90">استشارات اليوم</div>
                                    </div>
                                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white">
                                        <div className="text-2xl font-bold">3,200</div>
                                        <div className="text-sm opacity-90">ريال هذا الشهر</div>
                                    </div>
                                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-4 text-white">
                                        <div className="text-2xl font-bold">4.9</div>
                                        <div className="text-sm opacity-90">التقييم العام</div>
                                    </div>
                                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-4 text-white">
                                        <div className="text-2xl font-bold">156</div>
                                        <div className="text-sm opacity-90">عميل نشط</div>
                                    </div>
                                </div>

                                {/* Today's Schedule */}
                                <div className="mb-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <button className="text-blue-600 text-sm font-medium">
                                            عرض الكل
                                        </button>
                                        <h2 className="text-lg font-bold text-right">جدول اليوم</h2>
                                    </div>
                                    <div className="space-y-3">
                                        {[
                                            {
                                                time: '10:00 ص',
                                                client: 'أحمد محمد',
                                                type: 'استشارة قانونية',
                                                status: 'confirmed',
                                            },
                                            {
                                                time: '2:00 م',
                                                client: 'فاطمة علي',
                                                type: 'استشارة طبية',
                                                status: 'pending',
                                            },
                                            {
                                                time: '4:30 م',
                                                client: 'محمد سالم',
                                                type: 'استشارة مالية',
                                                status: 'confirmed',
                                            },
                                        ].map((appointment, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2">
                                                        <span
                                                            className={`px-2 py-1 rounded-full text-xs ${
                                                                appointment.status === 'confirmed'
                                                                    ? 'bg-green-100 text-green-600'
                                                                    : 'bg-yellow-100 text-yellow-600'
                                                            }`}
                                                        >
                                                            {appointment.status === 'confirmed'
                                                                ? 'مؤكد'
                                                                : 'في الانتظار'}
                                                        </span>
                                                        <span className="text-sm text-gray-500">
                                                            {appointment.time}
                                                        </span>
                                                    </div>
                                                    <div className="text-right">
                                                        <h3 className="font-bold text-gray-800">
                                                            {appointment.client}
                                                        </h3>
                                                        <p className="text-sm text-gray-500">
                                                            {appointment.type}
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
                                            onClick={() =>
                                                (window.location.href = '/consultant/appointments')
                                            }
                                            className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center"
                                        >
                                            <div className="text-2xl mb-2">📅</div>
                                            <div className="text-sm font-medium text-blue-600">
                                                إدارة المواعيد
                                            </div>
                                        </button>
                                        <button
                                            onClick={() =>
                                                (window.location.href = '/consultant/clients')
                                            }
                                            className="bg-green-50 border border-green-200 rounded-xl p-4 text-center"
                                        >
                                            <div className="text-2xl mb-2">👥</div>
                                            <div className="text-sm font-medium text-green-600">
                                                إدارة العملاء
                                            </div>
                                        </button>
                                        <button
                                            onClick={() =>
                                                (window.location.href = '/consultant/earnings')
                                            }
                                            className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-center"
                                        >
                                            <div className="text-2xl mb-2">💰</div>
                                            <div className="text-sm font-medium text-purple-600">
                                                تقارير الأرباح
                                            </div>
                                        </button>
                                        <button
                                            onClick={() =>
                                                (window.location.href = '/consultant/availability')
                                            }
                                            className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center"
                                        >
                                            <div className="text-2xl mb-2">⚙️</div>
                                            <div className="text-sm font-medium text-orange-600">
                                                الإعدادات
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'appointments' && (
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">
                                        + موعد جديد
                                    </button>
                                    <h2 className="text-lg font-bold text-right">المواعيد</h2>
                                </div>

                                {/* Filter Tabs */}
                                <div className="flex gap-2 mb-4">
                                    {['الكل', 'اليوم', 'هذا الأسبوع', 'مؤكد', 'في الانتظار'].map(
                                        (filter, index) => (
                                            <button
                                                key={index}
                                                className={`px-3 py-1 rounded-full text-sm ${
                                                    index === 0
                                                        ? 'bg-blue-600 text-white'
                                                        : 'bg-gray-100 text-gray-600'
                                                }`}
                                            >
                                                {filter}
                                            </button>
                                        ),
                                    )}
                                </div>

                                <div className="space-y-3">
                                    {[
                                        {
                                            date: 'اليوم',
                                            time: '10:00 ص',
                                            client: 'أحمد محمد',
                                            type: 'استشارة قانونية',
                                            price: '150 ريال',
                                            status: 'confirmed',
                                        },
                                        {
                                            date: 'اليوم',
                                            time: '2:00 م',
                                            client: 'فاطمة علي',
                                            type: 'استشارة طبية',
                                            price: '200 ريال',
                                            status: 'pending',
                                        },
                                        {
                                            date: 'غداً',
                                            time: '11:00 ص',
                                            client: 'محمد سالم',
                                            type: 'استشارة مالية',
                                            price: '180 ريال',
                                            status: 'confirmed',
                                        },
                                        {
                                            date: 'غداً',
                                            time: '3:00 م',
                                            client: 'سارة أحمد',
                                            type: 'استشارة تقنية',
                                            price: '220 ريال',
                                            status: 'pending',
                                        },
                                    ].map((appointment, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-xs ${
                                                            appointment.status === 'confirmed'
                                                                ? 'bg-green-100 text-green-600'
                                                                : 'bg-yellow-100 text-yellow-600'
                                                        }`}
                                                    >
                                                        {appointment.status === 'confirmed'
                                                            ? 'مؤكد'
                                                            : 'في الانتظار'}
                                                    </span>
                                                    <span className="text-sm text-gray-500">
                                                        {appointment.date} - {appointment.time}
                                                    </span>
                                                </div>
                                                <div className="text-right">
                                                    <h3 className="font-bold text-gray-800">
                                                        {appointment.client}
                                                    </h3>
                                                    <p className="text-sm text-gray-500">
                                                        {appointment.type}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <div className="flex gap-2">
                                                    <button className="bg-blue-600 text-white px-3 py-1 rounded text-xs">
                                                        تأكيد
                                                    </button>
                                                    <button className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-xs">
                                                        تعديل
                                                    </button>
                                                </div>
                                                <span className="text-lg font-bold text-green-600">
                                                    {appointment.price}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'clients' && (
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="البحث عن عميل..."
                                            className="w-48 p-2 pr-8 border border-gray-200 rounded-lg bg-gray-50 text-right text-sm"
                                        />

                                        <svg
                                            className="w-4 h-4 absolute right-2 top-2.5 text-gray-400"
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
                                    <h2 className="text-lg font-bold text-right">العملاء</h2>
                                </div>

                                <div className="space-y-3">
                                    {[
                                        {
                                            name: 'أحمد محمد',
                                            consultations: 5,
                                            lastVisit: 'اليوم',
                                            rating: 5,
                                            phone: '+966501234567',
                                        },
                                        {
                                            name: 'فاطمة علي',
                                            consultations: 3,
                                            lastVisit: 'أمس',
                                            rating: 4,
                                            phone: '+966507654321',
                                        },
                                        {
                                            name: 'محمد سالم',
                                            consultations: 8,
                                            lastVisit: '3 أيام',
                                            rating: 5,
                                            phone: '+966509876543',
                                        },
                                        {
                                            name: 'سارة أحمد',
                                            consultations: 2,
                                            lastVisit: 'أسبوع',
                                            rating: 4,
                                            phone: '+966502468135',
                                        },
                                    ].map((client, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex flex-col items-center">
                                                        <button className="bg-blue-600 text-white p-2 rounded-lg text-xs mb-1">
                                                            💬
                                                        </button>
                                                        <button className="bg-green-600 text-white p-2 rounded-lg text-xs">
                                                            📞
                                                        </button>
                                                    </div>
                                                    <div className="text-left">
                                                        <div className="flex items-center gap-1 mb-1">
                                                            {[...Array(client.rating)].map(
                                                                (_, i) => (
                                                                    <span
                                                                        key={i}
                                                                        className="text-yellow-400 text-xs"
                                                                    >
                                                                        ⭐
                                                                    </span>
                                                                ),
                                                            )}
                                                        </div>
                                                        <p className="text-xs text-gray-500">
                                                            {client.consultations} استشارات
                                                        </p>
                                                        <p className="text-xs text-gray-500">
                                                            آخر زيارة: {client.lastVisit}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm mb-2">
                                                        {client.name.charAt(0)}
                                                    </div>
                                                    <h3 className="font-bold text-gray-800 text-sm">
                                                        {client.name}
                                                    </h3>
                                                    <p className="text-xs text-gray-500">
                                                        {client.phone}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'earnings' && (
                            <div className="p-6">
                                <h2 className="text-lg font-bold text-right mb-4">
                                    الأرباح والتقارير
                                </h2>

                                {/* Earnings Summary */}
                                <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-4 text-white mb-6">
                                    <div className="text-center">
                                        <div className="text-3xl font-bold mb-2">12,450 ريال</div>
                                        <div className="text-sm opacity-90">
                                            إجمالي الأرباح هذا الشهر
                                        </div>
                                        <div className="flex justify-center items-center gap-2 mt-2">
                                            <span className="text-xs">+15% من الشهر الماضي</span>
                                            <span className="text-green-200">📈</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Monthly Breakdown */}
                                <div className="mb-6">
                                    <h3 className="font-bold text-gray-800 mb-3 text-right">
                                        تفصيل الأرباح الشهرية
                                    </h3>
                                    <div className="space-y-3">
                                        {[
                                            {
                                                month: 'ديسمبر 2024',
                                                amount: '12,450',
                                                consultations: 62,
                                                growth: '+15%',
                                            },
                                            {
                                                month: 'نوفمبر 2024',
                                                amount: '10,820',
                                                consultations: 54,
                                                growth: '+8%',
                                            },
                                            {
                                                month: 'أكتوبر 2024',
                                                amount: '9,960',
                                                consultations: 49,
                                                growth: '+12%',
                                            },
                                        ].map((month, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="text-left">
                                                        <div className="text-lg font-bold text-green-600">
                                                            {month.amount} ريال
                                                        </div>
                                                        <div className="text-sm text-gray-500">
                                                            {month.consultations} استشارة
                                                        </div>
                                                        <div className="text-xs text-green-600">
                                                            {month.growth}
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <h3 className="font-bold text-gray-800">
                                                            {month.month}
                                                        </h3>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Payment Methods */}
                                <div className="mb-6">
                                    <h3 className="font-bold text-gray-800 mb-3 text-right">
                                        طرق استلام الأرباح
                                    </h3>
                                    <div className="space-y-3">
                                        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                            <div className="flex items-center justify-between">
                                                <button className="text-blue-600 text-sm">
                                                    تعديل
                                                </button>
                                                <div className="flex items-center gap-3">
                                                    <div className="text-right">
                                                        <h3 className="font-bold text-gray-800">
                                                            البنك الأهلي
                                                        </h3>
                                                        <p className="text-sm text-gray-500">
                                                            **** **** **** 1234
                                                        </p>
                                                    </div>
                                                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                                        🏦
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Bottom Navigation */}
                    <div className="border-t border-gray-200 bg-white">
                        <div className="flex justify-around py-2">
                            {[
                                { id: 'dashboard', icon: '📊', label: 'الرئيسية' },
                                { id: 'appointments', icon: '📅', label: 'المواعيد' },
                                { id: 'clients', icon: '👥', label: 'العملاء' },
                                { id: 'earnings', icon: '💰', label: 'الأرباح' },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex flex-col items-center py-2 px-3 rounded-lg ${
                                        activeTab === tab.id
                                            ? 'text-green-600 bg-green-50'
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
