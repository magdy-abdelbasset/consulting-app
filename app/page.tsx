'use client';

import { useState } from 'react';

export default function Page() {
    const [activeTab, setActiveTab] = useState('home');

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid=":bkeylg"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="h91a8ec"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="9i4fg3u"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="h8:hadg"
                    >
                        <span data-oid=":958fdt">9:41</span>
                        <div className="flex gap-1" data-oid="nb135yx">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="7j4oe6i"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="e:z_bm7"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="5u46sk2"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="tstxap2"
                    >
                        <div className="flex items-center justify-between mb-2" data-oid="p_7234.">
                            <button
                                onClick={() => (window.location.href = '/notifications')}
                                className="relative text-white"
                                data-oid="m6zjtv2"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="61nalfc"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 17h5l-5 5v-5zM10.07 2.82l3.12 3.12M7.05 5.84l3.12 3.12M4.03 8.86l3.12 3.12M1.01 11.88l3.12 3.12"
                                        data-oid="ae0jcxa"
                                    />
                                </svg>
                                <div
                                    className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center"
                                    data-oid="-a6gz7d"
                                >
                                    <span
                                        className="text-xs text-white font-bold"
                                        data-oid="ah.lemt"
                                    >
                                        3
                                    </span>
                                </div>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="dstnm85">
                                استشارتي
                            </h1>
                            <button
                                onClick={() => (window.location.href = '/reviews')}
                                className="text-white"
                                data-oid="v8p_sj6"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="y9t30ju"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                                        data-oid="gfz1g66"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm" data-oid="q2gu:mr">
                            احصل على استشارة من الخبراء
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="4hh6xyt">
                        {activeTab === 'home' && (
                            <div className="p-6" data-oid="4uiswaz">
                                {/* Search Bar */}
                                <div className="relative mb-6" data-oid="n-bdz26">
                                    <input
                                        type="text"
                                        placeholder="ابحث عن استشارة..."
                                        className="w-full p-3 pr-10 border border-gray-200 rounded-xl bg-gray-50 text-right"
                                        data-oid="_0n4:4s"
                                    />

                                    <svg
                                        className="w-5 h-5 absolute right-3 top-3.5 text-gray-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        data-oid="-.8n:6p"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                            data-oid="48.ofdj"
                                        />
                                    </svg>
                                </div>

                                {/* Categories */}
                                <div className="mb-6" data-oid="m9wz_e5">
                                    <div
                                        className="flex items-center justify-between mb-3"
                                        data-oid="r5-2p0q"
                                    >
                                        <button
                                            onClick={() => (window.location.href = '/consultants')}
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="tsjn3vu"
                                        >
                                            عرض الكل
                                        </button>
                                        <h2
                                            className="text-lg font-bold text-right"
                                            data-oid="lwdknpw"
                                        >
                                            التخصصات
                                        </h2>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3" data-oid="7yz8iny">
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
                                                data-oid="q0tvhc4"
                                            >
                                                <div className="text-2xl mb-2" data-oid="p3-f94l">
                                                    {category.icon}
                                                </div>
                                                <div
                                                    className="text-sm font-medium"
                                                    data-oid="8950o68"
                                                >
                                                    {category.name}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Quick Actions */}
                                <div className="mb-6" data-oid="e0k1j50">
                                    <h2
                                        className="text-lg font-bold text-right mb-3"
                                        data-oid="te34-6j"
                                    >
                                        خدمات سريعة
                                    </h2>
                                    <div className="grid grid-cols-2 gap-3" data-oid="71zf_41">
                                        <button
                                            onClick={() => (window.location.href = '/payment')}
                                            className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white text-center"
                                            data-oid="i63781u"
                                        >
                                            <div className="text-2xl mb-2" data-oid="5yxgvfs">
                                                💳
                                            </div>
                                            <div className="text-sm font-medium" data-oid="q04yh-2">
                                                إدارة المدفوعات
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => (window.location.href = '/reviews')}
                                            className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-4 text-white text-center"
                                            data-oid="xyifh5z"
                                        >
                                            <div className="text-2xl mb-2" data-oid="p.oa-:d">
                                                ⭐
                                            </div>
                                            <div className="text-sm font-medium" data-oid="72-a0la">
                                                التقييمات
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                {/* Featured Consultants */}
                                <div className="mb-6" data-oid="zfoeop0">
                                    <div
                                        className="flex items-center justify-between mb-3"
                                        data-oid="6247tp4"
                                    >
                                        <button
                                            onClick={() => (window.location.href = '/consultants')}
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="ymmp2lc"
                                        >
                                            عرض الكل
                                        </button>
                                        <h2
                                            className="text-lg font-bold text-right"
                                            data-oid="frbei3v"
                                        >
                                            المستشارون المميزون
                                        </h2>
                                    </div>
                                    <div className="space-y-3" data-oid="4khsefd">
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
                                                data-oid="t_8s5qa"
                                            >
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid="pq57j3l"
                                                >
                                                    <div
                                                        className="flex items-center gap-3"
                                                        data-oid="10m40gp"
                                                    >
                                                        <div
                                                            className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                                            data-oid="0sfo5j:"
                                                        >
                                                            {consultant.name.charAt(2)}
                                                        </div>
                                                        <div
                                                            className="text-right"
                                                            data-oid="2att:td"
                                                        >
                                                            <h3
                                                                className="font-bold text-gray-800"
                                                                data-oid="loh91-a"
                                                            >
                                                                {consultant.name}
                                                            </h3>
                                                            <p
                                                                className="text-sm text-gray-500"
                                                                data-oid="_5d3r3g"
                                                            >
                                                                {consultant.specialty}
                                                            </p>
                                                            <div
                                                                className="flex items-center gap-1 mt-1"
                                                                data-oid="15he0kn"
                                                            >
                                                                <span
                                                                    className="text-yellow-500"
                                                                    data-oid="pmakrlk"
                                                                >
                                                                    ⭐
                                                                </span>
                                                                <span
                                                                    className="text-sm text-gray-600"
                                                                    data-oid="._:0cqe"
                                                                >
                                                                    {consultant.rating}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right" data-oid="p2zep58">
                                                        <div
                                                            className="text-lg font-bold text-blue-600"
                                                            data-oid="0u3__r-"
                                                        >
                                                            {consultant.price}
                                                        </div>
                                                        <button
                                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm mt-2 hover:bg-blue-700"
                                                            onClick={() =>
                                                                (window.location.href = '/book-now')
                                                            }
                                                            data-oid="tugxa30"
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
                            <div className="p-6" data-oid="ijefay7">
                                <h2
                                    className="text-lg font-bold mb-4 text-right"
                                    data-oid="wtvqne0"
                                >
                                    حجوزاتي
                                </h2>
                                <div className="space-y-3" data-oid="49e-qwo">
                                    <div
                                        className="bg-green-50 border border-green-200 rounded-xl p-4"
                                        data-oid="2pz6k.g"
                                    >
                                        <div
                                            className="flex justify-between items-center"
                                            data-oid="rxyhbda"
                                        >
                                            <span
                                                className="bg-green-500 text-white px-2 py-1 rounded-full text-xs"
                                                data-oid="qjohw49"
                                            >
                                                مؤكد
                                            </span>
                                            <div className="text-right" data-oid="g4bi_00">
                                                <h3 className="font-bold" data-oid="n_0pzbb">
                                                    د. أحمد محمد
                                                </h3>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="kgfwn.c"
                                                >
                                                    غداً - 2:00 م
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="bg-yellow-50 border border-yellow-200 rounded-xl p-4"
                                        data-oid="scvb5jb"
                                    >
                                        <div
                                            className="flex justify-between items-center"
                                            data-oid="4pjryec"
                                        >
                                            <span
                                                className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs"
                                                data-oid="q7porw9"
                                            >
                                                في الانتظار
                                            </span>
                                            <div className="text-right" data-oid="-29guol">
                                                <h3 className="font-bold" data-oid="8ujy66c">
                                                    د. فاطمة علي
                                                </h3>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="y.6h58."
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
                            <div className="p-6" data-oid="-ev34gg">
                                <div className="text-center mb-6" data-oid="zg0l5wx">
                                    <div className="text-4xl mb-4" data-oid="c0:9j_b">
                                        💬
                                    </div>
                                    <h2 className="text-lg font-bold mb-2" data-oid="m0acy0u">
                                        المحادثات
                                    </h2>
                                    <p className="text-gray-500 text-sm" data-oid=".urpt1m">
                                        تواصل مع المستشارين واحصل على إجابات فورية
                                    </p>
                                </div>

                                <div className="space-y-4" data-oid="m8ox2t4">
                                    {/* Recent Chats Preview */}
                                    <div
                                        className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                        data-oid="4vfa.-7"
                                    >
                                        <div
                                            className="flex items-center justify-between mb-3"
                                            data-oid="g1ytm85"
                                        >
                                            <button
                                                onClick={() => (window.location.href = '/chat')}
                                                className="text-blue-600 text-sm font-medium"
                                                data-oid="kp-gilk"
                                            >
                                                عرض الكل
                                            </button>
                                            <h3
                                                className="font-bold text-gray-800 text-right"
                                                data-oid="pe32e97"
                                            >
                                                المحادثات الأخيرة
                                            </h3>
                                        </div>

                                        <div className="space-y-3" data-oid="l4.bb4j">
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
                                                    data-oid="tqh4e47"
                                                >
                                                    <div className="relative" data-oid="jhpng.i">
                                                        <div
                                                            className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm"
                                                            data-oid="jzfjod8"
                                                        >
                                                            {chat.avatar}
                                                        </div>
                                                        <div
                                                            className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${chat.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                                            data-oid="lg.o7pl"
                                                        ></div>
                                                    </div>
                                                    <div
                                                        className="flex-1 text-right"
                                                        data-oid="arj3h6w"
                                                    >
                                                        <div
                                                            className="flex items-center justify-between mb-1"
                                                            data-oid="lp5y240"
                                                        >
                                                            <div
                                                                className="flex items-center gap-2"
                                                                data-oid="v25g973"
                                                            >
                                                                <span
                                                                    className="text-xs text-gray-500"
                                                                    data-oid="vxn56h0"
                                                                >
                                                                    {chat.time}
                                                                </span>
                                                                {chat.unread > 0 && (
                                                                    <span
                                                                        className="bg-blue-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center"
                                                                        data-oid="d-k3i:h"
                                                                    >
                                                                        {chat.unread}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <h4
                                                                className="font-bold text-gray-800 text-sm"
                                                                data-oid="7zmji4s"
                                                            >
                                                                {chat.name}
                                                            </h4>
                                                        </div>
                                                        <p
                                                            className="text-xs text-gray-500 mb-1"
                                                            data-oid="7368f74"
                                                        >
                                                            {chat.specialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-600 truncate"
                                                            data-oid="-yvg3j8"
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
                                        data-oid="gg2bgim"
                                    >
                                        <h3
                                            className="font-bold text-gray-800 mb-3 text-right"
                                            data-oid="12ou:o-"
                                        >
                                            إجراءات سريعة
                                        </h3>
                                        <div className="space-y-2" data-oid="fqeyzhs">
                                            <button
                                                onClick={() =>
                                                    (window.location.href = '/consultants')
                                                }
                                                className="w-full flex items-center justify-between p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                                                data-oid="8uk7o-v"
                                            >
                                                <svg
                                                    className="w-5 h-5 text-blue-600"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    data-oid="y2l2kgv"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                                        data-oid="a_.-feq"
                                                    />
                                                </svg>
                                                <span
                                                    className="text-blue-600 font-medium"
                                                    data-oid="ozf8j6d"
                                                >
                                                    بدء محادثة جديدة
                                                </span>
                                            </button>
                                            <button
                                                onClick={() => (window.location.href = '/chat')}
                                                className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                                data-oid="uzmw0.h"
                                            >
                                                <svg
                                                    className="w-5 h-5 text-gray-600"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    data-oid="xrtpb2r"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                                                        data-oid="g8ott0k"
                                                    />
                                                </svg>
                                                <span
                                                    className="text-gray-600 font-medium"
                                                    data-oid="1kxse_-"
                                                >
                                                    عرض جميع المحادثات
                                                </span>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Chat Tips */}
                                    <div
                                        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-100"
                                        data-oid="rul3l2i"
                                    >
                                        <h3
                                            className="font-bold text-gray-800 mb-2 text-right"
                                            data-oid="tedor_9"
                                        >
                                            💡 نصائح للمحادثة
                                        </h3>
                                        <ul
                                            className="text-sm text-gray-600 space-y-1 text-right"
                                            data-oid="edoy.2."
                                        >
                                            <li data-oid="s:z_iuh">• كن واضحاً في وصف مشكلتك</li>
                                            <li data-oid="vaqhydw">
                                                • اطرح أسئلة محددة للحصول على إجابات دقيقة
                                            </li>
                                            <li data-oid="u-6jb7t">• احترم وقت المستشار</li>
                                            <li data-oid="23hxs.s">
                                                • احفظ المحادثات المهمة للرجوع إليها
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'profile' && (
                            <div className="p-6" data-oid="sk6l_yl">
                                <div className="text-center mb-6" data-oid="7.zkjy.">
                                    <div
                                        className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold"
                                        data-oid="bi4vw8c"
                                    >
                                        م
                                    </div>
                                    <h2 className="text-xl font-bold" data-oid="e9_lkvy">
                                        محمد أحمد
                                    </h2>
                                    <p className="text-gray-500" data-oid=":3l1q4c">
                                        mohammed@example.com
                                    </p>
                                </div>

                                <div className="space-y-3" data-oid="hddij_u">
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
                                            data-oid="qahu.xr"
                                        >
                                            <svg
                                                className="w-5 h-5 text-gray-400"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="9_x33.u"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M9 5l7 7-7 7"
                                                    data-oid="of7q:go"
                                                />
                                            </svg>
                                            <div
                                                className="flex items-center gap-3"
                                                data-oid="zrev.0v"
                                            >
                                                <span className="text-xl" data-oid="50vcbxw">
                                                    {item.icon}
                                                </span>
                                                <span className="font-medium" data-oid="gefkrur">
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
                    <div className="border-t border-gray-200 bg-white" data-oid="kaay5q6">
                        <div className="flex justify-around py-2" data-oid="1qq.wtf">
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
                                    data-oid="-6866x."
                                >
                                    <span className="text-lg mb-1" data-oid="meugj1z">
                                        {tab.icon}
                                    </span>
                                    <span className="text-xs font-medium" data-oid="9ggtcvb">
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
