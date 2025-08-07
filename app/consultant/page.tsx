'use client';

import { useState } from 'react';

export default function ConsultantDashboard() {
    const [activeTab, setActiveTab] = useState('dashboard');

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="0.ukz3d"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="ton:68g"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="y3bzes4"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="i8bj.5t"
                    >
                        <span data-oid="s-v64nb">9:41</span>
                        <div className="flex gap-1" data-oid="fws9syr">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="0bkp-u7"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="2by5tfn"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="uxpu-tw"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white"
                        data-oid="jkaiq6d"
                    >
                        <div className="flex items-center justify-between mb-2" data-oid="ou3s1dx">
                            <button className="relative text-white" data-oid="u4kkg2_">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="fk2a7zy"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 17h5l-5 5v-5z"
                                        data-oid="d3mdi8."
                                    />
                                </svg>
                                <div
                                    className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center"
                                    data-oid="-e_rq:h"
                                >
                                    <span
                                        className="text-xs text-white font-bold"
                                        data-oid="pmobmj1"
                                    >
                                        5
                                    </span>
                                </div>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="xqyepeh">
                                لوحة المستشار
                            </h1>
                            <button className="text-white" data-oid="zw3:9sj">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="dx5v:e2"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                                        data-oid=".dk2i.b"
                                    />

                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                        data-oid="u.c_yia"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-green-100 text-sm" data-oid="fzqj-n6">
                            إدارة استشاراتك وعملائك
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="ky9lyvu">
                        {activeTab === 'dashboard' && (
                            <div className="p-6" data-oid="jc8rjs8">
                                {/* Stats Cards */}
                                <div className="grid grid-cols-2 gap-3 mb-6" data-oid="oljw0r0">
                                    <div
                                        className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white"
                                        data-oid="zgg8_bv"
                                    >
                                        <div className="text-2xl font-bold" data-oid="tw9zov0">
                                            24
                                        </div>
                                        <div className="text-sm opacity-90" data-oid="a-a1tqq">
                                            استشارات اليوم
                                        </div>
                                    </div>
                                    <div
                                        className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white"
                                        data-oid="02i..0x"
                                    >
                                        <div className="text-2xl font-bold" data-oid="tsc8d7p">
                                            3,200
                                        </div>
                                        <div className="text-sm opacity-90" data-oid="9cr0hjo">
                                            ريال هذا الشهر
                                        </div>
                                    </div>
                                    <div
                                        className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-4 text-white"
                                        data-oid="genx98r"
                                    >
                                        <div className="text-2xl font-bold" data-oid="m2hjt94">
                                            4.9
                                        </div>
                                        <div className="text-sm opacity-90" data-oid="iwlgddr">
                                            التقييم العام
                                        </div>
                                    </div>
                                    <div
                                        className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-4 text-white"
                                        data-oid="1-n:tcq"
                                    >
                                        <div className="text-2xl font-bold" data-oid="wrdc_a8">
                                            156
                                        </div>
                                        <div className="text-sm opacity-90" data-oid="y-ml0rn">
                                            عميل نشط
                                        </div>
                                    </div>
                                </div>

                                {/* Today's Schedule */}
                                <div className="mb-6" data-oid="e46hzjl">
                                    <div
                                        className="flex items-center justify-between mb-3"
                                        data-oid="9qdnohw"
                                    >
                                        <button
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="6fcjsgl"
                                        >
                                            عرض الكل
                                        </button>
                                        <h2
                                            className="text-lg font-bold text-right"
                                            data-oid="gvd64tb"
                                        >
                                            جدول اليوم
                                        </h2>
                                    </div>
                                    <div className="space-y-3" data-oid="iz514ym">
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
                                                data-oid="x82xk6q"
                                            >
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid="l3nwqgn"
                                                >
                                                    <div
                                                        className="flex items-center gap-2"
                                                        data-oid="o-4rc50"
                                                    >
                                                        <span
                                                            className={`px-2 py-1 rounded-full text-xs ${
                                                                appointment.status === 'confirmed'
                                                                    ? 'bg-green-100 text-green-600'
                                                                    : 'bg-yellow-100 text-yellow-600'
                                                            }`}
                                                            data-oid="9_c:abd"
                                                        >
                                                            {appointment.status === 'confirmed'
                                                                ? 'مؤكد'
                                                                : 'في الانتظار'}
                                                        </span>
                                                        <span
                                                            className="text-sm text-gray-500"
                                                            data-oid="sw-efzt"
                                                        >
                                                            {appointment.time}
                                                        </span>
                                                    </div>
                                                    <div className="text-right" data-oid="1l6b1w5">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid="9imkuht"
                                                        >
                                                            {appointment.client}
                                                        </h3>
                                                        <p
                                                            className="text-sm text-gray-500"
                                                            data-oid="ibjrokd"
                                                        >
                                                            {appointment.type}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Quick Actions */}
                                <div className="mb-6" data-oid="tua.lwf">
                                    <h2
                                        className="text-lg font-bold text-right mb-3"
                                        data-oid="rn:cf2q"
                                    >
                                        إجراءات سريعة
                                    </h2>
                                    <div className="grid grid-cols-2 gap-3" data-oid="9lq6e7y">
                                        <button
                                            onClick={() =>
                                                (window.location.href = '/consultant/appointments')
                                            }
                                            className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center"
                                            data-oid="gfq:8.c"
                                        >
                                            <div className="text-2xl mb-2" data-oid="_5j36n4">
                                                📅
                                            </div>
                                            <div
                                                className="text-sm font-medium text-blue-600"
                                                data-oid="awhrfhw"
                                            >
                                                إدارة المواعيد
                                            </div>
                                        </button>
                                        <button
                                            onClick={() =>
                                                (window.location.href = '/consultant/clients')
                                            }
                                            className="bg-green-50 border border-green-200 rounded-xl p-4 text-center"
                                            data-oid="7:c9f6i"
                                        >
                                            <div className="text-2xl mb-2" data-oid="-l-h:05">
                                                👥
                                            </div>
                                            <div
                                                className="text-sm font-medium text-green-600"
                                                data-oid="lew8.:r"
                                            >
                                                إدارة العملاء
                                            </div>
                                        </button>
                                        <button
                                            onClick={() =>
                                                (window.location.href = '/consultant/earnings')
                                            }
                                            className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-center"
                                            data-oid=":3k2vx2"
                                        >
                                            <div className="text-2xl mb-2" data-oid="gqrgd2z">
                                                💰
                                            </div>
                                            <div
                                                className="text-sm font-medium text-purple-600"
                                                data-oid="r9fve56"
                                            >
                                                تقارير الأرباح
                                            </div>
                                        </button>
                                        <button
                                            onClick={() =>
                                                (window.location.href = '/consultant/availability')
                                            }
                                            className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center"
                                            data-oid="rh6pr.x"
                                        >
                                            <div className="text-2xl mb-2" data-oid="9ecpo0f">
                                                ⚙️
                                            </div>
                                            <div
                                                className="text-sm font-medium text-orange-600"
                                                data-oid="c9vz8p."
                                            >
                                                الإعدادات
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'appointments' && (
                            <div className="p-6" data-oid="8nov-j7">
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid=":wzlfg5"
                                >
                                    <button
                                        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
                                        data-oid="qgpltz8"
                                    >
                                        + موعد جديد
                                    </button>
                                    <h2 className="text-lg font-bold text-right" data-oid="qfy317b">
                                        المواعيد
                                    </h2>
                                </div>

                                {/* Filter Tabs */}
                                <div className="flex gap-2 mb-4" data-oid="xee3z4w">
                                    {['الكل', 'اليوم', 'هذا الأسبوع', 'مؤكد', 'في الانتظار'].map(
                                        (filter, index) => (
                                            <button
                                                key={index}
                                                className={`px-3 py-1 rounded-full text-sm ${
                                                    index === 0
                                                        ? 'bg-blue-600 text-white'
                                                        : 'bg-gray-100 text-gray-600'
                                                }`}
                                                data-oid="w3as60v"
                                            >
                                                {filter}
                                            </button>
                                        ),
                                    )}
                                </div>

                                <div className="space-y-3" data-oid="0l0_ni9">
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
                                            data-oid="xz4nhn8"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-2"
                                                data-oid="ebtr73y"
                                            >
                                                <div
                                                    className="flex items-center gap-2"
                                                    data-oid="9dijda4"
                                                >
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-xs ${
                                                            appointment.status === 'confirmed'
                                                                ? 'bg-green-100 text-green-600'
                                                                : 'bg-yellow-100 text-yellow-600'
                                                        }`}
                                                        data-oid="8s:owp5"
                                                    >
                                                        {appointment.status === 'confirmed'
                                                            ? 'مؤكد'
                                                            : 'في الانتظار'}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="9hy95cq"
                                                    >
                                                        {appointment.date} - {appointment.time}
                                                    </span>
                                                </div>
                                                <div className="text-right" data-oid=":xt1d5w">
                                                    <h3
                                                        className="font-bold text-gray-800"
                                                        data-oid="xs08rg4"
                                                    >
                                                        {appointment.client}
                                                    </h3>
                                                    <p
                                                        className="text-sm text-gray-500"
                                                        data-oid="gn:3718"
                                                    >
                                                        {appointment.type}
                                                    </p>
                                                </div>
                                            </div>
                                            <div
                                                className="flex items-center justify-between"
                                                data-oid="a22ger0"
                                            >
                                                <div className="flex gap-2" data-oid="fb2pst0">
                                                    <button
                                                        className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
                                                        data-oid="iuqzsh2"
                                                    >
                                                        تأكيد
                                                    </button>
                                                    <button
                                                        className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-xs"
                                                        data-oid="8bgr8qi"
                                                    >
                                                        تعديل
                                                    </button>
                                                </div>
                                                <span
                                                    className="text-lg font-bold text-green-600"
                                                    data-oid="0b16pvr"
                                                >
                                                    {appointment.price}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'clients' && (
                            <div className="p-6" data-oid="-v0p9pm">
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid="35s-h5u"
                                >
                                    <div className="relative" data-oid="dvlh50d">
                                        <input
                                            type="text"
                                            placeholder="البحث عن عميل..."
                                            className="w-48 p-2 pr-8 border border-gray-200 rounded-lg bg-gray-50 text-right text-sm"
                                            data-oid="bvnj:md"
                                        />

                                        <svg
                                            className="w-4 h-4 absolute right-2 top-2.5 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="vw-pkud"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                                data-oid="wohl1uf"
                                            />
                                        </svg>
                                    </div>
                                    <h2 className="text-lg font-bold text-right" data-oid="cc7viur">
                                        العملاء
                                    </h2>
                                </div>

                                <div className="space-y-3" data-oid=".6x1_rb">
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
                                            data-oid="kbk1-ze"
                                        >
                                            <div
                                                className="flex items-center justify-between"
                                                data-oid="ib9gcdx"
                                            >
                                                <div
                                                    className="flex items-center gap-3"
                                                    data-oid="-l1n4rh"
                                                >
                                                    <div
                                                        className="flex flex-col items-center"
                                                        data-oid="rfjykhb"
                                                    >
                                                        <button
                                                            className="bg-blue-600 text-white p-2 rounded-lg text-xs mb-1"
                                                            data-oid="zl31je3"
                                                        >
                                                            💬
                                                        </button>
                                                        <button
                                                            className="bg-green-600 text-white p-2 rounded-lg text-xs"
                                                            data-oid="_w7ruav"
                                                        >
                                                            📞
                                                        </button>
                                                    </div>
                                                    <div className="text-left" data-oid="i:los5-">
                                                        <div
                                                            className="flex items-center gap-1 mb-1"
                                                            data-oid="7g9t_yj"
                                                        >
                                                            {[...Array(client.rating)].map(
                                                                (_, i) => (
                                                                    <span
                                                                        key={i}
                                                                        className="text-yellow-400 text-xs"
                                                                        data-oid="-lc..03"
                                                                    >
                                                                        ⭐
                                                                    </span>
                                                                ),
                                                            )}
                                                        </div>
                                                        <p
                                                            className="text-xs text-gray-500"
                                                            data-oid="rtp1slv"
                                                        >
                                                            {client.consultations} استشارات
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-500"
                                                            data-oid="500h.zq"
                                                        >
                                                            آخر زيارة: {client.lastVisit}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right" data-oid="kz_a.lb">
                                                    <div
                                                        className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm mb-2"
                                                        data-oid="zmaiync"
                                                    >
                                                        {client.name.charAt(0)}
                                                    </div>
                                                    <h3
                                                        className="font-bold text-gray-800 text-sm"
                                                        data-oid="-j6vtju"
                                                    >
                                                        {client.name}
                                                    </h3>
                                                    <p
                                                        className="text-xs text-gray-500"
                                                        data-oid="vafn-m7"
                                                    >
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
                            <div className="p-6" data-oid="nj5:2jl">
                                <h2
                                    className="text-lg font-bold text-right mb-4"
                                    data-oid="xgwpwu7"
                                >
                                    الأرباح والتقارير
                                </h2>

                                {/* Earnings Summary */}
                                <div
                                    className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-4 text-white mb-6"
                                    data-oid="tcfj7xf"
                                >
                                    <div className="text-center" data-oid="l1ysr08">
                                        <div className="text-3xl font-bold mb-2" data-oid="sdc4ee6">
                                            12,450 ريال
                                        </div>
                                        <div className="text-sm opacity-90" data-oid="e9b5y81">
                                            إجمالي الأرباح هذا الشهر
                                        </div>
                                        <div
                                            className="flex justify-center items-center gap-2 mt-2"
                                            data-oid="z9ffedh"
                                        >
                                            <span className="text-xs" data-oid="0:6cvmk">
                                                +15% من الشهر الماضي
                                            </span>
                                            <span className="text-green-200" data-oid="mb0997v">
                                                📈
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Monthly Breakdown */}
                                <div className="mb-6" data-oid="s22g4su">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="zgo6oa:"
                                    >
                                        تفصيل الأرباح الشهرية
                                    </h3>
                                    <div className="space-y-3" data-oid="6eny5os">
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
                                                data-oid="rlxi9bi"
                                            >
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid="5fuleat"
                                                >
                                                    <div className="text-left" data-oid="u.o43f:">
                                                        <div
                                                            className="text-lg font-bold text-green-600"
                                                            data-oid=".zmztmf"
                                                        >
                                                            {month.amount} ريال
                                                        </div>
                                                        <div
                                                            className="text-sm text-gray-500"
                                                            data-oid="fka42w2"
                                                        >
                                                            {month.consultations} استشارة
                                                        </div>
                                                        <div
                                                            className="text-xs text-green-600"
                                                            data-oid="r1.iuzs"
                                                        >
                                                            {month.growth}
                                                        </div>
                                                    </div>
                                                    <div className="text-right" data-oid="_l9kj4m">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid="4guxxub"
                                                        >
                                                            {month.month}
                                                        </h3>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Payment Methods */}
                                <div className="mb-6" data-oid="zoz75zp">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="tib2nzp"
                                    >
                                        طرق استلام الأرباح
                                    </h3>
                                    <div className="space-y-3" data-oid="9rm2s.x">
                                        <div
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                            data-oid="-u243j-"
                                        >
                                            <div
                                                className="flex items-center justify-between"
                                                data-oid="e052xum"
                                            >
                                                <button
                                                    className="text-blue-600 text-sm"
                                                    data-oid="pgiz0z5"
                                                >
                                                    تعديل
                                                </button>
                                                <div
                                                    className="flex items-center gap-3"
                                                    data-oid="elia2e3"
                                                >
                                                    <div className="text-right" data-oid="d_u6g9.">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid="as5j.xy"
                                                        >
                                                            البنك الأهلي
                                                        </h3>
                                                        <p
                                                            className="text-sm text-gray-500"
                                                            data-oid="1tr_k0a"
                                                        >
                                                            **** **** **** 1234
                                                        </p>
                                                    </div>
                                                    <div
                                                        className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center"
                                                        data-oid="h0x15ad"
                                                    >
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
                    <div className="border-t border-gray-200 bg-white" data-oid="a5i592:">
                        <div className="flex justify-around py-2" data-oid="evmevyp">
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
                                    data-oid="m_zs6h5"
                                >
                                    <span className="text-lg mb-1" data-oid="xmvy9ea">
                                        {tab.icon}
                                    </span>
                                    <span className="text-xs font-medium" data-oid="rs3:.po">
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
