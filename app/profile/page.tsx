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
            data-oid="-ywrtpc"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="6vmv9_i"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="7ek57lu"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="c1n0fpu"
                    >
                        <span data-oid="0f5mpax">9:41</span>
                        <div className="flex gap-1" data-oid="8k8sr.r">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="ag317ye"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="l.hb.3h"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="icaq-xq"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="vbfhrxt"
                    >
                        <div className="flex items-center justify-between" data-oid="tk:-i6-">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="o7xkv00"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="or1rove"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="7w91337"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid=".86jp3m">
                                الملف الشخصي
                            </h1>
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="text-white"
                                data-oid="ojckulb"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="2e_mbxq"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                        data-oid="rejc-.w"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Profile Header */}
                    <div className="p-6 bg-white border-b border-gray-200" data-oid="ksm_ua1">
                        <div className="text-center mb-4" data-oid="v-1w_o:">
                            <div
                                className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold"
                                data-oid="7ikubbb"
                            >
                                {userProfile.avatar}
                            </div>
                            <h2 className="text-xl font-bold text-gray-800" data-oid="1n91v-i">
                                {userProfile.name}
                            </h2>
                            <p className="text-gray-500 text-sm" data-oid="7g2cm2l">
                                {userProfile.email}
                            </p>
                            <p className="text-gray-400 text-xs mt-1" data-oid="x6.pshe">
                                عضو منذ {new Date(userProfile.joinDate).toLocaleDateString('ar-SA')}
                            </p>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4" data-oid="y1x7fy5">
                            <div className="text-center" data-oid="fjj0zdz">
                                <div className="text-lg font-bold text-blue-600" data-oid="p7kzvcn">
                                    {userProfile.totalConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="ge6rlkn">
                                    إجمالي الاستشارات
                                </div>
                            </div>
                            <div className="text-center" data-oid="6w0rbni">
                                <div
                                    className="text-lg font-bold text-green-600"
                                    data-oid="3cs9o7l"
                                >
                                    {userProfile.completedConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="q_h4z4z">
                                    مكتملة
                                </div>
                            </div>
                            <div className="text-center" data-oid="ct4cv6m">
                                <div
                                    className="text-lg font-bold text-orange-600"
                                    data-oid="4hxw0ri"
                                >
                                    {userProfile.upcomingConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="zq1qscm">
                                    قادمة
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 bg-white" data-oid="wh48xtv">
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
                                data-oid="zui53r-"
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="04p.tet">
                        {activeTab === 'personal' && (
                            <div className="p-6 space-y-6" data-oid="ue5c84z">
                                {isEditing ? (
                                    /* Edit Mode */
                                    <div className="space-y-4" data-oid="rp.p51r">
                                        <div data-oid="gpr1xxs">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="vufqk6a"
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
                                                data-oid="czcj6iu"
                                            />
                                        </div>

                                        <div data-oid="_o68:c.">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="-mofdd7"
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
                                                data-oid="bmjbl2a"
                                            />
                                        </div>

                                        <div data-oid="h.sbhzd">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="m0bu4u-"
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
                                                data-oid="wa8qfwd"
                                            />
                                        </div>

                                        <div data-oid="0x:b6ds">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="dnm7hku"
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
                                                data-oid="o46_o-g"
                                            >
                                                <option value="العربية" data-oid="8asp_xe">
                                                    العربية
                                                </option>
                                                <option value="English" data-oid="581:2pt">
                                                    English
                                                </option>
                                            </select>
                                        </div>

                                        <div className="flex gap-3 pt-4" data-oid="edf3.7-">
                                            <button
                                                onClick={handleCancel}
                                                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                                data-oid="yw:_9ku"
                                            >
                                                إلغاء
                                            </button>
                                            <button
                                                onClick={handleSave}
                                                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold"
                                                data-oid="meaonu."
                                            >
                                                حفظ
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    /* View Mode */
                                    <div className="space-y-4" data-oid=":defc0k">
                                        <div
                                            className="bg-white rounded-xl p-4 border border-gray-200"
                                            data-oid=":3gqvs."
                                        >
                                            <h3
                                                className="font-bold text-gray-800 mb-3 text-right"
                                                data-oid="ig55mk9"
                                            >
                                                المعلومات الأساسية
                                            </h3>
                                            <div className="space-y-3" data-oid="kpmnr8y">
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="s0p54rr"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="66--9a_"
                                                    >
                                                        {userProfile.name}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="qowstzb"
                                                    >
                                                        الاسم
                                                    </span>
                                                </div>
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="co_j5yw"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="agz6wlm"
                                                    >
                                                        {userProfile.email}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="m2zxq.."
                                                    >
                                                        البريد الإلكتروني
                                                    </span>
                                                </div>
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="8734yx7"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="5lar4zz"
                                                    >
                                                        {userProfile.phone}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="vbjpvx4"
                                                    >
                                                        رقم الهاتف
                                                    </span>
                                                </div>
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="uvkf1-g"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="o:j-qs_"
                                                    >
                                                        {userProfile.preferredLanguage}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="kgbgqb."
                                                    >
                                                        اللغة المفضلة
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="bg-white rounded-xl p-4 border border-gray-200"
                                            data-oid="fl.k4n8"
                                        >
                                            <h3
                                                className="font-bold text-gray-800 mb-3 text-right"
                                                data-oid="vfv26.r"
                                            >
                                                المستشارون المفضلون
                                            </h3>
                                            <div className="space-y-2" data-oid="iqcaxch">
                                                {userProfile.favoriteConsultants.map(
                                                    (consultant, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex items-center justify-between p-2 bg-blue-50 rounded-lg"
                                                            data-oid="45tvpg0"
                                                        >
                                                            <button
                                                                className="text-blue-600 text-sm"
                                                                data-oid="k69jwp5"
                                                            >
                                                                عرض الملف
                                                            </button>
                                                            <span
                                                                className="text-gray-700 text-sm"
                                                                data-oid="ba4e68j"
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
                            <div className="p-6 space-y-6" data-oid="j460_gb">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="q-s7vi2"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid=".naqhsf"
                                    >
                                        إعدادات الإشعارات
                                    </h3>
                                    <div className="space-y-4" data-oid="i6xex:m">
                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="mn8atj7"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.email}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                                data-oid="94sebnp"
                                            />

                                            <div className="text-right" data-oid="rnlkegb">
                                                <div className="font-medium" data-oid="z8hlfym">
                                                    إشعارات البريد الإلكتروني
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="tz1k:lb"
                                                >
                                                    تلقي إشعارات عبر البريد الإلكتروني
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="u.bxlg."
                                        >
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.sms}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                                data-oid="mlcu::_"
                                            />

                                            <div className="text-right" data-oid="o3x2rsc">
                                                <div className="font-medium" data-oid="bjxgn7p">
                                                    الرسائل النصية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="g0xlx5p"
                                                >
                                                    تلقي إشعارات عبر الرسائل النصية
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="7eahe:c"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.push}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                                data-oid="l_.dzo."
                                            />

                                            <div className="text-right" data-oid="glb9bfd">
                                                <div className="font-medium" data-oid=".040q2b">
                                                    الإشعارات الفورية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="1ipdglp"
                                                >
                                                    تلقي إشعارات فورية في التطبيق
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="bs5au4j"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="zktj8q4"
                                    >
                                        إعدادات الخصوصية
                                    </h3>
                                    <div className="space-y-3" data-oid="wa46dsa">
                                        <button
                                            className="w-full text-right p-3 hover:bg-gray-50 rounded-lg"
                                            data-oid="s7c5p50"
                                        >
                                            <div className="font-medium" data-oid="dp7p-3x">
                                                إدارة البيانات الشخصية
                                            </div>
                                            <div
                                                className="text-sm text-gray-500"
                                                data-oid="l6n5kus"
                                            >
                                                عرض وتحديث بياناتك الشخصية
                                            </div>
                                        </button>
                                        <button
                                            className="w-full text-right p-3 hover:bg-gray-50 rounded-lg"
                                            data-oid="4.mvqno"
                                        >
                                            <div className="font-medium" data-oid="ao8x911">
                                                سجل النشاط
                                            </div>
                                            <div
                                                className="text-sm text-gray-500"
                                                data-oid="pkizv6v"
                                            >
                                                عرض سجل نشاطك في التطبيق
                                            </div>
                                        </button>
                                        <button
                                            className="w-full text-right p-3 hover:bg-gray-50 rounded-lg text-red-600"
                                            data-oid="v4fmetm"
                                        >
                                            <div className="font-medium" data-oid="5_taomt">
                                                حذف الحساب
                                            </div>
                                            <div
                                                className="text-sm text-red-400"
                                                data-oid="t6rau0l"
                                            >
                                                حذف حسابك نهائياً من التطبيق
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'payment' && (
                            <div className="p-6 space-y-6" data-oid="3it53ry">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="tislwt6"
                                >
                                    <div
                                        className="flex items-center justify-between mb-4"
                                        data-oid="2pow_-2"
                                    >
                                        <button
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="2s8f:y0"
                                        >
                                            + إضافة بطاقة
                                        </button>
                                        <h3
                                            className="font-bold text-gray-800 text-right"
                                            data-oid="abjrgz7"
                                        >
                                            طرق الدفع
                                        </h3>
                                    </div>
                                    <div className="space-y-3" data-oid="b:jjwxd">
                                        {userProfile.paymentMethods.map((method) => (
                                            <div
                                                key={method.id}
                                                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                                                data-oid="a.dyiiw"
                                            >
                                                <div
                                                    className="flex items-center gap-2"
                                                    data-oid="0xdxccm"
                                                >
                                                    {method.isDefault && (
                                                        <span
                                                            className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
                                                            data-oid=":w54z3g"
                                                        >
                                                            افتراضي
                                                        </span>
                                                    )}
                                                    <button
                                                        className="text-red-600 text-sm"
                                                        data-oid="9sc1z7u"
                                                    >
                                                        حذف
                                                    </button>
                                                </div>
                                                <div className="text-right" data-oid="e0u5e-h">
                                                    <div
                                                        className="font-medium capitalize"
                                                        data-oid="sriy46z"
                                                    >
                                                        {method.type} •••• {method.last4}
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="4xputjm"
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
                                    data-oid="ri9xjrr"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="rr2hn7t"
                                    >
                                        سجل المدفوعات
                                    </h3>
                                    <div className="space-y-3" data-oid="cxe.ls_">
                                        <div
                                            className="flex items-center justify-between p-3 border-b border-gray-100"
                                            data-oid=".irwswv"
                                        >
                                            <span
                                                className="text-green-600 font-medium"
                                                data-oid="3:f5nhn"
                                            >
                                                150 ريال
                                            </span>
                                            <div className="text-right" data-oid="7g:g5nm">
                                                <div className="font-medium" data-oid="a8.pd-a">
                                                    استشارة قانونية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="vfzlrwi"
                                                >
                                                    15 يناير 2024
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="flex items-center justify-between p-3 border-b border-gray-100"
                                            data-oid="0n6n3dl"
                                        >
                                            <span
                                                className="text-green-600 font-medium"
                                                data-oid="dlgtpnn"
                                            >
                                                200 ريال
                                            </span>
                                            <div className="text-right" data-oid="ax-q:rg">
                                                <div className="font-medium" data-oid="mru38q0">
                                                    استشارة طبية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="3kq4s5k"
                                                >
                                                    10 يناير 2024
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="flex items-center justify-between p-3"
                                            data-oid="xyvggg8"
                                        >
                                            <span
                                                className="text-green-600 font-medium"
                                                data-oid="cdpvklq"
                                            >
                                                120 ريال
                                            </span>
                                            <div className="text-right" data-oid="cbr4h1v">
                                                <div className="font-medium" data-oid="lcrobaz">
                                                    استشارة تقنية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="ifmqgie"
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
