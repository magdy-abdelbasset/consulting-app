'use client';

import { useState } from 'react';

export default function Page() {
    const [activeTab, setActiveTab] = useState('home');

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="yesl:hj"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="yij68lh"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="377jqa2"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="9qlvu-d"
                    >
                        <span data-oid="v-wkbet">9:41</span>
                        <div className="flex gap-1" data-oid="pn35c.c">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="47ey9ad"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="_ygoo1q"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="kej5ylp"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="xpn1tig"
                    >
                        <div className="flex items-center justify-between mb-2" data-oid="p41a8on">
                            <button
                                onClick={() => (window.location.href = '/notifications')}
                                className="relative text-white"
                                data-oid="3u:ik:i"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid=":o62hc3"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 17h5l-5 5v-5zM10.07 2.82l3.12 3.12M7.05 5.84l3.12 3.12M4.03 8.86l3.12 3.12M1.01 11.88l3.12 3.12"
                                        data-oid="w.8eyk4"
                                    />
                                </svg>
                                <div
                                    className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center"
                                    data-oid="vf9i8.s"
                                >
                                    <span
                                        className="text-xs text-white font-bold"
                                        data-oid="zzqj3a_"
                                    >
                                        3
                                    </span>
                                </div>
                            </button>
                            <h1 className="text-xl font-bold" data-oid=".3467p.">
                                استشارتي
                            </h1>
                            <button
                                onClick={() => (window.location.href = '/reviews')}
                                className="text-white"
                                data-oid="e_tm03v"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="i8i2fcs"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                                        data-oid="9mbbl.x"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm" data-oid="_kx9gqv">
                            احصل على استشارة من الخبراء
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="4yypbvm">
                        {activeTab === 'home' && (
                            <div className="p-6" data-oid="4w-u3wt">
                                {/* Search Bar */}
                                <div className="relative mb-6" data-oid="xviab8m">
                                    <input
                                        type="text"
                                        placeholder="ابحث عن استشارة..."
                                        className="w-full p-3 pr-10 border border-gray-200 rounded-xl bg-gray-50 text-right"
                                        data-oid="u0r2duz"
                                    />

                                    <svg
                                        className="w-5 h-5 absolute right-3 top-3.5 text-gray-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        data-oid="ua-xukp"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                            data-oid="m6ay7th"
                                        />
                                    </svg>
                                </div>

                                {/* Categories */}
                                <div className="mb-6" data-oid=":h8tmj0">
                                    <div
                                        className="flex items-center justify-between mb-3"
                                        data-oid="v48ncc5"
                                    >
                                        <button
                                            onClick={() => (window.location.href = '/consultants')}
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="kba4fk6"
                                        >
                                            عرض الكل
                                        </button>
                                        <h2
                                            className="text-lg font-bold text-right"
                                            data-oid="pavpgmc"
                                        >
                                            التخصصات
                                        </h2>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3" data-oid="py:l6em">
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
                                                data-oid="71kj:22"
                                            >
                                                <div className="text-2xl mb-2" data-oid="rowtvvh">
                                                    {category.icon}
                                                </div>
                                                <div
                                                    className="text-sm font-medium"
                                                    data-oid="gcvktw9"
                                                >
                                                    {category.name}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Quick Actions */}
                                <div className="mb-6" data-oid="boajehn">
                                    <h2
                                        className="text-lg font-bold text-right mb-3"
                                        data-oid="k_d5_9x"
                                    >
                                        خدمات سريعة
                                    </h2>
                                    <div className="grid grid-cols-2 gap-3" data-oid="itqrbjv">
                                        <button
                                            onClick={() => (window.location.href = '/payment')}
                                            className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white text-center"
                                            data-oid="-stxvt8"
                                        >
                                            <div className="text-2xl mb-2" data-oid="iw6n.rg">
                                                💳
                                            </div>
                                            <div className="text-sm font-medium" data-oid="xjwthms">
                                                إدارة المدفوعات
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => (window.location.href = '/reviews')}
                                            className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-4 text-white text-center"
                                            data-oid="rovbys5"
                                        >
                                            <div className="text-2xl mb-2" data-oid="hy94fm8">
                                                ⭐
                                            </div>
                                            <div className="text-sm font-medium" data-oid="2bx88zz">
                                                التقييمات
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                {/* Featured Consultants */}
                                <div className="mb-6" data-oid="e36sx15">
                                    <div
                                        className="flex items-center justify-between mb-3"
                                        data-oid="wvu8o0v"
                                    >
                                        <button
                                            onClick={() => (window.location.href = '/consultants')}
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="_ewoidz"
                                        >
                                            عرض الكل
                                        </button>
                                        <h2
                                            className="text-lg font-bold text-right"
                                            data-oid="adl_pz5"
                                        >
                                            المستشارون المميزون
                                        </h2>
                                    </div>
                                    <div className="space-y-3" data-oid="l.wpy51">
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
                                                data-oid="bys:y7c"
                                            >
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid="kh:q.x9"
                                                >
                                                    <div
                                                        className="flex items-center gap-3"
                                                        data-oid="1xz41b7"
                                                    >
                                                        <div
                                                            className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                                            data-oid="8ehq4l3"
                                                        >
                                                            {consultant.name.charAt(2)}
                                                        </div>
                                                        <div
                                                            className="text-right"
                                                            data-oid="xt-.9zl"
                                                        >
                                                            <h3
                                                                className="font-bold text-gray-800"
                                                                data-oid=":q548si"
                                                            >
                                                                {consultant.name}
                                                            </h3>
                                                            <p
                                                                className="text-sm text-gray-500"
                                                                data-oid="q9vhv3m"
                                                            >
                                                                {consultant.specialty}
                                                            </p>
                                                            <div
                                                                className="flex items-center gap-1 mt-1"
                                                                data-oid="kdz:is1"
                                                            >
                                                                <span
                                                                    className="text-yellow-500"
                                                                    data-oid="a0t.we7"
                                                                >
                                                                    ⭐
                                                                </span>
                                                                <span
                                                                    className="text-sm text-gray-600"
                                                                    data-oid="a212rik"
                                                                >
                                                                    {consultant.rating}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right" data-oid="-8ba.3g">
                                                        <div
                                                            className="text-lg font-bold text-blue-600"
                                                            data-oid="f.zkfv."
                                                        >
                                                            {consultant.price}
                                                        </div>
                                                        <button
                                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm mt-2 hover:bg-blue-700"
                                                            onClick={() =>
                                                                (window.location.href = '/book-now')
                                                            }
                                                            data-oid=":o_18q7"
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
                            <div className="p-6" data-oid="p7iuj_l">
                                <h2
                                    className="text-lg font-bold mb-4 text-right"
                                    data-oid="d-a8ej4"
                                >
                                    حجوزاتي
                                </h2>
                                <div className="space-y-3" data-oid="pwa1xgq">
                                    <div
                                        className="bg-green-50 border border-green-200 rounded-xl p-4"
                                        data-oid="jtj03sc"
                                    >
                                        <div
                                            className="flex justify-between items-center"
                                            data-oid="ceogqzq"
                                        >
                                            <span
                                                className="bg-green-500 text-white px-2 py-1 rounded-full text-xs"
                                                data-oid="tskwpyc"
                                            >
                                                مؤكد
                                            </span>
                                            <div className="text-right" data-oid=".0:7q-n">
                                                <h3 className="font-bold" data-oid="0s8er-6">
                                                    د. أحمد محمد
                                                </h3>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="lgx6gau"
                                                >
                                                    غداً - 2:00 م
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="bg-yellow-50 border border-yellow-200 rounded-xl p-4"
                                        data-oid="xxyoali"
                                    >
                                        <div
                                            className="flex justify-between items-center"
                                            data-oid="vosjw:b"
                                        >
                                            <span
                                                className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs"
                                                data-oid="wqdmena"
                                            >
                                                في الانتظار
                                            </span>
                                            <div className="text-right" data-oid="6if1556">
                                                <h3 className="font-bold" data-oid="rp79x39">
                                                    د. فاطمة علي
                                                </h3>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="lk9ju0n"
                                                >
                                                    الأحد - 10:00 ص
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'chat' && (
                            <div className="p-6" data-oid="k.v:v9r">
                                <div className="text-center mb-6" data-oid="yt_srgq">
                                    <div className="text-4xl mb-4" data-oid="_ide2u5">
                                        💬
                                    </div>
                                    <h2 className="text-lg font-bold mb-2" data-oid="itl.hle">
                                        المحادثات
                                    </h2>
                                    <p className="text-gray-500 text-sm" data-oid="g:g83zs">
                                        تواصل مع المستشارين واحصل على إجابات فورية
                                    </p>
                                </div>

                                <div className="space-y-4" data-oid="u6776sg">
                                    {/* Recent Chats Preview */}
                                    <div
                                        className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                        data-oid="2chzgae"
                                    >
                                        <div
                                            className="flex items-center justify-between mb-3"
                                            data-oid="p6n4v1k"
                                        >
                                            <button
                                                onClick={() => (window.location.href = '/chat')}
                                                className="text-blue-600 text-sm font-medium"
                                                data-oid="92tr3xf"
                                            >
                                                عرض الكل
                                            </button>
                                            <h3
                                                className="font-bold text-gray-800 text-right"
                                                data-oid="5jsfp-l"
                                            >
                                                المحادثات الأخيرة
                                            </h3>
                                        </div>

                                        <div className="space-y-3" data-oid="_6j9vdz">
                                            {[
                                                {
                                                    name: 'د. أحمد محمد',
                                                    specialty: 'استشاري قانوني',
                                                    lastMessage:
                                                        'شكراً لك، سأراجع الوثائق وأرد عليك قريباً',
                                                    time: '10:30 ص',
                                                    unread: 0,
                                                    isOnline: true,
                                                    avatar: 'أ',
                                                },
                                                {
                                                    name: 'د. فاطمة علي',
                                                    specialty: 'استشارية طبية',
                                                    lastMessage:
                                                        'أنصحك بإجراء الفحوصات التي ذكرتها',
                                                    time: 'أمس',
                                                    unread: 2,
                                                    isOnline: false,
                                                    avatar: 'ف',
                                                },
                                            ].map((chat, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                                                    onClick={() => (window.location.href = '/chat')}
                                                    data-oid="l95yz-1"
                                                >
                                                    <div className="relative" data-oid="23x7031">
                                                        <div
                                                            className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm"
                                                            data-oid="0wwgu47"
                                                        >
                                                            {chat.avatar}
                                                        </div>
                                                        <div
                                                            className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${chat.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                                            data-oid="08wsdf:"
                                                        ></div>
                                                    </div>
                                                    <div
                                                        className="flex-1 text-right"
                                                        data-oid="-64yvji"
                                                    >
                                                        <div
                                                            className="flex items-center justify-between mb-1"
                                                            data-oid="eo8x8kz"
                                                        >
                                                            <div
                                                                className="flex items-center gap-2"
                                                                data-oid="849m7jl"
                                                            >
                                                                <span
                                                                    className="text-xs text-gray-500"
                                                                    data-oid="ax09lnq"
                                                                >
                                                                    {chat.time}
                                                                </span>
                                                                {chat.unread > 0 && (
                                                                    <span
                                                                        className="bg-blue-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center"
                                                                        data-oid="0px90_4"
                                                                    >
                                                                        {chat.unread}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <h4
                                                                className="font-bold text-gray-800 text-sm"
                                                                data-oid="x:x.m57"
                                                            >
                                                                {chat.name}
                                                            </h4>
                                                        </div>
                                                        <p
                                                            className="text-xs text-gray-500 mb-1"
                                                            data-oid="9r__ybt"
                                                        >
                                                            {chat.specialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-600 truncate"
                                                            data-oid="af63fp4"
                                                        >
                                                            {chat.lastMessage}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Quick Actions */}
                                    <div
                                        className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                        data-oid="6vm3wi8"
                                    >
                                        <h3
                                            className="font-bold text-gray-800 mb-3 text-right"
                                            data-oid="p0n4taz"
                                        >
                                            إجراءات سريعة
                                        </h3>
                                        <div className="space-y-2" data-oid="4r32lwj">
                                            <button
                                                onClick={() =>
                                                    (window.location.href = '/consultants')
                                                }
                                                className="w-full flex items-center justify-between p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                                                data-oid="cv-alqq"
                                            >
                                                <svg
                                                    className="w-5 h-5 text-blue-600"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    data-oid="0qtk:rx"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                                        data-oid="hp8dyrk"
                                                    />
                                                </svg>
                                                <span
                                                    className="text-blue-600 font-medium"
                                                    data-oid="0.oij6o"
                                                >
                                                    بدء محادثة جديدة
                                                </span>
                                            </button>
                                            <button
                                                onClick={() => (window.location.href = '/chat')}
                                                className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                                data-oid="6ylra4g"
                                            >
                                                <svg
                                                    className="w-5 h-5 text-gray-600"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    data-oid="1t8xqd:"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                                                        data-oid="tdkjakp"
                                                    />
                                                </svg>
                                                <span
                                                    className="text-gray-600 font-medium"
                                                    data-oid="arih9f7"
                                                >
                                                    عرض جميع المحادثات
                                                </span>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Chat Tips */}
                                    <div
                                        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-100"
                                        data-oid="720f8-n"
                                    >
                                        <h3
                                            className="font-bold text-gray-800 mb-2 text-right"
                                            data-oid="g2hix_u"
                                        >
                                            💡 نصائح للمحادثة
                                        </h3>
                                        <ul
                                            className="text-sm text-gray-600 space-y-1 text-right"
                                            data-oid="-udtm--"
                                        >
                                            <li data-oid="g_oaky7">• كن واضحاً في وصف مشكلتك</li>
                                            <li data-oid="g6t9htb">
                                                • اطرح أسئلة محددة للحصول على إجابات دقيقة
                                            </li>
                                            <li data-oid="g_e6z5t">• احترم وقت المستشار</li>
                                            <li data-oid=".nhjpqy">
                                                • احفظ المحادثات المهمة للرجوع إليها
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'profile' && (
                            <div className="p-6" data-oid="tj.totp">
                                <div className="text-center mb-6" data-oid="wvnygj2">
                                    <div
                                        className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold"
                                        data-oid="il.hnxw"
                                    >
                                        م
                                    </div>
                                    <h2 className="text-xl font-bold" data-oid="jho4_ef">
                                        محمد أحمد
                                    </h2>
                                    <p className="text-gray-500" data-oid="9vxv6f.">
                                        mohammed@example.com
                                    </p>
                                </div>

                                <div className="space-y-3" data-oid="kvv.3hx">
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
                                            data-oid="ah4h0a8"
                                        >
                                            <svg
                                                className="w-5 h-5 text-gray-400"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="ov.jmja"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M9 5l7 7-7 7"
                                                    data-oid="9-ntv1e"
                                                />
                                            </svg>
                                            <div
                                                className="flex items-center gap-3"
                                                data-oid="hsz8k70"
                                            >
                                                <span className="text-xl" data-oid="bo_9zyo">
                                                    {item.icon}
                                                </span>
                                                <span className="font-medium" data-oid="hae6e:z">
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
                    <div className="border-t border-gray-200 bg-white" data-oid="lphvkkl">
                        <div className="flex justify-around py-2" data-oid="xl19gx4">
                            {[
                                { id: 'home', icon: '🏠', label: 'الرئيسية' },
                                { id: 'bookings', icon: '📅', label: 'حجوزاتي' },
                                { id: 'chat', icon: '💬', label: 'المحادثات' },
                                { id: 'profile', icon: '👤', label: 'الملف الشخصي' },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => {
                                        if (tab.id === 'chat') {
                                            // For chat, we can either show the tab content or navigate to dedicated page
                                            setActiveTab(tab.id);
                                            // Alternatively: window.location.href = '/chat';
                                        } else {
                                            setActiveTab(tab.id);
                                        }
                                    }}
                                    className={`flex flex-col items-center py-2 px-3 rounded-lg ${
                                        activeTab === tab.id
                                            ? 'text-blue-600 bg-blue-50'
                                            : 'text-gray-500'
                                    }`}
                                    data-oid=":owl3fz"
                                >
                                    <span className="text-lg mb-1" data-oid="zl1in9p">
                                        {tab.icon}
                                    </span>
                                    <span className="text-xs font-medium" data-oid="::tk5da">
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
