'use client';

import { useState } from 'react';

export default function Page() {
    const [activeTab, setActiveTab] = useState('home');

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="mu54iou"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="4_ylxw0"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="ddpnzrr"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="mgp5ghj"
                    >
                        <span data-oid=":-37oc0">9:41</span>
                        <div className="flex gap-1" data-oid="ky4v_f5">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="gm6o4hr"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="p3al9ws"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="j06___z"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="ril.:4o"
                    >
                        <h1 className="text-xl font-bold text-center" data-oid="nwdxgdi">
                            استشارتي
                        </h1>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="f_j11gq">
                            احصل على استشارة من الخبراء
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="c7g2:o5">
                        {activeTab === 'home' && (
                            <div className="p-6" data-oid="wohekho">
                                {/* Search Bar */}
                                <div className="relative mb-6" data-oid="-1e36wi">
                                    <input
                                        type="text"
                                        placeholder="ابحث عن استشارة..."
                                        className="w-full p-3 pr-10 border border-gray-200 rounded-xl bg-gray-50 text-right"
                                        data-oid="txta-.6"
                                    />

                                    <svg
                                        className="w-5 h-5 absolute right-3 top-3.5 text-gray-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        data-oid="kkrwc8j"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                            data-oid="cw:0a90"
                                        />
                                    </svg>
                                </div>

                                {/* Categories */}
                                <div className="mb-6" data-oid="e-inzcu">
                                    <div
                                        className="flex items-center justify-between mb-3"
                                        data-oid="icb.k_h"
                                    >
                                        <button
                                            onClick={() => (window.location.href = '/consultants')}
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="u.9lc9e"
                                        >
                                            عرض الكل
                                        </button>
                                        <h2
                                            className="text-lg font-bold text-right"
                                            data-oid="37eltvi"
                                        >
                                            التخصصات
                                        </h2>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3" data-oid="qta1m5u">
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
                                                data-oid="4-3afx0"
                                                onClick={() =>
                                                    (window.location.href = '/consultants')
                                                }
                                            >
                                                <div className="text-2xl mb-2" data-oid="u226nf:">
                                                    {category.icon}
                                                </div>
                                                <div
                                                    className="text-sm font-medium"
                                                    data-oid="cmfcq4f"
                                                >
                                                    {category.name}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Featured Consultants */}
                                <div className="mb-6" data-oid="9b376fb">
                                    <div
                                        className="flex items-center justify-between mb-3"
                                        data-oid="hp5q5pb"
                                    >
                                        <button
                                            onClick={() => (window.location.href = '/consultants')}
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="j_a3icy"
                                        >
                                            عرض الكل
                                        </button>
                                        <h2
                                            className="text-lg font-bold text-right"
                                            data-oid="huh_ubo"
                                        >
                                            المستشارون المميزون
                                        </h2>
                                    </div>
                                    <div className="space-y-3" data-oid="zvqrqz4">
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
                                                data-oid="z_6fzn7"
                                            >
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid="stc7wcw"
                                                >
                                                    <div
                                                        className="flex items-center gap-3"
                                                        data-oid="abzcs-4"
                                                    >
                                                        <div
                                                            className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                                            data-oid="83vy0ft"
                                                        >
                                                            {consultant.name.charAt(2)}
                                                        </div>
                                                        <div
                                                            className="text-right"
                                                            data-oid="-jhx5pa"
                                                        >
                                                            <h3
                                                                className="font-bold text-gray-800"
                                                                data-oid=":mokmu9"
                                                            >
                                                                {consultant.name}
                                                            </h3>
                                                            <p
                                                                className="text-sm text-gray-500"
                                                                data-oid="1qv_iwq"
                                                            >
                                                                {consultant.specialty}
                                                            </p>
                                                            <div
                                                                className="flex items-center gap-1 mt-1"
                                                                data-oid="4jjbfto"
                                                            >
                                                                <span
                                                                    className="text-yellow-500"
                                                                    data-oid="2g:eynf"
                                                                >
                                                                    ⭐
                                                                </span>
                                                                <span
                                                                    className="text-sm text-gray-600"
                                                                    data-oid="p9-ipj_"
                                                                >
                                                                    {consultant.rating}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right" data-oid="62mmm__">
                                                        <div
                                                            className="text-lg font-bold text-blue-600"
                                                            data-oid="fux4::p"
                                                        >
                                                            {consultant.price}
                                                        </div>
                                                        <button
                                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm mt-2 hover:bg-blue-700"
                                                            data-oid="d15.z1-"
                                                            onClick={() =>
                                                                (window.location.href = '/book-now')
                                                            }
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
                            <div className="p-6" data-oid="0qlx46u">
                                <h2
                                    className="text-lg font-bold mb-4 text-right"
                                    data-oid="ag3pgn8"
                                >
                                    حجوزاتي
                                </h2>
                                <div className="space-y-3" data-oid="demn:d:">
                                    <div
                                        className="bg-green-50 border border-green-200 rounded-xl p-4"
                                        data-oid="5z3lmme"
                                    >
                                        <div
                                            className="flex justify-between items-center"
                                            data-oid="bp:d8-o"
                                        >
                                            <span
                                                className="bg-green-500 text-white px-2 py-1 rounded-full text-xs"
                                                data-oid=":-px6oz"
                                            >
                                                مؤكد
                                            </span>
                                            <div className="text-right" data-oid="-c1oxol">
                                                <h3 className="font-bold" data-oid="d5.ku_o">
                                                    د. أحمد محمد
                                                </h3>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="_0wr5al"
                                                >
                                                    غداً - 2:00 م
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="bg-yellow-50 border border-yellow-200 rounded-xl p-4"
                                        data-oid="8cnbpoa"
                                    >
                                        <div
                                            className="flex justify-between items-center"
                                            data-oid="kna:eu6"
                                        >
                                            <span
                                                className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs"
                                                data-oid="vhfo5_0"
                                            >
                                                في الانتظار
                                            </span>
                                            <div className="text-right" data-oid="ynezy_z">
                                                <h3 className="font-bold" data-oid="g1h:_kh">
                                                    د. فاطمة علي
                                                </h3>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="uyeyjlq"
                                                >
                                                    الأحد - 10:00 ص
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'profile' && (
                            <div className="p-6" data-oid="izo9qez">
                                <div className="text-center mb-6" data-oid="4hvnka0">
                                    <div
                                        className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold"
                                        data-oid="h_3vj4b"
                                    >
                                        م
                                    </div>
                                    <h2 className="text-xl font-bold" data-oid="75a_6lj">
                                        محمد أحمد
                                    </h2>
                                    <p className="text-gray-500" data-oid="sn0sswi">
                                        mohammed@example.com
                                    </p>
                                </div>

                                <div className="space-y-3" data-oid="w-f6x54">
                                    {[
                                        { icon: '👤', title: 'الملف الشخصي', link: '/profile' },
                                        { icon: '📋', title: 'سجل الاستشارات', link: null },
                                        { icon: '💳', title: 'طرق الدفع', link: null },
                                        { icon: '🔔', title: 'الإشعارات', link: null },
                                        { icon: '❓', title: 'المساعدة والدعم', link: null },
                                        { icon: '⚙️', title: 'الإعدادات', link: null },
                                    ].map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 cursor-pointer hover:bg-gray-50"
                                            data-oid="-ekomy1"
                                            onClick={() => {
                                                if (item.link) {
                                                    window.location.href = item.link;
                                                }
                                            }}
                                        >
                                            <svg
                                                className="w-5 h-5 text-gray-400"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="fw-0spm"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M9 5l7 7-7 7"
                                                    data-oid="_3_2rtr"
                                                />
                                            </svg>
                                            <div
                                                className="flex items-center gap-3"
                                                data-oid="gl3ui.f"
                                            >
                                                <span className="text-xl" data-oid="ty.fsnx">
                                                    {item.icon}
                                                </span>
                                                <span className="font-medium" data-oid="iox-761">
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
                    <div className="border-t border-gray-200 bg-white" data-oid="i0of-nu">
                        <div className="flex justify-around py-2" data-oid="ad5lk_5">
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
                                    data-oid="3mkx07d"
                                >
                                    <span className="text-lg mb-1" data-oid="0jtqfh1">
                                        {tab.icon}
                                    </span>
                                    <span className="text-xs font-medium" data-oid="tr:4hts">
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
