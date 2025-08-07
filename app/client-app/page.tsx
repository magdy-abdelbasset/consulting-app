'use client';

import { useState } from 'react';

export default function ClientApp() {
    const [activeTab, setActiveTab] = useState('home');

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="y:qjeku"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="3lxkgcx"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="rh96yw3"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="0oz4.c3"
                    >
                        <span data-oid="u2h2y85">9:41</span>
                        <div className="flex gap-1" data-oid="hwd2d19">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="1k9f09_"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="o8c7k_l"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="b7es35b"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="19:4_qp"
                    >
                        <div className="flex items-center justify-between mb-2" data-oid="b9f9gyl">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="s_4irqg"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="-udvhm4"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="ls7cq87"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="h71pjch">
                                استشارتي
                            </h1>
                            <button
                                onClick={() => (window.location.href = '/reviews')}
                                className="text-white"
                                data-oid="1wy:v_u"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="b9y3ygb"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                                        data-oid="_y4p_ka"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm" data-oid="8-n2y8l">
                            احصل على استشارة من الخبراء
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="x1izw64">
                        {activeTab === 'home' && (
                            <div className="p-6" data-oid="6k0-nop">
                                {/* Search Bar */}
                                <div className="relative mb-6" data-oid="y8:bkhl">
                                    <input
                                        type="text"
                                        placeholder="ابحث عن استشارة..."
                                        className="w-full p-3 pr-10 border border-gray-200 rounded-xl bg-gray-50 text-right"
                                        data-oid="uydsbfq"
                                    />

                                    <svg
                                        className="w-5 h-5 absolute right-3 top-3.5 text-gray-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        data-oid="t23u8gw"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                            data-oid="3_k_f6a"
                                        />
                                    </svg>
                                </div>

                                {/* Categories */}
                                <div className="mb-6" data-oid="jp.s.ef">
                                    <div
                                        className="flex items-center justify-between mb-3"
                                        data-oid="m9y_vrj"
                                    >
                                        <button
                                            onClick={() => (window.location.href = '/consultants')}
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="22v-qt-"
                                        >
                                            عرض الكل
                                        </button>
                                        <h2
                                            className="text-lg font-bold text-right"
                                            data-oid="gpfgo84"
                                        >
                                            التخصصات
                                        </h2>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3" data-oid="6x.ntzg">
                                        {[
                                            {
                                                name: 'استشارات قانونية',
                                                icon: '⚖️',
                                                color: 'bg-blue-500',
                                            },
                                            {
                                                name: 'استشارات طبية',
                                                icon: '🏥',
                                                color: 'bg-green-500',
                                            },
                                            {
                                                name: 'استشارات مالية',
                                                icon: '💰',
                                                color: 'bg-yellow-500',
                                            },
                                            {
                                                name: 'استشارات تقنية',
                                                icon: '💻',
                                                color: 'bg-purple-500',
                                            },
                                        ].map((category, index) => (
                                            <div
                                                key={index}
                                                className={`${category.color} rounded-xl p-4 text-white text-center cursor-pointer hover:opacity-90 transition-opacity`}
                                                onClick={() =>
                                                    (window.location.href = '/consultants')
                                                }
                                                data-oid="0-_85ym"
                                            >
                                                <div className="text-2xl mb-2" data-oid="m5o72b6">
                                                    {category.icon}
                                                </div>
                                                <div
                                                    className="text-sm font-medium"
                                                    data-oid="4.3hnyu"
                                                >
                                                    {category.name}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Featured Consultants */}
                                <div className="mb-6" data-oid="ruwq5vu">
                                    <div
                                        className="flex items-center justify-between mb-3"
                                        data-oid="6pc43m4"
                                    >
                                        <button
                                            onClick={() => (window.location.href = '/consultants')}
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="cb977to"
                                        >
                                            عرض الكل
                                        </button>
                                        <h2
                                            className="text-lg font-bold text-right"
                                            data-oid="34j_p5i"
                                        >
                                            المستشارون المميزون
                                        </h2>
                                    </div>
                                    <div className="space-y-3" data-oid="bdfvixy">
                                        {[
                                            {
                                                name: 'د. أحمد محمد',
                                                specialty: 'استشاري قانوني',
                                                rating: '4.9',
                                                price: '150 ريال',
                                            },
                                            {
                                                name: 'د. فاطمة علي',
                                                specialty: 'استشارية طبية',
                                                rating: '4.8',
                                                price: '200 ريال',
                                            },
                                        ].map((consultant, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                                data-oid="50c6-.3"
                                            >
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid="uwss2xc"
                                                >
                                                    <div
                                                        className="flex items-center gap-3"
                                                        data-oid="qrs4mpw"
                                                    >
                                                        <div
                                                            className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                                            data-oid="gw_.78g"
                                                        >
                                                            {consultant.name.charAt(2)}
                                                        </div>
                                                        <div
                                                            className="text-right"
                                                            data-oid="_cqv62k"
                                                        >
                                                            <h3
                                                                className="font-bold text-gray-800"
                                                                data-oid="2c8gkm8"
                                                            >
                                                                {consultant.name}
                                                            </h3>
                                                            <p
                                                                className="text-sm text-gray-500"
                                                                data-oid="j9yrci-"
                                                            >
                                                                {consultant.specialty}
                                                            </p>
                                                            <div
                                                                className="flex items-center gap-1 mt-1"
                                                                data-oid=":375mth"
                                                            >
                                                                <span
                                                                    className="text-yellow-500"
                                                                    data-oid="b1cvysh"
                                                                >
                                                                    ⭐
                                                                </span>
                                                                <span
                                                                    className="text-sm text-gray-600"
                                                                    data-oid="_juzscb"
                                                                >
                                                                    {consultant.rating}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right" data-oid="s0sjiw7">
                                                        <div
                                                            className="text-lg font-bold text-blue-600"
                                                            data-oid="uh:zmac"
                                                        >
                                                            {consultant.price}
                                                        </div>
                                                        <button
                                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm mt-2 hover:bg-blue-700"
                                                            onClick={() =>
                                                                (window.location.href = '/book-now')
                                                            }
                                                            data-oid="1dur1hm"
                                                        >
                                                            احجز الآن
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'bookings' && (
                            <div className="p-6" data-oid="wuswig8">
                                <h2
                                    className="text-lg font-bold mb-4 text-right"
                                    data-oid="3vzp-f1"
                                >
                                    حجوزاتي
                                </h2>
                                <div className="space-y-3" data-oid="l89snmv">
                                    <div
                                        className="bg-green-50 border border-green-200 rounded-xl p-4"
                                        data-oid="a79h076"
                                    >
                                        <div
                                            className="flex justify-between items-center"
                                            data-oid="fs6eca3"
                                        >
                                            <span
                                                className="bg-green-500 text-white px-2 py-1 rounded-full text-xs"
                                                data-oid="tdxm-c2"
                                            >
                                                مؤكد
                                            </span>
                                            <div className="text-right" data-oid="o087g73">
                                                <h3 className="font-bold" data-oid="iqosy7v">
                                                    د. أحمد محمد
                                                </h3>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="zu.-5a-"
                                                >
                                                    غداً - 2:00 م
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'chat' && (
                            <div className="p-6" data-oid="9dgpblt">
                                <div className="text-center mb-6" data-oid="tjyxiso">
                                    <div className="text-4xl mb-4" data-oid="63pe1gp">
                                        💬
                                    </div>
                                    <h2 className="text-lg font-bold mb-2" data-oid="xtdvvy-">
                                        المحادثات
                                    </h2>
                                    <p className="text-gray-500 text-sm" data-oid="8fimrl_">
                                        تواصل مع المستشارين واحصل على إجابات فورية
                                    </p>
                                </div>
                            </div>
                        )}

                        {activeTab === 'profile' && (
                            <div className="p-6" data-oid="s4u_im4">
                                <div className="text-center mb-6" data-oid="pgm2oto">
                                    <div
                                        className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold"
                                        data-oid="j.z4wy1"
                                    >
                                        م
                                    </div>
                                    <h2 className="text-xl font-bold" data-oid="xspwzo8">
                                        محمد أحمد
                                    </h2>
                                    <p className="text-gray-500" data-oid="9cglyjl">
                                        mohammed@example.com
                                    </p>
                                </div>

                                <div className="space-y-3" data-oid="5yucajd">
                                    {[
                                        { icon: '👤', title: 'الملف الشخصي', link: '/profile' },
                                        {
                                            icon: '📋',
                                            title: 'سجل الاستشارات',
                                            link: '/consultation-history',
                                        },
                                        {
                                            icon: '💳',
                                            title: 'طرق الدفع',
                                            link: '/payment-methods',
                                        },
                                        { icon: '🔔', title: 'الإشعارات', link: null },
                                        { icon: '❓', title: 'المساعدة والدعم', link: null },
                                        { icon: '⚙️', title: 'الإعدادات', link: null },
                                    ].map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 cursor-pointer hover:bg-gray-50"
                                            onClick={() => {
                                                if (item.link) {
                                                    window.location.href = item.link;
                                                }
                                            }}
                                            data-oid="zf0prra"
                                        >
                                            <svg
                                                className="w-5 h-5 text-gray-400"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="f1fee:f"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M9 5l7 7-7 7"
                                                    data-oid="5.og8fs"
                                                />
                                            </svg>
                                            <div
                                                className="flex items-center gap-3"
                                                data-oid="d6kw24d"
                                            >
                                                <span className="text-xl" data-oid="c050y9z">
                                                    {item.icon}
                                                </span>
                                                <span className="font-medium" data-oid="eicjw9s">
                                                    {item.title}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Bottom Navigation */}
                    <div className="border-t border-gray-200 bg-white" data-oid="7cn1vyz">
                        <div className="flex justify-around py-2" data-oid="7qe2206">
                            {[
                                { id: 'home', icon: '🏠', label: 'الرئيسية' },
                                { id: 'bookings', icon: '📅', label: 'حجوزاتي' },
                                { id: 'chat', icon: '💬', label: 'المحادثات' },
                                { id: 'profile', icon: '👤', label: 'الملف الشخصي' },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex flex-col items-center py-2 px-3 rounded-lg ${
                                        activeTab === tab.id
                                            ? 'text-blue-600 bg-blue-50'
                                            : 'text-gray-500'
                                    }`}
                                    data-oid="2-l888j"
                                >
                                    <span className="text-lg mb-1" data-oid="kxxrsb3">
                                        {tab.icon}
                                    </span>
                                    <span className="text-xs font-medium" data-oid="4zd3wsb">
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
