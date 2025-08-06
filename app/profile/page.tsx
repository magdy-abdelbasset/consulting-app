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
            data-oid="w9t.xi6"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="dp3o0lo"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="xe6651j"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="p_6lpyp"
                    >
                        <span data-oid="0l:cnmk">9:41</span>
                        <div className="flex gap-1" data-oid="mmib1oe">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="-0ufqze"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="kaqa61s"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="cs08x-h"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="sr:l0ot"
                    >
                        <div className="flex items-center justify-between" data-oid="w81r99s">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="hhhvaac"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="y4ukgn5"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="28gmasn"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="if8n:no">
                                الملف الشخصي
                            </h1>
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="text-white"
                                data-oid="yyzzy4f"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="1r0u5sv"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                        data-oid="dz.zq7l"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Profile Header */}
                    <div className="p-6 bg-white border-b border-gray-200" data-oid="_b:_zya">
                        <div className="text-center mb-4" data-oid=":9.hj.8">
                            <div
                                className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold"
                                data-oid="azplqr4"
                            >
                                {userProfile.avatar}
                            </div>
                            <h2 className="text-xl font-bold text-gray-800" data-oid="4-zd72l">
                                {userProfile.name}
                            </h2>
                            <p className="text-gray-500 text-sm" data-oid="6z8fs6f">
                                {userProfile.email}
                            </p>
                            <p className="text-gray-400 text-xs mt-1" data-oid="ui8kxl3">
                                عضو منذ {new Date(userProfile.joinDate).toLocaleDateString('ar-SA')}
                            </p>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4" data-oid="nq2l4xh">
                            <div className="text-center" data-oid="br1lsga">
                                <div className="text-lg font-bold text-blue-600" data-oid="uu2pqr:">
                                    {userProfile.totalConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="21x:1u2">
                                    إجمالي الاستشارات
                                </div>
                            </div>
                            <div className="text-center" data-oid="ois2mhr">
                                <div
                                    className="text-lg font-bold text-green-600"
                                    data-oid="2.ztp2z"
                                >
                                    {userProfile.completedConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="y3z93m-">
                                    مكتملة
                                </div>
                            </div>
                            <div className="text-center" data-oid="sky4ctb">
                                <div
                                    className="text-lg font-bold text-orange-600"
                                    data-oid="6mh8pda"
                                >
                                    {userProfile.upcomingConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="fc8h03c">
                                    قادمة
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 bg-white" data-oid="mtq2juz">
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
                                data-oid="7nzwajy"
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="1vd.6c4">
                        {activeTab === 'personal' && (
                            <div className="p-6 space-y-6" data-oid="jkzzecx">
                                {isEditing ? (
                                    /* Edit Mode */
                                    <div className="space-y-4" data-oid="xa2b93o">
                                        <div data-oid="_worvj6">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="fcuweex"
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
                                                data-oid="zm:ernz"
                                            />
                                        </div>

                                        <div data-oid="krq3svt">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="opqaujn"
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
                                                data-oid="jk:v4d3"
                                            />
                                        </div>

                                        <div data-oid="0k8ieol">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="sjsub:0"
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
                                                data-oid="k8u80fa"
                                            />
                                        </div>

                                        <div data-oid="t5:kfr9">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="vm3ef:f"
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
                                                data-oid="92efroa"
                                            >
                                                <option value="العربية" data-oid="p.cz-mz">
                                                    العربية
                                                </option>
                                                <option value="English" data-oid="7av6es9">
                                                    English
                                                </option>
                                            </select>
                                        </div>

                                        <div className="flex gap-3 pt-4" data-oid="_z.kqmt">
                                            <button
                                                onClick={handleCancel}
                                                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                                data-oid="ot-xabq"
                                            >
                                                إلغاء
                                            </button>
                                            <button
                                                onClick={handleSave}
                                                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold"
                                                data-oid="hox7:9h"
                                            >
                                                حفظ
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    /* View Mode */
                                    <div className="space-y-4" data-oid="fj3m0z.">
                                        <div
                                            className="bg-white rounded-xl p-4 border border-gray-200"
                                            data-oid="vbt-ktn"
                                        >
                                            <h3
                                                className="font-bold text-gray-800 mb-3 text-right"
                                                data-oid="_krigvm"
                                            >
                                                المعلومات الأساسية
                                            </h3>
                                            <div className="space-y-3" data-oid="s4u:ee0">
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="h6wss5."
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="vv:_e85"
                                                    >
                                                        {userProfile.name}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="c7_7r6y"
                                                    >
                                                        الاسم
                                                    </span>
                                                </div>
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="w:xr74x"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="3vkrzoa"
                                                    >
                                                        {userProfile.email}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="t.mz-v9"
                                                    >
                                                        البريد الإلكتروني
                                                    </span>
                                                </div>
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid=".j8lke_"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="_rajy6_"
                                                    >
                                                        {userProfile.phone}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="3j:zpc7"
                                                    >
                                                        رقم الهاتف
                                                    </span>
                                                </div>
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="xqf83nh"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="7hq3y1o"
                                                    >
                                                        {userProfile.preferredLanguage}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="e7bvaq4"
                                                    >
                                                        اللغة المفضلة
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="bg-white rounded-xl p-4 border border-gray-200"
                                            data-oid="t5gcc1r"
                                        >
                                            <h3
                                                className="font-bold text-gray-800 mb-3 text-right"
                                                data-oid=".nn:yox"
                                            >
                                                المستشارون المفضلون
                                            </h3>
                                            <div className="space-y-2" data-oid="uv.mvkf">
                                                {userProfile.favoriteConsultants.map(
                                                    (consultant, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex items-center justify-between p-2 bg-blue-50 rounded-lg"
                                                            data-oid="uag0ng5"
                                                        >
                                                            <button
                                                                className="text-blue-600 text-sm"
                                                                data-oid="bfa1.1c"
                                                            >
                                                                عرض الملف
                                                            </button>
                                                            <span
                                                                className="text-gray-700 text-sm"
                                                                data-oid="d0j9jyf"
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
                            <div className="p-6 space-y-6" data-oid="q7-01tj">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="975imch"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="fts3c:h"
                                    >
                                        إعدادات الإشعارات
                                    </h3>
                                    <div className="space-y-4" data-oid="za1ohp-">
                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="_l9jg1v"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.email}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                                data-oid="v1b2anu"
                                            />

                                            <div className="text-right" data-oid="qxqd83o">
                                                <div className="font-medium" data-oid="2woobk.">
                                                    إشعارات البريد الإلكتروني
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="t8fgjqn"
                                                >
                                                    تلقي إشعارات عبر البريد الإلكتروني
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="w-dh5d2"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.sms}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                                data-oid="ip4gkq_"
                                            />

                                            <div className="text-right" data-oid="i4c.cam">
                                                <div className="font-medium" data-oid="tszzn6m">
                                                    الرسائل النصية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="3fv6lx8"
                                                >
                                                    تلقي إشعارات عبر الرسائل النصية
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="3tt2pzg"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.push}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                                data-oid="-r1j2ww"
                                            />

                                            <div className="text-right" data-oid="uwcww0t">
                                                <div className="font-medium" data-oid="aocvqm0">
                                                    الإشعارات الفورية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="3utb04p"
                                                >
                                                    تلقي إشعارات فورية في التطبيق
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="wc.-sdd"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="owb08mc"
                                    >
                                        إعدادات الخصوصية
                                    </h3>
                                    <div className="space-y-3" data-oid="gus2nyu">
                                        <button
                                            className="w-full text-right p-3 hover:bg-gray-50 rounded-lg"
                                            data-oid="p-_5zci"
                                        >
                                            <div className="font-medium" data-oid=".12wfvh">
                                                إدارة البيانات الشخصية
                                            </div>
                                            <div
                                                className="text-sm text-gray-500"
                                                data-oid="cxhn9_p"
                                            >
                                                عرض وتحديث بياناتك الشخصية
                                            </div>
                                        </button>
                                        <button
                                            className="w-full text-right p-3 hover:bg-gray-50 rounded-lg"
                                            data-oid="c9qn6vf"
                                        >
                                            <div className="font-medium" data-oid="4lkvu9o">
                                                سجل النشاط
                                            </div>
                                            <div
                                                className="text-sm text-gray-500"
                                                data-oid="-3y3u54"
                                            >
                                                عرض سجل نشاطك في التطبيق
                                            </div>
                                        </button>
                                        <button
                                            className="w-full text-right p-3 hover:bg-gray-50 rounded-lg text-red-600"
                                            data-oid="6vm._lq"
                                        >
                                            <div className="font-medium" data-oid="fw1ubsk">
                                                حذف الحساب
                                            </div>
                                            <div
                                                className="text-sm text-red-400"
                                                data-oid="2oetdc."
                                            >
                                                حذف حسابك نهائياً من التطبيق
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'payment' && (
                            <div className="p-6 space-y-6" data-oid="0ijb6va">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="oqfap7m"
                                >
                                    <div
                                        className="flex items-center justify-between mb-4"
                                        data-oid="0f:6vlm"
                                    >
                                        <button
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="v-0r5i7"
                                        >
                                            + إضافة بطاقة
                                        </button>
                                        <h3
                                            className="font-bold text-gray-800 text-right"
                                            data-oid="n3922r9"
                                        >
                                            طرق الدفع
                                        </h3>
                                    </div>
                                    <div className="space-y-3" data-oid="c6i9tw6">
                                        {userProfile.paymentMethods.map((method) => (
                                            <div
                                                key={method.id}
                                                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                                                data-oid="_u-i75j"
                                            >
                                                <div
                                                    className="flex items-center gap-2"
                                                    data-oid="wkmiec."
                                                >
                                                    {method.isDefault && (
                                                        <span
                                                            className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
                                                            data-oid="tlvpjuo"
                                                        >
                                                            افتراضي
                                                        </span>
                                                    )}
                                                    <button
                                                        className="text-red-600 text-sm"
                                                        data-oid="uj7m1ye"
                                                    >
                                                        حذف
                                                    </button>
                                                </div>
                                                <div className="text-right" data-oid="1dsnj6b">
                                                    <div
                                                        className="font-medium capitalize"
                                                        data-oid="nu71x3p"
                                                    >
                                                        {method.type} •••• {method.last4}
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="ttl0pg8"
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
                                    data-oid="un50okp"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="toqbd8y"
                                    >
                                        سجل المدفوعات
                                    </h3>
                                    <div className="space-y-3" data-oid="fwuet.4">
                                        <div
                                            className="flex items-center justify-between p-3 border-b border-gray-100"
                                            data-oid=":tqbfs6"
                                        >
                                            <span
                                                className="text-green-600 font-medium"
                                                data-oid="qzyeaes"
                                            >
                                                150 ريال
                                            </span>
                                            <div className="text-right" data-oid="jwpz:92">
                                                <div className="font-medium" data-oid="raqc8uf">
                                                    استشارة قانونية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="igr7u8z"
                                                >
                                                    15 يناير 2024
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="flex items-center justify-between p-3 border-b border-gray-100"
                                            data-oid="qx2umeg"
                                        >
                                            <span
                                                className="text-green-600 font-medium"
                                                data-oid="28taw51"
                                            >
                                                200 ريال
                                            </span>
                                            <div className="text-right" data-oid="-dwu:sk">
                                                <div className="font-medium" data-oid="iber8vv">
                                                    استشارة طبية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="vl1_jj2"
                                                >
                                                    10 يناير 2024
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="flex items-center justify-between p-3"
                                            data-oid="vqctavi"
                                        >
                                            <span
                                                className="text-green-600 font-medium"
                                                data-oid="gv:unob"
                                            >
                                                120 ريال
                                            </span>
                                            <div className="text-right" data-oid="q:.gkac">
                                                <div className="font-medium" data-oid="1wdkv36">
                                                    استشارة تقنية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="wrjsk8j"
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
