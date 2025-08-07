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
            data-oid="ai5di0:"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="1u2hfls"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="oezv4k0"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="gua-7ss"
                    >
                        <span data-oid="2k:qfu6">9:41</span>
                        <div className="flex gap-1" data-oid="db-ca:-">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="3drn6lx"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="o57lth4"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="_cb98-r"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="hl1y-xf"
                    >
                        <div className="flex items-center justify-between" data-oid="s-:7-ab">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="7rq:-z8"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="elpiq_9"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="r-dg5no"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="ji4f2b5">
                                الملف الشخصي
                            </h1>
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="text-white"
                                data-oid="okcq16-"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="pqs1ula"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                        data-oid="e8uwb0x"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Profile Header */}
                    <div className="p-6 bg-white border-b border-gray-200" data-oid="1tcn50g">
                        <div className="text-center mb-4" data-oid="7xv5j85">
                            <div
                                className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold"
                                data-oid="gw8zwjd"
                            >
                                {userProfile.avatar}
                            </div>
                            <h2 className="text-xl font-bold text-gray-800" data-oid="9qt2uee">
                                {userProfile.name}
                            </h2>
                            <p className="text-gray-500 text-sm" data-oid="sj0c41k">
                                {userProfile.email}
                            </p>
                            <p className="text-gray-400 text-xs mt-1" data-oid="l0q_xin">
                                عضو منذ {new Date(userProfile.joinDate).toLocaleDateString('ar-SA')}
                            </p>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4" data-oid="2c-kezj">
                            <div className="text-center" data-oid="k3i_:3:">
                                <div className="text-lg font-bold text-blue-600" data-oid="o51sq-q">
                                    {userProfile.totalConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="c3tklya">
                                    إجمالي الاستشارات
                                </div>
                            </div>
                            <div className="text-center" data-oid="q4q9frj">
                                <div
                                    className="text-lg font-bold text-green-600"
                                    data-oid="xe_o3pr"
                                >
                                    {userProfile.completedConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="p8gkub:">
                                    مكتملة
                                </div>
                            </div>
                            <div className="text-center" data-oid="ugz_ddn">
                                <div
                                    className="text-lg font-bold text-orange-600"
                                    data-oid="x.rtjg9"
                                >
                                    {userProfile.upcomingConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="b66vth_">
                                    قادمة
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 bg-white" data-oid="tp5ms_1">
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
                                data-oid="pe.6ebm"
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="g873lfd">
                        {activeTab === 'personal' && (
                            <div className="p-6 space-y-6" data-oid=".7fbs7o">
                                {isEditing ? (
                                    /* Edit Mode */
                                    <div className="space-y-4" data-oid="zvoqsf0">
                                        <div data-oid="_llmgmv">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="q_:5ary"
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
                                                data-oid="3n42_r4"
                                            />
                                        </div>

                                        <div data-oid="kx5908w">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="igebprp"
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
                                                data-oid="2996r99"
                                            />
                                        </div>

                                        <div data-oid=":51o56l">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="_5enjf5"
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
                                                data-oid="omjnfu7"
                                            />
                                        </div>

                                        <div data-oid="fv2:.gc">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="bbv3tgx"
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
                                                data-oid="oc:tt36"
                                            >
                                                <option value="العربية" data-oid="0odghbz">
                                                    العربية
                                                </option>
                                                <option value="English" data-oid="kufta8.">
                                                    English
                                                </option>
                                            </select>
                                        </div>

                                        <div className="flex gap-3 pt-4" data-oid="gqyphs8">
                                            <button
                                                onClick={handleCancel}
                                                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                                data-oid="9.btb7s"
                                            >
                                                إلغاء
                                            </button>
                                            <button
                                                onClick={handleSave}
                                                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold"
                                                data-oid="aqdg620"
                                            >
                                                حفظ
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    /* View Mode */
                                    <div className="space-y-4" data-oid=".wg28ws">
                                        <div
                                            className="bg-white rounded-xl p-4 border border-gray-200"
                                            data-oid="i9756e4"
                                        >
                                            <h3
                                                className="font-bold text-gray-800 mb-3 text-right"
                                                data-oid="3s-ufwu"
                                            >
                                                المعلومات الأساسية
                                            </h3>
                                            <div className="space-y-3" data-oid="vvno6hk">
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="o5d7ei5"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="fkdndv3"
                                                    >
                                                        {userProfile.name}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="xcghjj4"
                                                    >
                                                        الاسم
                                                    </span>
                                                </div>
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="9bhl:z."
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="4x89ji3"
                                                    >
                                                        {userProfile.email}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="paqfa7_"
                                                    >
                                                        البريد الإلكتروني
                                                    </span>
                                                </div>
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="mhh0bg0"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="0_6ad:m"
                                                    >
                                                        {userProfile.phone}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="4vtdgq8"
                                                    >
                                                        رقم الهاتف
                                                    </span>
                                                </div>
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="d21uhns"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="911eng2"
                                                    >
                                                        {userProfile.preferredLanguage}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="4vg1jl_"
                                                    >
                                                        اللغة المفضلة
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="bg-white rounded-xl p-4 border border-gray-200"
                                            data-oid="vathrl5"
                                        >
                                            <h3
                                                className="font-bold text-gray-800 mb-3 text-right"
                                                data-oid="ya9cjy6"
                                            >
                                                المستشارون المفضلون
                                            </h3>
                                            <div className="space-y-2" data-oid="y_zajf1">
                                                {userProfile.favoriteConsultants.map(
                                                    (consultant, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex items-center justify-between p-2 bg-blue-50 rounded-lg"
                                                            data-oid="18qcn29"
                                                        >
                                                            <button
                                                                className="text-blue-600 text-sm"
                                                                data-oid="t-poias"
                                                            >
                                                                عرض الملف
                                                            </button>
                                                            <span
                                                                className="text-gray-700 text-sm"
                                                                data-oid="nx3y9i5"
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
                            <div className="p-6 space-y-6" data-oid="n8auw_m">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="ohepqy2"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="fu8mvs5"
                                    >
                                        إعدادات الإشعارات
                                    </h3>
                                    <div className="space-y-4" data-oid="qqe2lg2">
                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="ac6_pb0"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.email}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                                data-oid="zid0qa7"
                                            />

                                            <div className="text-right" data-oid="er1k.-t">
                                                <div className="font-medium" data-oid="3swhk4o">
                                                    إشعارات البريد الإلكتروني
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="wblz-9n"
                                                >
                                                    تلقي إشعارات عبر البريد الإلكتروني
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="kl_r.ol"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.sms}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                                data-oid="bo6vcqi"
                                            />

                                            <div className="text-right" data-oid="ijijnsu">
                                                <div className="font-medium" data-oid="any808:">
                                                    الرسائل النصية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="3evnxhm"
                                                >
                                                    تلقي إشعارات عبر الرسائل النصية
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="xhcu746"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.push}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                                data-oid="jqx67e:"
                                            />

                                            <div className="text-right" data-oid="k6c.v1u">
                                                <div className="font-medium" data-oid="66aw2ed">
                                                    الإشعارات الفورية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="woda9ui"
                                                >
                                                    تلقي إشعارات فورية في التطبيق
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="b9h9.-7"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="s1r-j-5"
                                    >
                                        إعدادات الخصوصية
                                    </h3>
                                    <div className="space-y-3" data-oid="s21w7p:">
                                        <button
                                            className="w-full text-right p-3 hover:bg-gray-50 rounded-lg"
                                            data-oid="ev7nl1f"
                                        >
                                            <div className="font-medium" data-oid="lrnrk4j">
                                                إدارة البيانات الشخصية
                                            </div>
                                            <div
                                                className="text-sm text-gray-500"
                                                data-oid="5fd-4n9"
                                            >
                                                عرض وتحديث بياناتك الشخصية
                                            </div>
                                        </button>
                                        <button
                                            className="w-full text-right p-3 hover:bg-gray-50 rounded-lg"
                                            data-oid="smg5tzk"
                                        >
                                            <div className="font-medium" data-oid="ru081u3">
                                                سجل النشاط
                                            </div>
                                            <div
                                                className="text-sm text-gray-500"
                                                data-oid="f8m:kxq"
                                            >
                                                عرض سجل نشاطك في التطبيق
                                            </div>
                                        </button>
                                        <button
                                            className="w-full text-right p-3 hover:bg-gray-50 rounded-lg text-red-600"
                                            data-oid="yr177oo"
                                        >
                                            <div className="font-medium" data-oid="928e3fk">
                                                حذف الحساب
                                            </div>
                                            <div
                                                className="text-sm text-red-400"
                                                data-oid=".lyqzg-"
                                            >
                                                حذف حسابك نهائياً من التطبيق
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'payment' && (
                            <div className="p-6 space-y-6" data-oid="cgp:stt">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="gsjh52c"
                                >
                                    <div
                                        className="flex items-center justify-between mb-4"
                                        data-oid="o4pt88v"
                                    >
                                        <button
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="8e3tsud"
                                        >
                                            + إضافة بطاقة
                                        </button>
                                        <h3
                                            className="font-bold text-gray-800 text-right"
                                            data-oid="utfl_7o"
                                        >
                                            طرق الدفع
                                        </h3>
                                    </div>
                                    <div className="space-y-3" data-oid="-t7fdsv">
                                        {userProfile.paymentMethods.map((method) => (
                                            <div
                                                key={method.id}
                                                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                                                data-oid="n1hv7cz"
                                            >
                                                <div
                                                    className="flex items-center gap-2"
                                                    data-oid="53zx983"
                                                >
                                                    {method.isDefault && (
                                                        <span
                                                            className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
                                                            data-oid="3na.4vw"
                                                        >
                                                            افتراضي
                                                        </span>
                                                    )}
                                                    <button
                                                        className="text-red-600 text-sm"
                                                        data-oid="cv7mbrw"
                                                    >
                                                        حذف
                                                    </button>
                                                </div>
                                                <div className="text-right" data-oid="wg0ocr0">
                                                    <div
                                                        className="font-medium capitalize"
                                                        data-oid="4ppg1t9"
                                                    >
                                                        {method.type} •••• {method.last4}
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="p8.s76u"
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
                                    data-oid="61xcpcm"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid=":i.tblw"
                                    >
                                        سجل المدفوعات
                                    </h3>
                                    <div className="space-y-3" data-oid="eviobkv">
                                        <div
                                            className="flex items-center justify-between p-3 border-b border-gray-100"
                                            data-oid="j4psbdq"
                                        >
                                            <span
                                                className="text-green-600 font-medium"
                                                data-oid="ieiz98v"
                                            >
                                                150 ريال
                                            </span>
                                            <div className="text-right" data-oid="sl53og:">
                                                <div className="font-medium" data-oid="g77uvmj">
                                                    استشارة قانونية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="1exnuto"
                                                >
                                                    15 يناير 2024
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="flex items-center justify-between p-3 border-b border-gray-100"
                                            data-oid="0-0kd3v"
                                        >
                                            <span
                                                className="text-green-600 font-medium"
                                                data-oid="1aprgzm"
                                            >
                                                200 ريال
                                            </span>
                                            <div className="text-right" data-oid="4c-basv">
                                                <div className="font-medium" data-oid="fejcmul">
                                                    استشارة طبية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="86p3b.:"
                                                >
                                                    10 يناير 2024
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="flex items-center justify-between p-3"
                                            data-oid="1gpu7u:"
                                        >
                                            <span
                                                className="text-green-600 font-medium"
                                                data-oid="3s:v101"
                                            >
                                                120 ريال
                                            </span>
                                            <div className="text-right" data-oid="gjgrrck">
                                                <div className="font-medium" data-oid="gr5gb8g">
                                                    استشارة تقنية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="63bmm7e"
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
