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
        <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4">
            {/* Mobile Phone Frame */}
            <div className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl">
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col">
                    {/* Status Bar */}
                    <div className="flex justify-between items-center px-6 py-2 text-sm font-medium">
                        <span>9:41</span>
                        <div className="flex gap-1">
                            <div className="w-4 h-2 bg-green-500 rounded-sm"></div>
                            <div className="w-4 h-2 bg-gray-300 rounded-sm"></div>
                            <div className="w-4 h-2 bg-gray-300 rounded-sm"></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                        <div className="flex items-center justify-between">
                            <button onClick={() => window.history.back()} className="text-white">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold">الملف الشخصي</h1>
                            <button onClick={() => setIsEditing(!isEditing)} className="text-white">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Profile Header */}
                    <div className="p-6 bg-white border-b border-gray-200">
                        <div className="text-center mb-4">
                            <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold">
                                {userProfile.avatar}
                            </div>
                            <h2 className="text-xl font-bold text-gray-800">{userProfile.name}</h2>
                            <p className="text-gray-500 text-sm">{userProfile.email}</p>
                            <p className="text-gray-400 text-xs mt-1">
                                عضو منذ {new Date(userProfile.joinDate).toLocaleDateString('ar-SA')}
                            </p>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4">
                            <div className="text-center">
                                <div className="text-lg font-bold text-blue-600">
                                    {userProfile.totalConsultations}
                                </div>
                                <div className="text-xs text-gray-500">إجمالي الاستشارات</div>
                            </div>
                            <div className="text-center">
                                <div className="text-lg font-bold text-green-600">
                                    {userProfile.completedConsultations}
                                </div>
                                <div className="text-xs text-gray-500">مكتملة</div>
                            </div>
                            <div className="text-center">
                                <div className="text-lg font-bold text-orange-600">
                                    {userProfile.upcomingConsultations}
                                </div>
                                <div className="text-xs text-gray-500">قادمة</div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 bg-white">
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
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="flex-1 overflow-y-auto">
                        {activeTab === 'personal' && (
                            <div className="p-6 space-y-6">
                                {isEditing ? (
                                    /* Edit Mode */
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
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
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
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
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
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
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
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
                                            >
                                                <option value="العربية">العربية</option>
                                                <option value="English">English</option>
                                            </select>
                                        </div>

                                        <div className="flex gap-3 pt-4">
                                            <button
                                                onClick={handleCancel}
                                                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                            >
                                                إلغاء
                                            </button>
                                            <button
                                                onClick={handleSave}
                                                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold"
                                            >
                                                حفظ
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    /* View Mode */
                                    <div className="space-y-4">
                                        <div className="bg-white rounded-xl p-4 border border-gray-200">
                                            <h3 className="font-bold text-gray-800 mb-3 text-right">
                                                المعلومات الأساسية
                                            </h3>
                                            <div className="space-y-3">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-gray-600">
                                                        {userProfile.name}
                                                    </span>
                                                    <span className="text-sm text-gray-500">
                                                        الاسم
                                                    </span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-gray-600">
                                                        {userProfile.email}
                                                    </span>
                                                    <span className="text-sm text-gray-500">
                                                        البريد الإلكتروني
                                                    </span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-gray-600">
                                                        {userProfile.phone}
                                                    </span>
                                                    <span className="text-sm text-gray-500">
                                                        رقم الهاتف
                                                    </span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-gray-600">
                                                        {userProfile.preferredLanguage}
                                                    </span>
                                                    <span className="text-sm text-gray-500">
                                                        اللغة المفضلة
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-white rounded-xl p-4 border border-gray-200">
                                            <h3 className="font-bold text-gray-800 mb-3 text-right">
                                                المستشارون المفضلون
                                            </h3>
                                            <div className="space-y-2">
                                                {userProfile.favoriteConsultants.map(
                                                    (consultant, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex items-center justify-between p-2 bg-blue-50 rounded-lg"
                                                        >
                                                            <button className="text-blue-600 text-sm">
                                                                عرض الملف
                                                            </button>
                                                            <span className="text-gray-700 text-sm">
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
                            <div className="p-6 space-y-6">
                                <div className="bg-white rounded-xl p-4 border border-gray-200">
                                    <h3 className="font-bold text-gray-800 mb-4 text-right">
                                        إعدادات الإشعارات
                                    </h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.email}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                            />

                                            <div className="text-right">
                                                <div className="font-medium">
                                                    إشعارات البريد الإلكتروني
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    تلقي إشعارات عبر البريد الإلكتروني
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.sms}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                            />

                                            <div className="text-right">
                                                <div className="font-medium">الرسائل النصية</div>
                                                <div className="text-sm text-gray-500">
                                                    تلقي إشعارات عبر الرسائل النصية
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <input
                                                type="checkbox"
                                                checked={userProfile.notifications.push}
                                                onChange={() => {}}
                                                className="text-blue-600"
                                            />

                                            <div className="text-right">
                                                <div className="font-medium">الإشعارات الفورية</div>
                                                <div className="text-sm text-gray-500">
                                                    تلقي إشعارات فورية في التطبيق
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl p-4 border border-gray-200">
                                    <h3 className="font-bold text-gray-800 mb-4 text-right">
                                        إعدادات الخصوصية
                                    </h3>
                                    <div className="space-y-3">
                                        <button className="w-full text-right p-3 hover:bg-gray-50 rounded-lg">
                                            <div className="font-medium">
                                                إدارة البيانات الشخصية
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                عرض وتحديث بياناتك الشخصية
                                            </div>
                                        </button>
                                        <button className="w-full text-right p-3 hover:bg-gray-50 rounded-lg">
                                            <div className="font-medium">سجل النشاط</div>
                                            <div className="text-sm text-gray-500">
                                                عرض سجل نشاطك في التطبيق
                                            </div>
                                        </button>
                                        <button className="w-full text-right p-3 hover:bg-gray-50 rounded-lg text-red-600">
                                            <div className="font-medium">حذف الحساب</div>
                                            <div className="text-sm text-red-400">
                                                حذف حسابك نهائياً من التطبيق
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'payment' && (
                            <div className="p-6 space-y-6">
                                <div className="bg-white rounded-xl p-4 border border-gray-200">
                                    <div className="flex items-center justify-between mb-4">
                                        <button className="text-blue-600 text-sm font-medium">
                                            + إضافة بطاقة
                                        </button>
                                        <h3 className="font-bold text-gray-800 text-right">
                                            طرق الدفع
                                        </h3>
                                    </div>
                                    <div className="space-y-3">
                                        {userProfile.paymentMethods.map((method) => (
                                            <div
                                                key={method.id}
                                                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                                            >
                                                <div className="flex items-center gap-2">
                                                    {method.isDefault && (
                                                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                                                            افتراضي
                                                        </span>
                                                    )}
                                                    <button className="text-red-600 text-sm">
                                                        حذف
                                                    </button>
                                                </div>
                                                <div className="text-right">
                                                    <div className="font-medium capitalize">
                                                        {method.type} •••• {method.last4}
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        بطاقة ائتمان
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl p-4 border border-gray-200">
                                    <h3 className="font-bold text-gray-800 mb-4 text-right">
                                        سجل المدفوعات
                                    </h3>
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between p-3 border-b border-gray-100">
                                            <span className="text-green-600 font-medium">
                                                150 ريال
                                            </span>
                                            <div className="text-right">
                                                <div className="font-medium">استشارة قانونية</div>
                                                <div className="text-sm text-gray-500">
                                                    15 يناير 2024
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between p-3 border-b border-gray-100">
                                            <span className="text-green-600 font-medium">
                                                200 ريال
                                            </span>
                                            <div className="text-right">
                                                <div className="font-medium">استشارة طبية</div>
                                                <div className="text-sm text-gray-500">
                                                    10 يناير 2024
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between p-3">
                                            <span className="text-green-600 font-medium">
                                                120 ريال
                                            </span>
                                            <div className="text-right">
                                                <div className="font-medium">استشارة تقنية</div>
                                                <div className="text-sm text-gray-500">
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
