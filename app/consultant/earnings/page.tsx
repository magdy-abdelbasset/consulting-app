'use client';

import { useState } from 'react';

export default function ConsultantEarnings() {
    const [activeTab, setActiveTab] = useState('overview');

    const monthlyData = [
        {
            month: 'ديسمبر 2024',
            amount: 12450,
            consultations: 62,
            growth: '+15%',
            color: 'text-green-600',
        },
        {
            month: 'نوفمبر 2024',
            amount: 10820,
            consultations: 54,
            growth: '+8%',
            color: 'text-green-600',
        },
        {
            month: 'أكتوبر 2024',
            amount: 9960,
            consultations: 49,
            growth: '+12%',
            color: 'text-green-600',
        },
        {
            month: 'سبتمبر 2024',
            amount: 8890,
            consultations: 44,
            growth: '-3%',
            color: 'text-red-600',
        },
        {
            month: 'أغسطس 2024',
            amount: 9180,
            consultations: 46,
            growth: '+7%',
            color: 'text-green-600',
        },
        {
            month: 'يوليو 2024',
            amount: 8560,
            consultations: 43,
            growth: '+5%',
            color: 'text-green-600',
        },
    ];

    const weeklyData = [
        { week: 'هذا الأسبوع', amount: 2850, consultations: 14, days: 7 },
        { week: 'الأسبوع الماضي', amount: 3200, consultations: 16, days: 7 },
        { week: 'قبل أسبوعين', amount: 2950, consultations: 15, days: 7 },
        { week: 'قبل 3 أسابيع', amount: 3100, consultations: 15, days: 7 },
    ];

    const paymentMethods = [
        { name: 'البنك الأهلي', number: '**** **** **** 1234', type: 'حساب جاري', status: 'نشط' },
        { name: 'بنك الراجحي', number: '**** **** **** 5678', type: 'حساب توفير', status: 'نشط' },
        { name: 'محفظة STC Pay', number: '+966501234567', type: 'محفظة رقمية', status: 'معلق' },
    ];

    const transactions = [
        {
            date: '2024-01-15',
            client: 'أحمد محمد',
            amount: 150,
            type: 'استشارة قانونية',
            status: 'مكتمل',
        },
        {
            date: '2024-01-14',
            client: 'فاطمة علي',
            amount: 200,
            type: 'استشارة طبية',
            status: 'مكتمل',
        },
        {
            date: '2024-01-13',
            client: 'محمد سالم',
            amount: 180,
            type: 'استشارة مالية',
            status: 'معلق',
        },
        {
            date: '2024-01-12',
            client: 'سارة أحمد',
            amount: 220,
            type: 'استشارة تقنية',
            status: 'مكتمل',
        },
        {
            date: '2024-01-11',
            client: 'علي محمد',
            amount: 150,
            type: 'استشارة قانونية',
            status: 'مكتمل',
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4">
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
                            <h1 className="text-xl font-bold">الأرباح والتقارير</h1>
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
                                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-green-100 text-sm">
                            تتبع أرباحك ومعاملاتك المالية
                        </p>
                    </div>

                    {/* Tab Navigation */}
                    <div className="px-4 py-2 border-b border-gray-200">
                        <div className="flex gap-2">
                            {[
                                { id: 'overview', label: 'نظرة عامة' },
                                { id: 'monthly', label: 'شهري' },
                                { id: 'transactions', label: 'المعاملات' },
                                { id: 'payments', label: 'الدفع' },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-3 py-2 rounded-lg text-sm font-medium ${
                                        activeTab === tab.id
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-100 text-gray-600'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto p-4">
                        {activeTab === 'overview' && (
                            <div>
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

                                {/* Quick Stats */}
                                <div className="grid grid-cols-2 gap-3 mb-6">
                                    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-blue-600">
                                                62
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                استشارة هذا الشهر
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-green-600">
                                                201
                                            </div>
                                            <div className="text-sm text-gray-500">متوسط السعر</div>
                                        </div>
                                    </div>
                                    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-purple-600">
                                                4.9
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                التقييم العام
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-orange-600">
                                                85%
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                معدل الإنجاز
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Weekly Performance */}
                                <div className="mb-6">
                                    <h3 className="font-bold text-gray-800 mb-3 text-right">
                                        الأداء الأسبوعي
                                    </h3>
                                    <div className="space-y-3">
                                        {weeklyData.map((week, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="text-left">
                                                        <div className="text-lg font-bold text-green-600">
                                                            {week.amount} ريال
                                                        </div>
                                                        <div className="text-sm text-gray-500">
                                                            {week.consultations} استشارة
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <h3 className="font-bold text-gray-800">
                                                            {week.week}
                                                        </h3>
                                                        <div className="text-sm text-gray-500">
                                                            متوسط:{' '}
                                                            {Math.round(week.amount / week.days)}{' '}
                                                            ريال/يوم
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'monthly' && (
                            <div>
                                <h3 className="font-bold text-gray-800 mb-4 text-right">
                                    تفصيل الأرباح الشهرية
                                </h3>
                                <div className="space-y-3">
                                    {monthlyData.map((month, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="text-left">
                                                    <div className="text-lg font-bold text-green-600">
                                                        {month.amount.toLocaleString()} ريال
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        {month.consultations} استشارة
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <h3 className="font-bold text-gray-800">
                                                        {month.month}
                                                    </h3>
                                                    <div
                                                        className={`text-sm font-medium ${month.color}`}
                                                    >
                                                        {month.growth}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="bg-gray-100 rounded-full h-2">
                                                <div
                                                    className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full"
                                                    style={{
                                                        width: `${Math.min((month.amount / 15000) * 100, 100)}%`,
                                                    }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'transactions' && (
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <button className="text-blue-600 text-sm font-medium">
                                        تصدير التقرير
                                    </button>
                                    <h3 className="font-bold text-gray-800 text-right">
                                        المعاملات الأخيرة
                                    </h3>
                                </div>
                                <div className="space-y-3">
                                    {transactions.map((transaction, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-xs ${
                                                            transaction.status === 'مكتمل'
                                                                ? 'bg-green-100 text-green-600'
                                                                : 'bg-yellow-100 text-yellow-600'
                                                        }`}
                                                    >
                                                        {transaction.status}
                                                    </span>
                                                    <span className="text-sm text-gray-500">
                                                        {new Date(
                                                            transaction.date,
                                                        ).toLocaleDateString('ar-SA')}
                                                    </span>
                                                </div>
                                                <div className="text-right">
                                                    <h3 className="font-bold text-gray-800 text-sm">
                                                        {transaction.client}
                                                    </h3>
                                                    <p className="text-xs text-gray-500">
                                                        {transaction.type}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <div className="text-lg font-bold text-green-600">
                                                    {transaction.amount} ريال
                                                </div>
                                                <button className="text-blue-600 text-sm">
                                                    عرض التفاصيل
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'payments' && (
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">
                                        + إضافة طريقة دفع
                                    </button>
                                    <h3 className="font-bold text-gray-800 text-right">
                                        طرق استلام الأرباح
                                    </h3>
                                </div>
                                <div className="space-y-3 mb-6">
                                    {paymentMethods.map((method, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-xs ${
                                                            method.status === 'نشط'
                                                                ? 'bg-green-100 text-green-600'
                                                                : 'bg-yellow-100 text-yellow-600'
                                                        }`}
                                                    >
                                                        {method.status}
                                                    </span>
                                                    <button className="text-blue-600 text-sm">
                                                        تعديل
                                                    </button>
                                                </div>
                                                <div className="text-right">
                                                    <h3 className="font-bold text-gray-800">
                                                        {method.name}
                                                    </h3>
                                                    <p className="text-sm text-gray-500">
                                                        {method.number}
                                                    </p>
                                                    <p className="text-xs text-gray-400">
                                                        {method.type}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Withdrawal Request */}
                                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-4 border border-green-200">
                                    <h4 className="font-bold text-gray-800 mb-3 text-right">
                                        طلب سحب الأرباح
                                    </h4>
                                    <div className="space-y-3">
                                        <div>
                                            <label className="block text-right text-sm font-medium text-gray-700 mb-2">
                                                المبلغ المتاح للسحب: 12,450 ريال
                                            </label>
                                            <input
                                                type="number"
                                                placeholder="أدخل المبلغ المراد سحبه"
                                                className="w-full p-3 border border-gray-200 rounded-xl text-right"
                                            />
                                        </div>
                                        <button className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 rounded-xl font-medium">
                                            طلب السحب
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
