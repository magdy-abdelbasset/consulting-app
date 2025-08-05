'use client';

import { useState } from 'react';

interface UserProfile {
    name: string;
    email: string;
    phone: string;
    avatar: string;
    joinDate: string;
    totalConsultations: number;
    completedConsultations: number;
    upcomingConsultations: number;
    favoriteConsultants: string[];
    preferredLanguage: string;
    notifications: {
        email: boolean;
        sms: boolean;
        push: boolean;
    };
    paymentMethods: {
        id: string;
        type: string;
        last4: string;
        isDefault: boolean;
    }[];
}

// Sample user data - in a real app this would come from an API
const userProfile: UserProfile = {
    name: 'محمد أحمد',
    email: 'mohammed@example.com',
    phone: '+966501234567',
    avatar: 'م',
    joinDate: '2023-06-15',
    totalConsultations: 12,
    completedConsultations: 10,
    upcomingConsultations: 2,
    favoriteConsultants: ['د. أحمد محمد', 'د. فاطمة علي'],
    preferredLanguage: 'العربية',
    notifications: {
        email: true,
        sms: true,
        push: false,
    },
    paymentMethods: [
        {
            id: '1',
            type: 'visa',
            last4: '4532',
            isDefault: true,
        },
        {
            id: '2',
            type: 'mastercard',
            last4: '8765',
            isDefault: false,
        },
    ],
};

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState('personal');
    const [isEditing, setIsEditing] = useState(false);
    const [editedProfile, setEditedProfile] = useState(userProfile);

    const handleSave = () => {
        // In a real app, this would save to an API
        console.log('Saving profile:', editedProfile);
        setIsEditing(false);
        alert('تم حفظ التغييرات بنجاح');
    };

    const handleCancel = () => {
        setEditedProfile(userProfile);
        setIsEditing(false);
    };

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="1cu23zj"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="ex5q-yx"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="i92d2-k"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="-.ro2gi"
                    >
                        <span data-oid="lwy:6ao">9:41</span>
                        <div className="flex gap-1" data-oid="1ftfart">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="9i_ymu7"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid=".z:dpfw"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="gjimg:1"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="1q2eump"
                    >
                        <div className="flex items-center justify-between" data-oid="u827i:2">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="ngzjyl7"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="1c5d8yw"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="x6lp0dn"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="2rdmsx5">
                                الملف الشخصي
                            </h1>
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="text-white"
                                data-oid="xniyv0_"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="qju4g5p"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                        data-oid="_35w6y0"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Profile Header */}
                    <div className="p-6 bg-white border-b border-gray-200" data-oid="ldzck2m">
                        <div className="text-center mb-4" data-oid="2hgx_h0">
                            <div
                                className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold"
                                data-oid="fcghmxg"
                            >
                                {userProfile.avatar}
                            </div>
                            <h2 className="text-xl font-bold text-gray-800" data-oid="l5i30t6">
                                {userProfile.name}
                            </h2>
                            <p className="text-gray-500 text-sm" data-oid="pujqbyp">
                                {userProfile.email}
                            </p>
                            <p className="text-gray-400 text-xs mt-1" data-oid="o10jxnj">
                                عضو منذ {new Date(userProfile.joinDate).toLocaleDateString('ar-SA')}
                            </p>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4" data-oid="lclovlf">
                            <div className="text-center" data-oid="0ubcx3i">
                                <div className="text-lg font-bold text-blue-600" data-oid="y09-yer">
                                    {userProfile.totalConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="ul2_ar:">
                                    إجمالي الاستشارات
                                </div>
                            </div>
                            <div className="text-center" data-oid="znx9avt">
                                <div
                                    className="text-lg font-bold text-green-600"
                                    data-oid="0d742ne"
                                >
                                    {userProfile.completedConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="f6au8_p">
                                    مكتملة
                                </div>
                            </div>
                            <div className="text-center" data-oid="061gnic">
                                <div
                                    className="text-lg font-bold text-orange-600"
                                    data-oid="grfpia0"
                                >
                                    {userProfile.upcomingConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="yp1et_i">
                                    قادمة
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 bg-white" data-oid="c5l60kc">
                        {[
                            { id: 'personal', label: 'البيانات الشخصية' },
                            { id: 'settings', label: 'الإعدادات' },
                            { id: 'payment', label: 'الدفع' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex-1 py-3 px-2 text-xs font-medium ${
                                    activeTab === tab.id
                                        ? 'text-blue-600 border-b-2 border-blue-600'
                                        : 'text-gray-500'
                                }`}
                                data-oid="cvalrm6"
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="m2ciu4.">
                        {activeTab === 'personal' && (
                            <div className="p-6 space-y-6" data-oid="9dssqa7">
                                {isEditing ? (
                                    /* Edit Mode */
                                    <div className="space-y-4" data-oid="6jp.:s8">
                                        <div data-oid="03gocm1">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="fnuzx7x"
                                            >
                                                الاسم الكامل
                                            </label>
                                            <input
                                                type="text"
                                                value={editedProfile.name}
                                                onChange={(e) =>
                                                    setEditedProfile({
                                                        ...editedProfile,
                                                        name: e.target.value,
                                                    })
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                                data-oid="9v:m3yl"
                                            />
                                        </div>

                                        <div data-oid="f0lfzce">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="5zdss8e"
                                            >
                                                البريد الإلكتروني
                                            </label>
                                            <input
                                                type="email"
                                                value={editedProfile.email}
                                                onChange={(e) =>
                                                    setEditedProfile({
                                                        ...editedProfile,
                                                        email: e.target.value,
                                                    })
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                                data-oid="bbjdg36"
                                            />
                                        </div>

                                        <div data-oid="ntcc6da">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="ruf8r9z"
                                            >
                                                رقم الهاتف
                                            </label>
                                            <input
                                                type="tel"
                                                value={editedProfile.phone}
                                                onChange={(e) =>
                                                    setEditedProfile({
                                                        ...editedProfile,
                                                        phone: e.target.value,
                                                    })
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                                data-oid="13xj828"
                                            />
                                        </div>

                                        <div data-oid="0xjqfrh">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="xu0zp2o"
                                            >
                                                اللغة المفضلة
                                            </label>
                                            <select
                                                value={editedProfile.preferredLanguage}
                                                onChange={(e) =>
                                                    setEditedProfile({
                                                        ...editedProfile,
                                                        preferredLanguage: e.target.value,
                                                    })
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                                data-oid="nyrw2f5"
                                            >
                                                <option value="العربية" data-oid="38avfdu">
                                                    العربية
                                                </option>
                                                <option value="English" data-oid="o:u1lep">
                                                    English
                                                </option>
                                            </select>
                                        </div>

                                        <div className="flex gap-3 pt-4" data-oid="1xw-.8-">
                                            <button
                                                onClick={handleCancel}
                                                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                                data-oid="f:t0c80"
                                            >
                                                إلغاء
                                            </button>
                                            <button
                                                onClick={handleSave}
                                                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold"
                                                data-oid="tqh4e8j"
                                            >
                                                حفظ
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    /* View Mode */
                                    <div className="space-y-4" data-oid="9bck4_z">
                                        <div
                                            className="bg-white rounded-xl p-4 border border-gray-200"
                                            data-oid="krl9qlk"
                                        >
                                            <h3
                                                className="font-bold text-gray-800 mb-3 text-right"
                                                data-oid="vedo7dx"
                                            >
                                                المعلومات الأساسية
                                            </h3>
                                            <div className="space-y-3" data-oid="6st7dgp">
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="1nk5b9s"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="_vmxkgg"
                                                    >
                                                        {userProfile.name}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="db3sume"
                                                    >
                                                        الاسم
                                                    </span>
                                                </div>
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="c6xyq12"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="4tyud8-"
                                                    >
                                                        {userProfile.email}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="nmkgmim"
                                                    >
                                                        البريد الإلكتروني
                                                    </span>
                                                </div>
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="zuf491:"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="wv6lnkd"
                                                    >
                                                        {userProfile.phone}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="q3gtj_g"
                                                    >
                                                        رقم الهاتف
                                                    </span>
                                                </div>
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="1g-oiwb"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="29hexf2"
                                                    >
                                                        {userProfile.preferredLanguage}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="3pfrk53"
                                                    >
                                                        اللغة المفضلة
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="bg-white rounded-xl p-4 border border-gray-200"
                                            data-oid="jtpw0r."
                                        >
                                            <h3
                                                className="font-bold text-gray-800 mb-3 text-right"
                                                data-oid="3fw-wve"
                                            >
                                                المستشارون المفضلون
                                            </h3>
                                            <div className="space-y-2" data-oid="jo5y-md">
                                                {userProfile.favoriteConsultants.map(
                                                    (consultant, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex items-center justify-between p-2 bg-blue-50 rounded-lg"
                                                            data-oid="0fecs.3"
                                                        >
                                                            <button
                                                                className="text-blue-600 text-sm"
                                                                data-oid="292g_ih"
                                                            >
                                                                عرض الملف
                                                            </button>
                                                            <span
                                                                className="text-gray-700 text-sm"
                                                                data-oid="ldi5kgi"
                                                            >
                                                                {consultant}
                                                            </span>
                                                        </div>
                                                    ),
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'settings' && (
                            <div className="p-6 space-y-6" data-oid="l9fgmpx">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="2kc7l3m"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid=":w1o7.l"
                                    >
                                        إعدادات الإشعارات
                                    </h3>
                                    <div className="space-y-4" data-oid=":zjvrak">
                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="nrrwwv-"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.email}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                                data-oid="qux6cu4"
                                            />

                                            <div className="text-right" data-oid="9six..8">
                                                <div className="font-medium" data-oid="--krgf_">
                                                    إشعارات البريد الإلكتروني
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="mddaj4e"
                                                >
                                                    تلقي إشعارات عبر البريد الإلكتروني
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="99jrrxl"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.sms}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                                data-oid=":937sn9"
                                            />

                                            <div className="text-right" data-oid="fkb35l3">
                                                <div className="font-medium" data-oid="i1t-.3g">
                                                    الرسائل النصية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="bxjmsic"
                                                >
                                                    تلقي إشعارات عبر الرسائل النصية
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="j4-g:g8"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.push}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                                data-oid="e8v-vf:"
                                            />

                                            <div className="text-right" data-oid="s2wkv_h">
                                                <div className="font-medium" data-oid="_:7q4zu">
                                                    الإشعارات الفورية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="e78yg_y"
                                                >
                                                    تلقي إشعارات فورية في التطبيق
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="q4bsrhi"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="z7cqpl:"
                                    >
                                        إعدادات الخصوصية
                                    </h3>
                                    <div className="space-y-3" data-oid="ya-u0e_">
                                        <button
                                            className="w-full text-right p-3 hover:bg-gray-50 rounded-lg"
                                            data-oid="iojrqbo"
                                        >
                                            <div className="font-medium" data-oid="9gum4or">
                                                إدارة البيانات الشخصية
                                            </div>
                                            <div
                                                className="text-sm text-gray-500"
                                                data-oid="0ki5q4v"
                                            >
                                                عرض وتحديث بياناتك الشخصية
                                            </div>
                                        </button>
                                        <button
                                            className="w-full text-right p-3 hover:bg-gray-50 rounded-lg"
                                            data-oid="67nrdgc"
                                        >
                                            <div className="font-medium" data-oid="4oye7ul">
                                                سجل النشاط
                                            </div>
                                            <div
                                                className="text-sm text-gray-500"
                                                data-oid="_h66.f6"
                                            >
                                                عرض سجل نشاطك في التطبيق
                                            </div>
                                        </button>
                                        <button
                                            className="w-full text-right p-3 hover:bg-gray-50 rounded-lg text-red-600"
                                            data-oid="_yf.2o8"
                                        >
                                            <div className="font-medium" data-oid="33huzcw">
                                                حذف الحساب
                                            </div>
                                            <div
                                                className="text-sm text-red-400"
                                                data-oid="otc4-u7"
                                            >
                                                حذف حسابك نهائياً من التطبيق
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'payment' && (
                            <div className="p-6 space-y-6" data-oid="5g.dbh4">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="3f4ws9x"
                                >
                                    <div
                                        className="flex items-center justify-between mb-4"
                                        data-oid="z0a2efl"
                                    >
                                        <button
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="v6lq_zx"
                                        >
                                            + إضافة بطاقة
                                        </button>
                                        <h3
                                            className="font-bold text-gray-800 text-right"
                                            data-oid="srpud-r"
                                        >
                                            طرق الدفع
                                        </h3>
                                    </div>
                                    <div className="space-y-3" data-oid="4m2h91y">
                                        {userProfile.paymentMethods.map((method) => (
                                            <div
                                                key={method.id}
                                                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                                                data-oid="wqc:wy8"
                                            >
                                                <div
                                                    className="flex items-center gap-2"
                                                    data-oid="048:74b"
                                                >
                                                    {method.isDefault && (
                                                        <span
                                                            className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
                                                            data-oid="9h1.qlu"
                                                        >
                                                            افتراضي
                                                        </span>
                                                    )}
                                                    <button
                                                        className="text-red-600 text-sm"
                                                        data-oid="b8dua0h"
                                                    >
                                                        حذف
                                                    </button>
                                                </div>
                                                <div className="text-right" data-oid="2zwvni4">
                                                    <div
                                                        className="font-medium capitalize"
                                                        data-oid="pd03_p4"
                                                    >
                                                        {method.type} •••• {method.last4}
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="od_cr8q"
                                                    >
                                                        بطاقة ائتمان
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="x3878hd"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="9wtr_qc"
                                    >
                                        سجل المدفوعات
                                    </h3>
                                    <div className="space-y-3" data-oid="m9nu8pb">
                                        <div
                                            className="flex items-center justify-between p-3 border-b border-gray-100"
                                            data-oid="pk7-yem"
                                        >
                                            <span
                                                className="text-green-600 font-medium"
                                                data-oid="400jc9f"
                                            >
                                                150 ريال
                                            </span>
                                            <div className="text-right" data-oid="m17j8q-">
                                                <div className="font-medium" data-oid="ckmkk7s">
                                                    استشارة قانونية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid=":9i0isy"
                                                >
                                                    15 يناير 2024
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="flex items-center justify-between p-3 border-b border-gray-100"
                                            data-oid="xg2r1s3"
                                        >
                                            <span
                                                className="text-green-600 font-medium"
                                                data-oid="cnnoag-"
                                            >
                                                200 ريال
                                            </span>
                                            <div className="text-right" data-oid="hkfb0h.">
                                                <div className="font-medium" data-oid="hwi8543">
                                                    استشارة طبية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="j75k7r5"
                                                >
                                                    10 يناير 2024
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="flex items-center justify-between p-3"
                                            data-oid="ghu4ddu"
                                        >
                                            <span
                                                className="text-green-600 font-medium"
                                                data-oid=".43w10."
                                            >
                                                120 ريال
                                            </span>
                                            <div className="text-right" data-oid="khxwbx.">
                                                <div className="font-medium" data-oid="a7uia:b">
                                                    استشارة تقنية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="xzi1xii"
                                                >
                                                    5 يناير 2024
                                                </div>
                                            </div>
                                        </div>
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
