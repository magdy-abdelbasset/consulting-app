'use client';

import { useState } from 'react';

export default function Page() {
    const [activeTab, setActiveTab] = useState('home');

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="9q3m7al"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="ioozuid"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="i1pwql9"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid=":3jnteg"
                    >
                        <span data-oid="yjtrp-y">9:41</span>
                        <div className="flex gap-1" data-oid="29_iezk">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="yly-ysd"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid=":iqzqy9"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="55ssfku"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="tp7axxi"
                    >
                        <div className="flex items-center justify-between mb-2" data-oid="41hs5h3">
                            <button
                                onClick={() => (window.location.href = '/notifications')}
                                className="relative text-white"
                                data-oid=":2oasib"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="ubcv8qe"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 17h5l-5 5v-5zM10.07 2.82l3.12 3.12M7.05 5.84l3.12 3.12M4.03 8.86l3.12 3.12M1.01 11.88l3.12 3.12"
                                        data-oid="-j0qk5h"
                                    />
                                </svg>
                                <div
                                    className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center"
                                    data-oid="spekk:y"
                                >
                                    <span
                                        className="text-xs text-white font-bold"
                                        data-oid="2d5q5h3"
                                    >
                                        3
                                    </span>
                                </div>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="y5_2u3l">
                                استشارتي
                            </h1>
                            <button
                                onClick={() => (window.location.href = '/reviews')}
                                className="text-white"
                                data-oid="v4-e__w"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="mbpnpn."
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                                        data-oid="1ruunwx"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm" data-oid="8lxx1f8">
                            احصل على استشارة من الخبراء
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="217t42m">
                        {activeTab === 'home' && (
                            <div className="p-6" data-oid="8yilsk_">
                                {/* Search Bar */}
                                <div className="relative mb-6" data-oid="o6kj5v4">
                                    <input
                                        type="text"
                                        placeholder="ابحث عن استشارة..."
                                        className="w-full p-3 pr-10 border border-gray-200 rounded-xl bg-gray-50 text-right"
                                        data-oid="1d_1lwj"
                                    />

                                    <svg
                                        className="w-5 h-5 absolute right-3 top-3.5 text-gray-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        data-oid="f.4o4yq"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                            data-oid="a.t:g.1"
                                        />
                                    </svg>
                                </div>

                                {/* Categories */}
                                <div className="mb-6" data-oid="to-soh4">
                                    <div
                                        className="flex items-center justify-between mb-3"
                                        data-oid="-s3bepo"
                                    >
                                        <button
                                            onClick={() => (window.location.href = '/consultants')}
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="aogs1ip"
                                        >
                                            عرض الكل
                                        </button>
                                        <h2
                                            className="text-lg font-bold text-right"
                                            data-oid="ba0dgna"
                                        >
                                            التخصصات
                                        </h2>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3" data-oid="wf0f9tl">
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
                                                data-oid="i.vj9dd"
                                            >
                                                <div className="text-2xl mb-2" data-oid="v_xh5or">
                                                    {category.icon}
                                                </div>
                                                <div
                                                    className="text-sm font-medium"
                                                    data-oid="5xqw7qu"
                                                >
                                                    {category.name}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Quick Actions */}
                                <div className="mb-6" data-oid="2lbzhfu">
                                    <h2
                                        className="text-lg font-bold text-right mb-3"
                                        data-oid="1701p7t"
                                    >
                                        خدمات سريعة
                                    </h2>
                                    <div className="grid grid-cols-2 gap-3" data-oid="6l1s2z_">
                                        <button
                                            onClick={() => (window.location.href = '/payment')}
                                            className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white text-center"
                                            data-oid=".z5qn5d"
                                        >
                                            <div className="text-2xl mb-2" data-oid=":nah07u">
                                                💳
                                            </div>
                                            <div className="text-sm font-medium" data-oid="1t1:y3n">
                                                إدارة المدفوعات
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => (window.location.href = '/reviews')}
                                            className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-4 text-white text-center"
                                            data-oid="w0k05md"
                                        >
                                            <div className="text-2xl mb-2" data-oid="xyvgtn:">
                                                ⭐
                                            </div>
                                            <div className="text-sm font-medium" data-oid="2akh3zc">
                                                التقييمات
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                {/* Featured Consultants */}
                                <div className="mb-6" data-oid="9h-puu_">
                                    <div
                                        className="flex items-center justify-between mb-3"
                                        data-oid=":0ezyq0"
                                    >
                                        <button
                                            onClick={() => (window.location.href = '/consultants')}
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="-80rit9"
                                        >
                                            عرض الكل
                                        </button>
                                        <h2
                                            className="text-lg font-bold text-right"
                                            data-oid="f1t.f94"
                                        >
                                            المستشارون المميزون
                                        </h2>
                                    </div>
                                    <div className="space-y-3" data-oid="ca-_rd7">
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
                                                data-oid="ugu8cw."
                                            >
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid="zd8tesi"
                                                >
                                                    <div
                                                        className="flex items-center gap-3"
                                                        data-oid="icsy.k0"
                                                    >
                                                        <div
                                                            className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                                            data-oid="3:t2ngc"
                                                        >
                                                            {consultant.name.charAt(2)}
                                                        </div>
                                                        <div
                                                            className="text-right"
                                                            data-oid="3vyfwpw"
                                                        >
                                                            <h3
                                                                className="font-bold text-gray-800"
                                                                data-oid="pn40itv"
                                                            >
                                                                {consultant.name}
                                                            </h3>
                                                            <p
                                                                className="text-sm text-gray-500"
                                                                data-oid="1v-rnce"
                                                            >
                                                                {consultant.specialty}
                                                            </p>
                                                            <div
                                                                className="flex items-center gap-1 mt-1"
                                                                data-oid="nya1d-d"
                                                            >
                                                                <span
                                                                    className="text-yellow-500"
                                                                    data-oid="x2f4s:l"
                                                                >
                                                                    ⭐
                                                                </span>
                                                                <span
                                                                    className="text-sm text-gray-600"
                                                                    data-oid="3bx:3ev"
                                                                >
                                                                    {consultant.rating}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right" data-oid="3rd1kfb">
                                                        <div
                                                            className="text-lg font-bold text-blue-600"
                                                            data-oid="q:tg4_r"
                                                        >
                                                            {consultant.price}
                                                        </div>
                                                        <button
                                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm mt-2 hover:bg-blue-700"
                                                            onClick={() =>
                                                                (window.location.href = '/book-now')
                                                            }
                                                            data-oid="u72xduu"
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
                            <div className="p-6" data-oid="vu_v90z">
                                <h2
                                    className="text-lg font-bold mb-4 text-right"
                                    data-oid="cj4jz0x"
                                >
                                    حجوزاتي
                                </h2>
                                <div className="space-y-3" data-oid="fnbhj7k">
                                    <div
                                        className="bg-green-50 border border-green-200 rounded-xl p-4"
                                        data-oid="d0xo-sc"
                                    >
                                        <div
                                            className="flex justify-between items-center"
                                            data-oid="ody4-wd"
                                        >
                                            <span
                                                className="bg-green-500 text-white px-2 py-1 rounded-full text-xs"
                                                data-oid="z8lvrf0"
                                            >
                                                مؤكد
                                            </span>
                                            <div className="text-right" data-oid="wmb0tlv">
                                                <h3 className="font-bold" data-oid="ut5nmf4">
                                                    د. أحمد محمد
                                                </h3>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="4z:u2.3"
                                                >
                                                    غداً - 2:00 م
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="bg-yellow-50 border border-yellow-200 rounded-xl p-4"
                                        data-oid="7ho7msd"
                                    >
                                        <div
                                            className="flex justify-between items-center"
                                            data-oid="pixpvk-"
                                        >
                                            <span
                                                className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs"
                                                data-oid="g130mcl"
                                            >
                                                في الانتظار
                                            </span>
                                            <div className="text-right" data-oid="pu-m5i9">
                                                <h3 className="font-bold" data-oid="q7r_:ua">
                                                    د. فاطمة علي
                                                </h3>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="vl2_lh2"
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
                            <div className="p-6" data-oid="ci1ktm1">
                                <div className="text-center mb-6" data-oid="j.18:7e">
                                    <div className="text-4xl mb-4" data-oid="ng8juna">
                                        💬
                                    </div>
                                    <h2 className="text-lg font-bold mb-2" data-oid="c9:kpru">
                                        المحادثات
                                    </h2>
                                    <p className="text-gray-500 text-sm" data-oid="xt8rl5a">
                                        تواصل مع المستشارين واحصل على إجابات فورية
                                    </p>
                                </div>

                                <div className="space-y-4" data-oid="lk.b74j">
                                    {/* Recent Chats Preview */}
                                    <div
                                        className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                        data-oid="8vforqj"
                                    >
                                        <div
                                            className="flex items-center justify-between mb-3"
                                            data-oid=":0go6b5"
                                        >
                                            <button
                                                onClick={() => (window.location.href = '/chat')}
                                                className="text-blue-600 text-sm font-medium"
                                                data-oid="5wc.9pm"
                                            >
                                                عرض الكل
                                            </button>
                                            <h3
                                                className="font-bold text-gray-800 text-right"
                                                data-oid="vpmwbku"
                                            >
                                                المحادثات الأخيرة
                                            </h3>
                                        </div>

                                        <div className="space-y-3" data-oid="kmwxya9">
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
                                                    data-oid="1fcqiah"
                                                >
                                                    <div className="relative" data-oid="q5niv_k">
                                                        <div
                                                            className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm"
                                                            data-oid="4peewqb"
                                                        >
                                                            {chat.avatar}
                                                        </div>
                                                        <div
                                                            className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${chat.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                                            data-oid="j:b4p5s"
                                                        ></div>
                                                    </div>
                                                    <div
                                                        className="flex-1 text-right"
                                                        data-oid="_8z4mv8"
                                                    >
                                                        <div
                                                            className="flex items-center justify-between mb-1"
                                                            data-oid="ulac__4"
                                                        >
                                                            <div
                                                                className="flex items-center gap-2"
                                                                data-oid="ofe6lac"
                                                            >
                                                                <span
                                                                    className="text-xs text-gray-500"
                                                                    data-oid="e-ut9ds"
                                                                >
                                                                    {chat.time}
                                                                </span>
                                                                {chat.unread > 0 && (
                                                                    <span
                                                                        className="bg-blue-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center"
                                                                        data-oid="94tooxs"
                                                                    >
                                                                        {chat.unread}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <h4
                                                                className="font-bold text-gray-800 text-sm"
                                                                data-oid="de6_0ex"
                                                            >
                                                                {chat.name}
                                                            </h4>
                                                        </div>
                                                        <p
                                                            className="text-xs text-gray-500 mb-1"
                                                            data-oid="uzu9o-n"
                                                        >
                                                            {chat.specialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-600 truncate"
                                                            data-oid="zwtfgyf"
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
                                        data-oid="929p-_q"
                                    >
                                        <h3
                                            className="font-bold text-gray-800 mb-3 text-right"
                                            data-oid="jchc:o."
                                        >
                                            إجراءات سريعة
                                        </h3>
                                        <div className="space-y-2" data-oid="k-u.15g">
                                            <button
                                                onClick={() =>
                                                    (window.location.href = '/consultants')
                                                }
                                                className="w-full flex items-center justify-between p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                                                data-oid="9jk7hxp"
                                            >
                                                <svg
                                                    className="w-5 h-5 text-blue-600"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    data-oid="orp0fwb"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                                        data-oid="4pac2c7"
                                                    />
                                                </svg>
                                                <span
                                                    className="text-blue-600 font-medium"
                                                    data-oid="v7z-d6d"
                                                >
                                                    بدء محادثة جديدة
                                                </span>
                                            </button>
                                            <button
                                                onClick={() => (window.location.href = '/chat')}
                                                className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                                data-oid="00sjol-"
                                            >
                                                <svg
                                                    className="w-5 h-5 text-gray-600"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    data-oid="dqxhkbv"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                                                        data-oid="zeunnpi"
                                                    />
                                                </svg>
                                                <span
                                                    className="text-gray-600 font-medium"
                                                    data-oid="-ar61wg"
                                                >
                                                    عرض جميع المحادثات
                                                </span>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Chat Tips */}
                                    <div
                                        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-100"
                                        data-oid="qtg8co4"
                                    >
                                        <h3
                                            className="font-bold text-gray-800 mb-2 text-right"
                                            data-oid="1s.4a_x"
                                        >
                                            💡 نصائح للمحادثة
                                        </h3>
                                        <ul
                                            className="text-sm text-gray-600 space-y-1 text-right"
                                            data-oid="svzsz-z"
                                        >
                                            <li data-oid="toosu:.">• كن واضحاً في وصف مشكلتك</li>
                                            <li data-oid="luiiong">
                                                • اطرح أسئلة محددة للحصول على إجابات دقيقة
                                            </li>
                                            <li data-oid="-11r02u">• احترم وقت المستشار</li>
                                            <li data-oid="fvy0pgq">
                                                • احفظ المحادثات المهمة للرجوع إليها
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'profile' && (
                            <div className="p-6" data-oid="d4r9eix">
                                <div className="text-center mb-6" data-oid="x:kjfw-">
                                    <div
                                        className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold"
                                        data-oid="1k8k2ac"
                                    >
                                        م
                                    </div>
                                    <h2 className="text-xl font-bold" data-oid="_b0em-l">
                                        محمد أحمد
                                    </h2>
                                    <p className="text-gray-500" data-oid="9a8jgk6">
                                        mohammed@example.com
                                    </p>
                                </div>

                                <div className="space-y-3" data-oid="1xhermt">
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
                                            onClick={() => {
                                                if (item.link) {
                                                    window.location.href = item.link;
                                                }
                                            }}
                                            data-oid="lnz0jlt"
                                        >
                                            <svg
                                                className="w-5 h-5 text-gray-400"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="o0nzl-u"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M9 5l7 7-7 7"
                                                    data-oid="x3zq5dx"
                                                />
                                            </svg>
                                            <div
                                                className="flex items-center gap-3"
                                                data-oid="4_8s0qi"
                                            >
                                                <span className="text-xl" data-oid="n:8.znz">
                                                    {item.icon}
                                                </span>
                                                <span className="font-medium" data-oid="ptg.p2-">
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
                    <div className="border-t border-gray-200 bg-white" data-oid="dnpogir">
                        <div className="flex justify-around py-2" data-oid="6dgydba">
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
                                    data-oid="jj68x:5"
                                >
                                    <span className="text-lg mb-1" data-oid="7bd.kro">
                                        {tab.icon}
                                    </span>
                                    <span className="text-xs font-medium" data-oid="uu8sr0d">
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
