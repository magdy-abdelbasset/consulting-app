'use client';

import { useState } from 'react';

export default function ConsultantDashboard() {
    const [activeTab, setActiveTab] = useState('dashboard');

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="bmz6_e7"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="0eniyg1"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="nnwn-yv"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="nqsyd3c"
                    >
                        <span data-oid="4q.f-8e">9:41</span>
                        <div className="flex gap-1" data-oid="0n45gun">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="45ev_nu"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="e00n-ph"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="6ca19ir"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white"
                        data-oid="4aqvdve"
                    >
                        <div className="flex items-center justify-between mb-2" data-oid="fd7dn2r">
                            <button className="relative text-white" data-oid="dtfx1:3">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="jvyur4p"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 17h5l-5 5v-5z"
                                        data-oid="w3iomhm"
                                    />
                                </svg>
                                <div
                                    className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center"
                                    data-oid="g1w4srw"
                                >
                                    <span
                                        className="text-xs text-white font-bold"
                                        data-oid="t2d6wys"
                                    >
                                        5
                                    </span>
                                </div>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="yknvixj">
                                لوحة المستشار
                            </h1>
                            <button className="text-white" data-oid="8zw17c3">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="8ueh6d5"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                                        data-oid="7n5dns1"
                                    />

                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                        data-oid="ot24u.4"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-green-100 text-sm" data-oid="zbzoylv">
                            إدارة استشاراتك وعملائك
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="xsm60rz">
                        {activeTab === 'dashboard' && (
                            <div className="p-6" data-oid="98c0fpy">
                                {/* Stats Cards */}
                                <div className="grid grid-cols-2 gap-3 mb-6" data-oid="n1dxtjt">
                                    <div
                                        className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white"
                                        data-oid="03nizmb"
                                    >
                                        <div className="text-2xl font-bold" data-oid="88ahrm7">
                                            24
                                        </div>
                                        <div className="text-sm opacity-90" data-oid="0fv8omy">
                                            استشارات اليوم
                                        </div>
                                    </div>
                                    <div
                                        className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white"
                                        data-oid="b0bgyei"
                                    >
                                        <div className="text-2xl font-bold" data-oid="2m02p37">
                                            3,200
                                        </div>
                                        <div className="text-sm opacity-90" data-oid="f-jaxf1">
                                            ريال هذا الشهر
                                        </div>
                                    </div>
                                    <div
                                        className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-4 text-white"
                                        data-oid="s-4amzq"
                                    >
                                        <div className="text-2xl font-bold" data-oid="wx9md80">
                                            4.9
                                        </div>
                                        <div className="text-sm opacity-90" data-oid="_t:9igj">
                                            التقييم العام
                                        </div>
                                    </div>
                                    <div
                                        className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-4 text-white"
                                        data-oid="640g7iw"
                                    >
                                        <div className="text-2xl font-bold" data-oid="x5ifyn:">
                                            156
                                        </div>
                                        <div className="text-sm opacity-90" data-oid="_qe7621">
                                            عميل نشط
                                        </div>
                                    </div>
                                </div>

                                {/* Today's Schedule */}
                                <div className="mb-6" data-oid="49c1dqy">
                                    <div
                                        className="flex items-center justify-between mb-3"
                                        data-oid="t:t9fdl"
                                    >
                                        <button
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="0ofbcwq"
                                        >
                                            عرض الكل
                                        </button>
                                        <h2
                                            className="text-lg font-bold text-right"
                                            data-oid="w0.wc-8"
                                        >
                                            جدول اليوم
                                        </h2>
                                    </div>
                                    <div className="space-y-3" data-oid="4i:7y7r">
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
                                                data-oid="pbo-slt"
                                            >
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid="e1z.5ye"
                                                >
                                                    <div
                                                        className="flex items-center gap-2"
                                                        data-oid="2_2up83"
                                                    >
                                                        <span
                                                            className={`px-2 py-1 rounded-full text-xs ${
                                                                appointment.status === 'confirmed'
                                                                    ? 'bg-green-100 text-green-600'
                                                                    : 'bg-yellow-100 text-yellow-600'
                                                            }`}
                                                            data-oid="tl.hgof"
                                                        >
                                                            {appointment.status === 'confirmed'
                                                                ? 'مؤكد'
                                                                : 'في الانتظار'}
                                                        </span>
                                                        <span
                                                            className="text-sm text-gray-500"
                                                            data-oid="6ty_s5i"
                                                        >
                                                            {appointment.time}
                                                        </span>
                                                    </div>
                                                    <div className="text-right" data-oid="xczji-w">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid="qfvms6l"
                                                        >
                                                            {appointment.client}
                                                        </h3>
                                                        <p
                                                            className="text-sm text-gray-500"
                                                            data-oid="77qvca1"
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
                                <div className="mb-6" data-oid="5fack8a">
                                    <h2
                                        className="text-lg font-bold text-right mb-3"
                                        data-oid="ubhyfcs"
                                    >
                                        إجراءات سريعة
                                    </h2>
                                    <div className="grid grid-cols-2 gap-3" data-oid="ytkq875">
                                        <button
                                            className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center"
                                            data-oid="zkr6mt:"
                                        >
                                            <div className="text-2xl mb-2" data-oid="u2d.i3v">
                                                📅
                                            </div>
                                            <div
                                                className="text-sm font-medium text-blue-600"
                                                data-oid="_zdxyz7"
                                            >
                                                إدارة المواعيد
                                            </div>
                                        </button>
                                        <button
                                            className="bg-green-50 border border-green-200 rounded-xl p-4 text-center"
                                            data-oid="t8z.pwl"
                                        >
                                            <div className="text-2xl mb-2" data-oid="8mhrqb6">
                                                👥
                                            </div>
                                            <div
                                                className="text-sm font-medium text-green-600"
                                                data-oid="u6cxs2g"
                                            >
                                                إدارة العملاء
                                            </div>
                                        </button>
                                        <button
                                            className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-center"
                                            data-oid="r0qht18"
                                        >
                                            <div className="text-2xl mb-2" data-oid="863duip">
                                                💰
                                            </div>
                                            <div
                                                className="text-sm font-medium text-purple-600"
                                                data-oid="rqtw32v"
                                            >
                                                تقارير الأرباح
                                            </div>
                                        </button>
                                        <button
                                            className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center"
                                            data-oid="co2zmms"
                                        >
                                            <div className="text-2xl mb-2" data-oid="de35724">
                                                ⚙️
                                            </div>
                                            <div
                                                className="text-sm font-medium text-orange-600"
                                                data-oid="mp3f4wf"
                                            >
                                                الإعدادات
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'appointments' && (
                            <div className="p-6" data-oid="ondvffo">
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid="5adg99b"
                                >
                                    <button
                                        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
                                        data-oid="0atw089"
                                    >
                                        + موعد جديد
                                    </button>
                                    <h2 className="text-lg font-bold text-right" data-oid="qwd81os">
                                        المواعيد
                                    </h2>
                                </div>

                                {/* Filter Tabs */}
                                <div className="flex gap-2 mb-4" data-oid="c:u8i5e">
                                    {['الكل', 'اليوم', 'هذا الأسبوع', 'مؤكد', 'في الانتظار'].map(
                                        (filter, index) => (
                                            <button
                                                key={index}
                                                className={`px-3 py-1 rounded-full text-sm ${
                                                    index === 0
                                                        ? 'bg-blue-600 text-white'
                                                        : 'bg-gray-100 text-gray-600'
                                                }`}
                                                data-oid="csbhw3f"
                                            >
                                                {filter}
                                            </button>
                                        ),
                                    )}
                                </div>

                                <div className="space-y-3" data-oid="ny9bg7_">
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
                                            data-oid="tksa18g"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-2"
                                                data-oid="4nyr5:t"
                                            >
                                                <div
                                                    className="flex items-center gap-2"
                                                    data-oid="j60r_2e"
                                                >
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-xs ${
                                                            appointment.status === 'confirmed'
                                                                ? 'bg-green-100 text-green-600'
                                                                : 'bg-yellow-100 text-yellow-600'
                                                        }`}
                                                        data-oid="zlde0.z"
                                                    >
                                                        {appointment.status === 'confirmed'
                                                            ? 'مؤكد'
                                                            : 'في الانتظار'}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="32sy5u8"
                                                    >
                                                        {appointment.date} - {appointment.time}
                                                    </span>
                                                </div>
                                                <div className="text-right" data-oid="_as979v">
                                                    <h3
                                                        className="font-bold text-gray-800"
                                                        data-oid="ekq2:jp"
                                                    >
                                                        {appointment.client}
                                                    </h3>
                                                    <p
                                                        className="text-sm text-gray-500"
                                                        data-oid="exdm-vg"
                                                    >
                                                        {appointment.type}
                                                    </p>
                                                </div>
                                            </div>
                                            <div
                                                className="flex items-center justify-between"
                                                data-oid="g0xxvy8"
                                            >
                                                <div className="flex gap-2" data-oid="-wd8u4d">
                                                    <button
                                                        className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
                                                        data-oid="rs10p6g"
                                                    >
                                                        تأكيد
                                                    </button>
                                                    <button
                                                        className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-xs"
                                                        data-oid="avhodsd"
                                                    >
                                                        تعديل
                                                    </button>
                                                </div>
                                                <span
                                                    className="text-lg font-bold text-green-600"
                                                    data-oid=":juv6:f"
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
                            <div className="p-6" data-oid="-02u9-e">
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid=":akawx5"
                                >
                                    <div className="relative" data-oid="q0c6chw">
                                        <input
                                            type="text"
                                            placeholder="البحث عن عميل..."
                                            className="w-48 p-2 pr-8 border border-gray-200 rounded-lg bg-gray-50 text-right text-sm"
                                            data-oid="g7ha:i2"
                                        />

                                        <svg
                                            className="w-4 h-4 absolute right-2 top-2.5 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="e4ss_fh"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                                data-oid="m_bz2wh"
                                            />
                                        </svg>
                                    </div>
                                    <h2 className="text-lg font-bold text-right" data-oid="o.bioms">
                                        العملاء
                                    </h2>
                                </div>

                                <div className="space-y-3" data-oid="g._mq8i">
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
                                            data-oid="49uyaq8"
                                        >
                                            <div
                                                className="flex items-center justify-between"
                                                data-oid="r-1mecj"
                                            >
                                                <div
                                                    className="flex items-center gap-3"
                                                    data-oid="oaj4gfa"
                                                >
                                                    <div
                                                        className="flex flex-col items-center"
                                                        data-oid="rx7hd_a"
                                                    >
                                                        <button
                                                            className="bg-blue-600 text-white p-2 rounded-lg text-xs mb-1"
                                                            data-oid="z1-df9o"
                                                        >
                                                            💬
                                                        </button>
                                                        <button
                                                            className="bg-green-600 text-white p-2 rounded-lg text-xs"
                                                            data-oid="gchuwqt"
                                                        >
                                                            📞
                                                        </button>
                                                    </div>
                                                    <div className="text-left" data-oid="4musazb">
                                                        <div
                                                            className="flex items-center gap-1 mb-1"
                                                            data-oid="eb_rkbe"
                                                        >
                                                            {[...Array(client.rating)].map(
                                                                (_, i) => (
                                                                    <span
                                                                        key={i}
                                                                        className="text-yellow-400 text-xs"
                                                                        data-oid="w_0o6fu"
                                                                    >
                                                                        ⭐
                                                                    </span>
                                                                ),
                                                            )}
                                                        </div>
                                                        <p
                                                            className="text-xs text-gray-500"
                                                            data-oid="q-ro.b6"
                                                        >
                                                            {client.consultations} استشارات
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-500"
                                                            data-oid="r89yqix"
                                                        >
                                                            آخر زيارة: {client.lastVisit}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right" data-oid="g_oezxi">
                                                    <div
                                                        className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm mb-2"
                                                        data-oid="qtpjmbj"
                                                    >
                                                        {client.name.charAt(0)}
                                                    </div>
                                                    <h3
                                                        className="font-bold text-gray-800 text-sm"
                                                        data-oid=".q0b:w6"
                                                    >
                                                        {client.name}
                                                    </h3>
                                                    <p
                                                        className="text-xs text-gray-500"
                                                        data-oid="fwvo8u0"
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
                            <div className="p-6" data-oid="eyq374o">
                                <h2
                                    className="text-lg font-bold text-right mb-4"
                                    data-oid=":ujk_nr"
                                >
                                    الأرباح والتقارير
                                </h2>

                                {/* Earnings Summary */}
                                <div
                                    className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-4 text-white mb-6"
                                    data-oid="z0fzp5h"
                                >
                                    <div className="text-center" data-oid="va8agtn">
                                        <div className="text-3xl font-bold mb-2" data-oid="uyenr7k">
                                            12,450 ريال
                                        </div>
                                        <div className="text-sm opacity-90" data-oid="w._3.w:">
                                            إجمالي الأرباح هذا الشهر
                                        </div>
                                        <div
                                            className="flex justify-center items-center gap-2 mt-2"
                                            data-oid="t:7p7ce"
                                        >
                                            <span className="text-xs" data-oid="d:0_0f_">
                                                +15% من الشهر الماضي
                                            </span>
                                            <span className="text-green-200" data-oid="lhy74v_">
                                                📈
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Monthly Breakdown */}
                                <div className="mb-6" data-oid="9qsbg6v">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid=":5itxxo"
                                    >
                                        تفصيل الأرباح الشهرية
                                    </h3>
                                    <div className="space-y-3" data-oid="fer1n7p">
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
                                                data-oid="zvsmfbs"
                                            >
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid="u8p9.et"
                                                >
                                                    <div className="text-left" data-oid="2phbwu.">
                                                        <div
                                                            className="text-lg font-bold text-green-600"
                                                            data-oid="rb1lx97"
                                                        >
                                                            {month.amount} ريال
                                                        </div>
                                                        <div
                                                            className="text-sm text-gray-500"
                                                            data-oid="7dxeiqy"
                                                        >
                                                            {month.consultations} استشارة
                                                        </div>
                                                        <div
                                                            className="text-xs text-green-600"
                                                            data-oid="ba37m1g"
                                                        >
                                                            {month.growth}
                                                        </div>
                                                    </div>
                                                    <div className="text-right" data-oid="a8988-t">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid="t17mo9c"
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
                                <div className="mb-6" data-oid="by9s5be">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="1-agbss"
                                    >
                                        طرق استلام الأرباح
                                    </h3>
                                    <div className="space-y-3" data-oid="n79sdwy">
                                        <div
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                            data-oid="y4izx77"
                                        >
                                            <div
                                                className="flex items-center justify-between"
                                                data-oid="5pom.lx"
                                            >
                                                <button
                                                    className="text-blue-600 text-sm"
                                                    data-oid="lwe2e:b"
                                                >
                                                    تعديل
                                                </button>
                                                <div
                                                    className="flex items-center gap-3"
                                                    data-oid="u-jj_lo"
                                                >
                                                    <div className="text-right" data-oid="isxino4">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid="6jjhufx"
                                                        >
                                                            البنك الأهلي
                                                        </h3>
                                                        <p
                                                            className="text-sm text-gray-500"
                                                            data-oid="dvyn_s."
                                                        >
                                                            **** **** **** 1234
                                                        </p>
                                                    </div>
                                                    <div
                                                        className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center"
                                                        data-oid="ylzur3o"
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
                    <div className="border-t border-gray-200 bg-white" data-oid="5ng5uj6">
                        <div className="flex justify-around py-2" data-oid="xfyx9p7">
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
                                    data-oid="c:3tyso"
                                >
                                    <span className="text-lg mb-1" data-oid=":rq6p1v">
                                        {tab.icon}
                                    </span>
                                    <span className="text-xs font-medium" data-oid="3jd2015">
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
