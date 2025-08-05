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
            data-oid="4d:k29n"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="q758u5i"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="n:7rmt4"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="95jnts7"
                    >
                        <span data-oid="tvhv3hm">9:41</span>
                        <div className="flex gap-1" data-oid="sw6nww5">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="7xtfx1k"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="txlm5z1"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="zkosm1q"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="-6cdcz7"
                    >
                        <div className="flex items-center justify-between" data-oid="p1r48uu">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="2:opf5:"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="a1d5anm"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="p8q2ibp"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="2-0pcel">
                                الملف الشخصي
                            </h1>
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="text-white"
                                data-oid="v7kylwe"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="ln279_e"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                        data-oid="rnh2l0z"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Profile Header */}
                    <div className="p-6 bg-white border-b border-gray-200" data-oid="r_pucv_">
                        <div className="text-center mb-4" data-oid="._0.va9">
                            <div
                                className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold"
                                data-oid="arrb52y"
                            >
                                {userProfile.avatar}
                            </div>
                            <h2 className="text-xl font-bold text-gray-800" data-oid="jjrz_tr">
                                {userProfile.name}
                            </h2>
                            <p className="text-gray-500 text-sm" data-oid="uavzb.s">
                                {userProfile.email}
                            </p>
                            <p className="text-gray-400 text-xs mt-1" data-oid="op0lhq9">
                                عضو منذ {new Date(userProfile.joinDate).toLocaleDateString('ar-SA')}
                            </p>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4" data-oid="rbxoelx">
                            <div className="text-center" data-oid="er1w29q">
                                <div className="text-lg font-bold text-blue-600" data-oid="70wul7m">
                                    {userProfile.totalConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="8aojp:n">
                                    إجمالي الاستشارات
                                </div>
                            </div>
                            <div className="text-center" data-oid="y0lbbvv">
                                <div
                                    className="text-lg font-bold text-green-600"
                                    data-oid="mq.tti4"
                                >
                                    {userProfile.completedConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="toxj2d4">
                                    مكتملة
                                </div>
                            </div>
                            <div className="text-center" data-oid="x89pz78">
                                <div
                                    className="text-lg font-bold text-orange-600"
                                    data-oid="4ed2:oj"
                                >
                                    {userProfile.upcomingConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="m637clz">
                                    قادمة
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 bg-white" data-oid="r6.t7jj">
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
                                data-oid="o203r8m"
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="o2un-80">
                        {activeTab === 'personal' && (
                            <div className="p-6 space-y-6" data-oid="r4xnzug">
                                {isEditing ? (
                                    /* Edit Mode */
                                    <div className="space-y-4" data-oid="-zpe2j5">
                                        <div data-oid="sbca83.">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="sye17gq"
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
                                                data-oid="pnqrgb1"
                                            />
                                        </div>

                                        <div data-oid="qmm-536">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="4.qrynx"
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
                                                data-oid="yyvv8gv"
                                            />
                                        </div>

                                        <div data-oid="bz7krje">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="oju7ol9"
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
                                                data-oid="8t9bucb"
                                            />
                                        </div>

                                        <div data-oid="-oxbrx-">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="znk1fgx"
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
                                                data-oid="usvbdp_"
                                            >
                                                <option value="العربية" data-oid="3lr:l4h">
                                                    العربية
                                                </option>
                                                <option value="English" data-oid="58pev-7">
                                                    English
                                                </option>
                                            </select>
                                        </div>

                                        <div className="flex gap-3 pt-4" data-oid="8fb_3g-">
                                            <button
                                                onClick={handleCancel}
                                                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                                data-oid="hx:8n63"
                                            >
                                                إلغاء
                                            </button>
                                            <button
                                                onClick={handleSave}
                                                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold"
                                                data-oid="aql_oir"
                                            >
                                                حفظ
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    /* View Mode */
                                    <div className="space-y-4" data-oid="y86_fiq">
                                        <div
                                            className="bg-white rounded-xl p-4 border border-gray-200"
                                            data-oid="bxhbs:p"
                                        >
                                            <h3
                                                className="font-bold text-gray-800 mb-3 text-right"
                                                data-oid="w857a9o"
                                            >
                                                المعلومات الأساسية
                                            </h3>
                                            <div className="space-y-3" data-oid="mqszxj5">
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="pkmxlya"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="-3sxaj7"
                                                    >
                                                        {userProfile.name}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="oyo6aqb"
                                                    >
                                                        الاسم
                                                    </span>
                                                </div>
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="j64p4x6"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="f0.33yt"
                                                    >
                                                        {userProfile.email}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="0922raf"
                                                    >
                                                        البريد الإلكتروني
                                                    </span>
                                                </div>
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="3yp:m.w"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="drsxf2y"
                                                    >
                                                        {userProfile.phone}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="zqdrujh"
                                                    >
                                                        رقم الهاتف
                                                    </span>
                                                </div>
                                                <div
                                                    className="flex justify-between items-center"
                                                    data-oid="_uk.ehw"
                                                >
                                                    <span
                                                        className="text-gray-600"
                                                        data-oid="mmaouuj"
                                                    >
                                                        {userProfile.preferredLanguage}
                                                    </span>
                                                    <span
                                                        className="text-sm text-gray-500"
                                                        data-oid="9wv3-1i"
                                                    >
                                                        اللغة المفضلة
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="bg-white rounded-xl p-4 border border-gray-200"
                                            data-oid="tik7lcw"
                                        >
                                            <h3
                                                className="font-bold text-gray-800 mb-3 text-right"
                                                data-oid="awt_oys"
                                            >
                                                المستشارون المفضلون
                                            </h3>
                                            <div className="space-y-2" data-oid="tr4b-d1">
                                                {userProfile.favoriteConsultants.map(
                                                    (consultant, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex items-center justify-between p-2 bg-blue-50 rounded-lg"
                                                            data-oid="x3kip4l"
                                                        >
                                                            <button
                                                                className="text-blue-600 text-sm"
                                                                data-oid="l1sbjqk"
                                                            >
                                                                عرض الملف
                                                            </button>
                                                            <span
                                                                className="text-gray-700 text-sm"
                                                                data-oid="cq71tce"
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
                            <div className="p-6 space-y-6" data-oid="yp6f8f-">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="pylyvvf"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="3dk4ur3"
                                    >
                                        إعدادات الإشعارات
                                    </h3>
                                    <div className="space-y-4" data-oid="-bib1gb">
                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="pz.z468"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.email}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                                data-oid="s1.2fpp"
                                            />

                                            <div className="text-right" data-oid="rnqxz9m">
                                                <div className="font-medium" data-oid="tf8tvbx">
                                                    إشعارات البريد الإلكتروني
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="25-7_jq"
                                                >
                                                    تلقي إشعارات عبر البريد الإلكتروني
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="4d9ot08"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.sms}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                                data-oid="9uyo57l"
                                            />

                                            <div className="text-right" data-oid="9few8tt">
                                                <div className="font-medium" data-oid="66phhf6">
                                                    الرسائل النصية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="syuk5ws"
                                                >
                                                    تلقي إشعارات عبر الرسائل النصية
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="pmcgbc0"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.push}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                                data-oid="i2rhu.1"
                                            />

                                            <div className="text-right" data-oid=".xy6d2t">
                                                <div className="font-medium" data-oid="wdu0jt_">
                                                    الإشعارات الفورية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="3wilreh"
                                                >
                                                    تلقي إشعارات فورية في التطبيق
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="fcnv2aq"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="-t_x40g"
                                    >
                                        إعدادات الخصوصية
                                    </h3>
                                    <div className="space-y-3" data-oid="dvro3rd">
                                        <button
                                            className="w-full text-right p-3 hover:bg-gray-50 rounded-lg"
                                            data-oid="ftdwm6c"
                                        >
                                            <div className="font-medium" data-oid="hnjknx9">
                                                إدارة البيانات الشخصية
                                            </div>
                                            <div
                                                className="text-sm text-gray-500"
                                                data-oid="n6jv0u4"
                                            >
                                                عرض وتحديث بياناتك الشخصية
                                            </div>
                                        </button>
                                        <button
                                            className="w-full text-right p-3 hover:bg-gray-50 rounded-lg"
                                            data-oid="w7_9ydm"
                                        >
                                            <div className="font-medium" data-oid="93hdx2:">
                                                سجل النشاط
                                            </div>
                                            <div
                                                className="text-sm text-gray-500"
                                                data-oid="z-8ds.h"
                                            >
                                                عرض سجل نشاطك في التطبيق
                                            </div>
                                        </button>
                                        <button
                                            className="w-full text-right p-3 hover:bg-gray-50 rounded-lg text-red-600"
                                            data-oid="izsjqba"
                                        >
                                            <div className="font-medium" data-oid="fz1p1j_">
                                                حذف الحساب
                                            </div>
                                            <div
                                                className="text-sm text-red-400"
                                                data-oid="omuo:e6"
                                            >
                                                حذف حسابك نهائياً من التطبيق
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'payment' && (
                            <div className="p-6 space-y-6" data-oid="4c2syx7">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="cnmwhad"
                                >
                                    <div
                                        className="flex items-center justify-between mb-4"
                                        data-oid="gw_e:f0"
                                    >
                                        <button
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="na4ah5h"
                                        >
                                            + إضافة بطاقة
                                        </button>
                                        <h3
                                            className="font-bold text-gray-800 text-right"
                                            data-oid="bq20.7n"
                                        >
                                            طرق الدفع
                                        </h3>
                                    </div>
                                    <div className="space-y-3" data-oid="z5eza3h">
                                        {userProfile.paymentMethods.map((method) => (
                                            <div
                                                key={method.id}
                                                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                                                data-oid="xls-hcd"
                                            >
                                                <div
                                                    className="flex items-center gap-2"
                                                    data-oid="uwl:j0o"
                                                >
                                                    {method.isDefault && (
                                                        <span
                                                            className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
                                                            data-oid="0t14c6p"
                                                        >
                                                            افتراضي
                                                        </span>
                                                    )}
                                                    <button
                                                        className="text-red-600 text-sm"
                                                        data-oid="tf7c1_2"
                                                    >
                                                        حذف
                                                    </button>
                                                </div>
                                                <div className="text-right" data-oid="5zv0ztp">
                                                    <div
                                                        className="font-medium capitalize"
                                                        data-oid="5.gqwxp"
                                                    >
                                                        {method.type} •••• {method.last4}
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="3:pcdkz"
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
                                    data-oid="da5zd_n"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="cwwl9cp"
                                    >
                                        سجل المدفوعات
                                    </h3>
                                    <div className="space-y-3" data-oid="ql86_mc">
                                        <div
                                            className="flex items-center justify-between p-3 border-b border-gray-100"
                                            data-oid="4q-az0v"
                                        >
                                            <span
                                                className="text-green-600 font-medium"
                                                data-oid="idioc8x"
                                            >
                                                150 ريال
                                            </span>
                                            <div className="text-right" data-oid="cdcmw65">
                                                <div className="font-medium" data-oid="nccrzwn">
                                                    استشارة قانونية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="0sk7srj"
                                                >
                                                    15 يناير 2024
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="flex items-center justify-between p-3 border-b border-gray-100"
                                            data-oid="j32kxkn"
                                        >
                                            <span
                                                className="text-green-600 font-medium"
                                                data-oid="oa-2095"
                                            >
                                                200 ريال
                                            </span>
                                            <div className="text-right" data-oid="8bkyb-6">
                                                <div className="font-medium" data-oid="5n8lgkt">
                                                    استشارة طبية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid=":6j1cv6"
                                                >
                                                    10 يناير 2024
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="flex items-center justify-between p-3"
                                            data-oid="_il3mxe"
                                        >
                                            <span
                                                className="text-green-600 font-medium"
                                                data-oid="e-f966b"
                                            >
                                                120 ريال
                                            </span>
                                            <div className="text-right" data-oid="f8kaeeb">
                                                <div className="font-medium" data-oid="_l.ywo6">
                                                    استشارة تقنية
                                                </div>
                                                <div
                                                    className="text-sm text-gray-500"
                                                    data-oid="a8yqs2b"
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
