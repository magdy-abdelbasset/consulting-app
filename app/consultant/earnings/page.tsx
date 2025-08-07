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
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="9wnmr.b"
        >
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="wi2wgi5"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="kyk-f11"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="62i010g"
                    >
                        <span data-oid="jwn8phs">9:41</span>
                        <div className="flex gap-1" data-oid=":-zbxpy">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="ndkkanp"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="o9b42hv"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="od66lz_"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white"
                        data-oid="syufdpf"
                    >
                        <div className="flex items-center justify-between mb-2" data-oid="uy:00ui">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="d7vhj3e"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="1wslh4q"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="lnt2yur"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="8zrbs7b">
                                الأرباح والتقارير
                            </h1>
                            <button className="text-white" data-oid="a9ogb5q">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="io5.t:2"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                        data-oid=":c3hmsd"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-green-100 text-sm" data-oid="fm6iqu6">
                            تتبع أرباحك ومعاملاتك المالية
                        </p>
                    </div>

                    {/* Tab Navigation */}
                    <div className="px-4 py-2 border-b border-gray-200" data-oid="3rzyxyd">
                        <div className="flex gap-2" data-oid="1p0up9t">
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
                                    data-oid="t0y1rz4"
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto p-4" data-oid="-nqhp4a">
                        {activeTab === 'overview' && (
                            <div data-oid="7gvrzms">
                                {/* Earnings Summary */}
                                <div
                                    className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-4 text-white mb-6"
                                    data-oid="jcfpys_"
                                >
                                    <div className="text-center" data-oid="5ux9w1e">
                                        <div className="text-3xl font-bold mb-2" data-oid="hs0s.c5">
                                            12,450 ريال
                                        </div>
                                        <div className="text-sm opacity-90" data-oid="spoi.:3">
                                            إجمالي الأرباح هذا الشهر
                                        </div>
                                        <div
                                            className="flex justify-center items-center gap-2 mt-2"
                                            data-oid="4zfkbma"
                                        >
                                            <span className="text-xs" data-oid="7bvpa.l">
                                                +15% من الشهر الماضي
                                            </span>
                                            <span className="text-green-200" data-oid="2ajxem-">
                                                📈
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Stats */}
                                <div className="grid grid-cols-2 gap-3 mb-6" data-oid="x-y3o8k">
                                    <div
                                        className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                        data-oid="q1nk09m"
                                    >
                                        <div className="text-center" data-oid="asul7w8">
                                            <div
                                                className="text-2xl font-bold text-blue-600"
                                                data-oid="qukq6hz"
                                            >
                                                62
                                            </div>
                                            <div
                                                className="text-sm text-gray-500"
                                                data-oid="h_xgd5b"
                                            >
                                                استشارة هذا الشهر
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                        data-oid="3ytime5"
                                    >
                                        <div className="text-center" data-oid=".uoq4r_">
                                            <div
                                                className="text-2xl font-bold text-green-600"
                                                data-oid="eh26t85"
                                            >
                                                201
                                            </div>
                                            <div
                                                className="text-sm text-gray-500"
                                                data-oid="2x5jc_g"
                                            >
                                                متوسط السعر
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                        data-oid="i9m0:7p"
                                    >
                                        <div className="text-center" data-oid="ru7f3pf">
                                            <div
                                                className="text-2xl font-bold text-purple-600"
                                                data-oid="t2upa6u"
                                            >
                                                4.9
                                            </div>
                                            <div
                                                className="text-sm text-gray-500"
                                                data-oid="kc2atiq"
                                            >
                                                التقييم العام
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                        data-oid="ftopwuv"
                                    >
                                        <div className="text-center" data-oid="wzuie2_">
                                            <div
                                                className="text-2xl font-bold text-orange-600"
                                                data-oid="u43zpiz"
                                            >
                                                85%
                                            </div>
                                            <div
                                                className="text-sm text-gray-500"
                                                data-oid=":g-:ka2"
                                            >
                                                معدل الإنجاز
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Weekly Performance */}
                                <div className="mb-6" data-oid="vs8a_s6">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="99o.2d0"
                                    >
                                        الأداء الأسبوعي
                                    </h3>
                                    <div className="space-y-3" data-oid="v8_r6zm">
                                        {weeklyData.map((week, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                                data-oid="8n7mgoe"
                                            >
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid="ex5r.6l"
                                                >
                                                    <div className="text-left" data-oid="z.sybqu">
                                                        <div
                                                            className="text-lg font-bold text-green-600"
                                                            data-oid="11lhgiu"
                                                        >
                                                            {week.amount} ريال
                                                        </div>
                                                        <div
                                                            className="text-sm text-gray-500"
                                                            data-oid="vt7ofwh"
                                                        >
                                                            {week.consultations} استشارة
                                                        </div>
                                                    </div>
                                                    <div className="text-right" data-oid="oa0ne8f">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid="fw578wm"
                                                        >
                                                            {week.week}
                                                        </h3>
                                                        <div
                                                            className="text-sm text-gray-500"
                                                            data-oid="j-6be8-"
                                                        >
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
                            <div data-oid=".t7hg9-">
                                <h3
                                    className="font-bold text-gray-800 mb-4 text-right"
                                    data-oid="qx.1dsw"
                                >
                                    تفصيل الأرباح الشهرية
                                </h3>
                                <div className="space-y-3" data-oid="hcj5w.h">
                                    {monthlyData.map((month, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                            data-oid="w9x85yn"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-2"
                                                data-oid="7:6-ehe"
                                            >
                                                <div className="text-left" data-oid="qoju.nq">
                                                    <div
                                                        className="text-lg font-bold text-green-600"
                                                        data-oid="vg28g:k"
                                                    >
                                                        {month.amount.toLocaleString()} ريال
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="k0:8485"
                                                    >
                                                        {month.consultations} استشارة
                                                    </div>
                                                </div>
                                                <div className="text-right" data-oid="ukde_:u">
                                                    <h3
                                                        className="font-bold text-gray-800"
                                                        data-oid="ho3pua0"
                                                    >
                                                        {month.month}
                                                    </h3>
                                                    <div
                                                        className={`text-sm font-medium ${month.color}`}
                                                        data-oid="mf7ul2s"
                                                    >
                                                        {month.growth}
                                                    </div>
                                                </div>
                                            </div>
                                            <div
                                                className="bg-gray-100 rounded-full h-2"
                                                data-oid="gnnl2ai"
                                            >
                                                <div
                                                    className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full"
                                                    style={{
                                                        width: `${Math.min((month.amount / 15000) * 100, 100)}%`,
                                                    }}
                                                    data-oid=":.97anm"
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'transactions' && (
                            <div data-oid="-sokliv">
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid="8oisvpj"
                                >
                                    <button
                                        className="text-blue-600 text-sm font-medium"
                                        data-oid="_l5r-y3"
                                    >
                                        تصدير التقرير
                                    </button>
                                    <h3
                                        className="font-bold text-gray-800 text-right"
                                        data-oid=":9kf-gk"
                                    >
                                        المعاملات الأخيرة
                                    </h3>
                                </div>
                                <div className="space-y-3" data-oid="_gy3vwc">
                                    {transactions.map((transaction, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                            data-oid="y-_-bkm"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-2"
                                                data-oid="3ma-wok"
                                            >
                                                <div
                                                    className="flex items-center gap-2"
                                                    data-oid="hl9p3uv"
                                                >
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-xs ${
                                                            transaction.status === 'مكتمل'
                                                                ? 'bg-green-100 text-green-600'
                                                                : 'bg-yellow-100 text-yellow-600'
                                                        }`}
                                                        data-oid="h63bdet"
                                                    >
                                                        {transaction.status}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="va4225f"
                                                    >
                                                        {new Date(
                                                            transaction.date,
                                                        ).toLocaleDateString('ar-SA')}
                                                    </span>
                                                </div>
                                                <div className="text-right" data-oid="8hcjs83">
                                                    <h3
                                                        className="font-bold text-gray-800 text-sm"
                                                        data-oid="9ixps75"
                                                    >
                                                        {transaction.client}
                                                    </h3>
                                                    <p
                                                        className="text-xs text-gray-500"
                                                        data-oid="uc9ppe2"
                                                    >
                                                        {transaction.type}
                                                    </p>
                                                </div>
                                            </div>
                                            <div
                                                className="flex items-center justify-between"
                                                data-oid=":vo_2-7"
                                            >
                                                <div
                                                    className="text-lg font-bold text-green-600"
                                                    data-oid="1ybtdac"
                                                >
                                                    {transaction.amount} ريال
                                                </div>
                                                <button
                                                    className="text-blue-600 text-sm"
                                                    data-oid="6nyfya:"
                                                >
                                                    عرض التفاصيل
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'payments' && (
                            <div data-oid="-d7hywn">
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid="y5xp.kl"
                                >
                                    <button
                                        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
                                        data-oid="2lsq5g7"
                                    >
                                        + إضافة طريقة دفع
                                    </button>
                                    <h3
                                        className="font-bold text-gray-800 text-right"
                                        data-oid="78dahza"
                                    >
                                        طرق استلام الأرباح
                                    </h3>
                                </div>
                                <div className="space-y-3 mb-6" data-oid=":u6vlp4">
                                    {paymentMethods.map((method, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                            data-oid="5zx5kno"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-2"
                                                data-oid="3hkryrx"
                                            >
                                                <div
                                                    className="flex items-center gap-2"
                                                    data-oid="4n6tkw7"
                                                >
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-xs ${
                                                            method.status === 'نشط'
                                                                ? 'bg-green-100 text-green-600'
                                                                : 'bg-yellow-100 text-yellow-600'
                                                        }`}
                                                        data-oid="w5fw5ko"
                                                    >
                                                        {method.status}
                                                    </span>
                                                    <button
                                                        className="text-blue-600 text-sm"
                                                        data-oid="_c-d73h"
                                                    >
                                                        تعديل
                                                    </button>
                                                </div>
                                                <div className="text-right" data-oid="11xkk4m">
                                                    <h3
                                                        className="font-bold text-gray-800"
                                                        data-oid="yh64tv3"
                                                    >
                                                        {method.name}
                                                    </h3>
                                                    <p
                                                        className="text-sm text-gray-500"
                                                        data-oid="0a-o0gg"
                                                    >
                                                        {method.number}
                                                    </p>
                                                    <p
                                                        className="text-xs text-gray-400"
                                                        data-oid="b5kbb8z"
                                                    >
                                                        {method.type}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Withdrawal Request */}
                                <div
                                    className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-4 border border-green-200"
                                    data-oid="n:v5i7w"
                                >
                                    <h4
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="g4fwfo4"
                                    >
                                        طلب سحب الأرباح
                                    </h4>
                                    <div className="space-y-3" data-oid="xephmrm">
                                        <div data-oid="0f_ba6d">
                                            <label
                                                className="block text-right text-sm font-medium text-gray-700 mb-2"
                                                data-oid="3-kh-51"
                                            >
                                                المبلغ المتاح للسحب: 12,450 ريال
                                            </label>
                                            <input
                                                type="number"
                                                placeholder="أدخل المبلغ المراد سحبه"
                                                className="w-full p-3 border border-gray-200 rounded-xl text-right"
                                                data-oid="cmwleq1"
                                            />
                                        </div>
                                        <button
                                            className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 rounded-xl font-medium"
                                            data-oid="hq3ybil"
                                        >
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
