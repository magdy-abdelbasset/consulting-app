'use client';

import { useState } from 'react';

interface SettingsState {
    // Account Settings
    language: string;
    theme: string;
    timezone: string;

    // Notification Settings
    notifications: {
        email: boolean;
        sms: boolean;
        push: boolean;
        consultationReminders: boolean;
        promotionalEmails: boolean;
        weeklyDigest: boolean;
    };

    // Privacy Settings
    privacy: {
        profileVisibility: string;
        showOnlineStatus: boolean;
        allowDirectMessages: boolean;
        shareDataForImprovement: boolean;
    };

    // Audio/Video Settings
    audioVideo: {
        microphoneDevice: string;
        speakerDevice: string;
        cameraDevice: string;
        audioQuality: string;
        videoQuality: string;
        echoCancellation: boolean;
        noiseSuppression: boolean;
    };

    // Security Settings
    security: {
        twoFactorAuth: boolean;
        loginNotifications: boolean;
        sessionTimeout: number;
        biometricAuth: boolean;
    };

    // Accessibility Settings
    accessibility: {
        fontSize: string;
        highContrast: boolean;
        screenReader: boolean;
        reducedMotion: boolean;
        colorBlindSupport: boolean;
    };
}

const defaultSettings: SettingsState = {
    language: 'ar',
    theme: 'light',
    timezone: 'Asia/Riyadh',
    notifications: {
        email: true,
        sms: true,
        push: true,
        consultationReminders: true,
        promotionalEmails: false,
        weeklyDigest: true,
    },
    privacy: {
        profileVisibility: 'public',
        showOnlineStatus: true,
        allowDirectMessages: true,
        shareDataForImprovement: true,
    },
    audioVideo: {
        microphoneDevice: 'default',
        speakerDevice: 'default',
        cameraDevice: 'default',
        audioQuality: 'high',
        videoQuality: 'hd',
        echoCancellation: true,
        noiseSuppression: true,
    },
    security: {
        twoFactorAuth: false,
        loginNotifications: true,
        sessionTimeout: 30,
        biometricAuth: false,
    },
    accessibility: {
        fontSize: 'medium',
        highContrast: false,
        screenReader: false,
        reducedMotion: false,
        colorBlindSupport: false,
    },
};

const settingsCategories = [
    { id: 'general', label: 'عام', icon: '⚙️' },
    { id: 'notifications', label: 'الإشعارات', icon: '🔔' },
    { id: 'privacy', label: 'الخصوصية', icon: '🔒' },
    { id: 'audio-video', label: 'الصوت والفيديو', icon: '🎥' },
    { id: 'security', label: 'الأمان', icon: '🛡️' },
    { id: 'accessibility', label: 'إمكانية الوصول', icon: '♿' },
    { id: 'about', label: 'حول التطبيق', icon: 'ℹ️' },
];

export default function SettingsPage() {
    const [activeCategory, setActiveCategory] = useState('general');
    const [settings, setSettings] = useState<SettingsState>(defaultSettings);
    const [showResetConfirm, setShowResetConfirm] = useState(false);
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

    const updateSetting = (category: keyof SettingsState, key: string, value: any) => {
        setSettings((prev) => ({
            ...prev,
            [category]: {
                ...prev[category],
                [key]: value,
            },
        }));
    };

    const updateSimpleSetting = (key: keyof SettingsState, value: any) => {
        setSettings((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const resetSettings = () => {
        setSettings(defaultSettings);
        setShowResetConfirm(false);
        alert('تم إعادة تعيين الإعدادات إلى الافتراضية');
    };

    const handleLogout = () => {
        setShowLogoutConfirm(false);
        alert('تم تسجيل الخروج بنجاح');
        // In a real app, this would handle logout logic
    };

    const testAudioVideo = () => {
        alert('سيتم فتح أداة اختبار الصوت والفيديو...');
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
                            <h1 className="text-xl font-bold">الإعدادات</h1>
                            <button
                                onClick={() => setShowResetConfirm(true)}
                                className="text-white"
                            >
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
                                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1">تخصيص تجربتك</p>
                    </div>

                    {/* Categories */}
                    <div className="flex overflow-x-auto bg-white border-b border-gray-200 px-4">
                        {settingsCategories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`flex-shrink-0 py-3 px-3 text-xs font-medium border-b-2 flex items-center gap-1 ${
                                    activeCategory === category.id
                                        ? 'text-blue-600 border-blue-600'
                                        : 'text-gray-500 border-transparent'
                                }`}
                            >
                                <span className="text-sm">{category.icon}</span>
                                <span>{category.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Settings Content */}
                    <div className="flex-1 overflow-y-auto">
                        {activeCategory === 'general' && (
                            <div className="p-4 space-y-4">
                                <div className="bg-white rounded-xl p-4 border border-gray-200">
                                    <h3 className="font-bold text-gray-800 mb-4 text-right">
                                        الإعدادات العامة
                                    </h3>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                                                اللغة
                                            </label>
                                            <select
                                                value={settings.language}
                                                onChange={(e) =>
                                                    updateSimpleSetting('language', e.target.value)
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                            >
                                                <option value="ar">العربية</option>
                                                <option value="en">English</option>
                                                <option value="fr">Français</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                                                المظهر
                                            </label>
                                            <select
                                                value={settings.theme}
                                                onChange={(e) =>
                                                    updateSimpleSetting('theme', e.target.value)
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                            >
                                                <option value="light">فاتح</option>
                                                <option value="dark">داكن</option>
                                                <option value="auto">تلقائي</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                                                المنطقة الزمنية
                                            </label>
                                            <select
                                                value={settings.timezone}
                                                onChange={(e) =>
                                                    updateSimpleSetting('timezone', e.target.value)
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                            >
                                                <option value="Asia/Riyadh">الرياض (GMT+3)</option>
                                                <option value="Asia/Dubai">دبي (GMT+4)</option>
                                                <option value="Africa/Cairo">
                                                    القاهرة (GMT+2)
                                                </option>
                                                <option value="Europe/London">لندن (GMT+0)</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeCategory === 'notifications' && (
                            <div className="p-4 space-y-4">
                                <div className="bg-white rounded-xl p-4 border border-gray-200">
                                    <h3 className="font-bold text-gray-800 mb-4 text-right">
                                        إعدادات الإشعارات
                                    </h3>

                                    <div className="space-y-4">
                                        {[
                                            {
                                                key: 'email',
                                                label: 'إشعارات البريد الإلكتروني',
                                                desc: 'تلقي إشعارات عبر البريد الإلكتروني',
                                            },
                                            {
                                                key: 'sms',
                                                label: 'الرسائل النصية',
                                                desc: 'تلقي إشعارات عبر الرسائل النصية',
                                            },
                                            {
                                                key: 'push',
                                                label: 'الإشعارات الفورية',
                                                desc: 'تلقي إشعارات فورية في التطبيق',
                                            },
                                            {
                                                key: 'consultationReminders',
                                                label: 'تذكير الاستشارات',
                                                desc: 'تذكير قبل موعد الاستشارة',
                                            },
                                            {
                                                key: 'promotionalEmails',
                                                label: 'الرسائل الترويجية',
                                                desc: 'تلقي عروض وأخبار التطبيق',
                                            },
                                            {
                                                key: 'weeklyDigest',
                                                label: 'الملخص الأسبوعي',
                                                desc: 'ملخص أسبوعي لنشاطك',
                                            },
                                        ].map((item) => (
                                            <div
                                                key={item.key}
                                                className="flex items-center justify-between"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={
                                                        settings.notifications[
                                                            item.key as keyof typeof settings.notifications
                                                        ]
                                                    }
                                                    onChange={(e) =>
                                                        updateSetting(
                                                            'notifications',
                                                            item.key,
                                                            e.target.checked,
                                                        )
                                                    }
                                                    className="text-blue-600"
                                                />

                                                <div className="text-right flex-1 mr-3">
                                                    <div className="font-medium">{item.label}</div>
                                                    <div className="text-sm text-gray-500">
                                                        {item.desc}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeCategory === 'privacy' && (
                            <div className="p-4 space-y-4">
                                <div className="bg-white rounded-xl p-4 border border-gray-200">
                                    <h3 className="font-bold text-gray-800 mb-4 text-right">
                                        إعدادات الخصوصية
                                    </h3>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                                                رؤية الملف الشخصي
                                            </label>
                                            <select
                                                value={settings.privacy.profileVisibility}
                                                onChange={(e) =>
                                                    updateSetting(
                                                        'privacy',
                                                        'profileVisibility',
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                            >
                                                <option value="public">عام</option>
                                                <option value="private">خاص</option>
                                                <option value="consultants-only">
                                                    للمستشارين فقط
                                                </option>
                                            </select>
                                        </div>

                                        {[
                                            {
                                                key: 'showOnlineStatus',
                                                label: 'إظهار حالة الاتصال',
                                                desc: 'السماح للآخرين برؤية حالة اتصالك',
                                            },
                                            {
                                                key: 'allowDirectMessages',
                                                label: 'السماح بالرسائل المباشرة',
                                                desc: 'تلقي رسائل من المستشارين',
                                            },
                                            {
                                                key: 'shareDataForImprovement',
                                                label: 'مشاركة البيانات للتحسين',
                                                desc: 'مساعدة في تحسين التطبيق',
                                            },
                                        ].map((item) => (
                                            <div
                                                key={item.key}
                                                className="flex items-center justify-between"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={
                                                        settings.privacy[
                                                            item.key as keyof typeof settings.privacy
                                                        ]
                                                    }
                                                    onChange={(e) =>
                                                        updateSetting(
                                                            'privacy',
                                                            item.key,
                                                            e.target.checked,
                                                        )
                                                    }
                                                    className="text-blue-600"
                                                />

                                                <div className="text-right flex-1 mr-3">
                                                    <div className="font-medium">{item.label}</div>
                                                    <div className="text-sm text-gray-500">
                                                        {item.desc}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeCategory === 'audio-video' && (
                            <div className="p-4 space-y-4">
                                <div className="bg-white rounded-xl p-4 border border-gray-200">
                                    <div className="flex items-center justify-between mb-4">
                                        <button
                                            onClick={testAudioVideo}
                                            className="text-blue-600 text-sm font-medium"
                                        >
                                            اختبار الأجهزة
                                        </button>
                                        <h3 className="font-bold text-gray-800 text-right">
                                            الصوت والفيديو
                                        </h3>
                                    </div>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                                                جودة الصوت
                                            </label>
                                            <select
                                                value={settings.audioVideo.audioQuality}
                                                onChange={(e) =>
                                                    updateSetting(
                                                        'audioVideo',
                                                        'audioQuality',
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                            >
                                                <option value="low">منخفضة</option>
                                                <option value="medium">متوسطة</option>
                                                <option value="high">عالية</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                                                جودة الفيديو
                                            </label>
                                            <select
                                                value={settings.audioVideo.videoQuality}
                                                onChange={(e) =>
                                                    updateSetting(
                                                        'audioVideo',
                                                        'videoQuality',
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                            >
                                                <option value="sd">SD (480p)</option>
                                                <option value="hd">HD (720p)</option>
                                                <option value="fhd">Full HD (1080p)</option>
                                            </select>
                                        </div>

                                        {[
                                            {
                                                key: 'echoCancellation',
                                                label: 'إلغاء الصدى',
                                                desc: 'تحسين جودة الصوت',
                                            },
                                            {
                                                key: 'noiseSuppression',
                                                label: 'قمع الضوضاء',
                                                desc: 'تقليل الضوضاء الخلفية',
                                            },
                                        ].map((item) => (
                                            <div
                                                key={item.key}
                                                className="flex items-center justify-between"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={
                                                        settings.audioVideo[
                                                            item.key as keyof typeof settings.audioVideo
                                                        ]
                                                    }
                                                    onChange={(e) =>
                                                        updateSetting(
                                                            'audioVideo',
                                                            item.key,
                                                            e.target.checked,
                                                        )
                                                    }
                                                    className="text-blue-600"
                                                />

                                                <div className="text-right flex-1 mr-3">
                                                    <div className="font-medium">{item.label}</div>
                                                    <div className="text-sm text-gray-500">
                                                        {item.desc}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeCategory === 'security' && (
                            <div className="p-4 space-y-4">
                                <div className="bg-white rounded-xl p-4 border border-gray-200">
                                    <h3 className="font-bold text-gray-800 mb-4 text-right">
                                        إعدادات الأمان
                                    </h3>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                                                انتهاء الجلسة (بالدقائق)
                                            </label>
                                            <select
                                                value={settings.security.sessionTimeout}
                                                onChange={(e) =>
                                                    updateSetting(
                                                        'security',
                                                        'sessionTimeout',
                                                        parseInt(e.target.value),
                                                    )
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                            >
                                                <option value={15}>15 دقيقة</option>
                                                <option value={30}>30 دقيقة</option>
                                                <option value={60}>ساعة واحدة</option>
                                                <option value={120}>ساعتان</option>
                                                <option value={0}>لا تنتهي</option>
                                            </select>
                                        </div>

                                        {[
                                            {
                                                key: 'twoFactorAuth',
                                                label: 'المصادقة الثنائية',
                                                desc: 'حماية إضافية لحسابك',
                                            },
                                            {
                                                key: 'loginNotifications',
                                                label: 'إشعارات تسجيل الدخول',
                                                desc: 'تنبيه عند تسجيل دخول جديد',
                                            },
                                            {
                                                key: 'biometricAuth',
                                                label: 'المصادقة البيومترية',
                                                desc: 'استخدام بصمة الإصبع أو الوجه',
                                            },
                                        ].map((item) => (
                                            <div
                                                key={item.key}
                                                className="flex items-center justify-between"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={
                                                        settings.security[
                                                            item.key as keyof typeof settings.security
                                                        ]
                                                    }
                                                    onChange={(e) =>
                                                        updateSetting(
                                                            'security',
                                                            item.key,
                                                            e.target.checked,
                                                        )
                                                    }
                                                    className="text-blue-600"
                                                />

                                                <div className="text-right flex-1 mr-3">
                                                    <div className="font-medium">{item.label}</div>
                                                    <div className="text-sm text-gray-500">
                                                        {item.desc}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}

                                        <button
                                            onClick={() =>
                                                alert('سيتم توجيهك لتغيير كلمة المرور...')
                                            }
                                            className="w-full p-3 bg-blue-50 text-blue-600 rounded-xl font-medium text-right"
                                        >
                                            تغيير كلمة المرور
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeCategory === 'accessibility' && (
                            <div className="p-4 space-y-4">
                                <div className="bg-white rounded-xl p-4 border border-gray-200">
                                    <h3 className="font-bold text-gray-800 mb-4 text-right">
                                        إمكانية الوصول
                                    </h3>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                                                حجم الخط
                                            </label>
                                            <select
                                                value={settings.accessibility.fontSize}
                                                onChange={(e) =>
                                                    updateSetting(
                                                        'accessibility',
                                                        'fontSize',
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                            >
                                                <option value="small">صغير</option>
                                                <option value="medium">متوسط</option>
                                                <option value="large">كبير</option>
                                                <option value="extra-large">كبير جداً</option>
                                            </select>
                                        </div>

                                        {[
                                            {
                                                key: 'highContrast',
                                                label: 'التباين العالي',
                                                desc: 'تحسين وضوح النصوص',
                                            },
                                            {
                                                key: 'screenReader',
                                                label: 'دعم قارئ الشاشة',
                                                desc: 'تحسين التوافق مع قارئات الشاشة',
                                            },
                                            {
                                                key: 'reducedMotion',
                                                label: 'تقليل الحركة',
                                                desc: 'تقليل الرسوم المتحركة',
                                            },
                                            {
                                                key: 'colorBlindSupport',
                                                label: 'دعم عمى الألوان',
                                                desc: 'تحسين التمييز بين الألوان',
                                            },
                                        ].map((item) => (
                                            <div
                                                key={item.key}
                                                className="flex items-center justify-between"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={
                                                        settings.accessibility[
                                                            item.key as keyof typeof settings.accessibility
                                                        ]
                                                    }
                                                    onChange={(e) =>
                                                        updateSetting(
                                                            'accessibility',
                                                            item.key,
                                                            e.target.checked,
                                                        )
                                                    }
                                                    className="text-blue-600"
                                                />

                                                <div className="text-right flex-1 mr-3">
                                                    <div className="font-medium">{item.label}</div>
                                                    <div className="text-sm text-gray-500">
                                                        {item.desc}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeCategory === 'about' && (
                            <div className="p-4 space-y-4">
                                <div className="bg-white rounded-xl p-4 border border-gray-200">
                                    <h3 className="font-bold text-gray-800 mb-4 text-right">
                                        حول التطبيق
                                    </h3>

                                    <div className="space-y-4">
                                        <div className="text-center py-4">
                                            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold">
                                                📱
                                            </div>
                                            <h4 className="font-bold text-lg">تطبيق الاستشارات</h4>
                                            <p className="text-gray-500 text-sm">الإصدار 2.1.0</p>
                                        </div>

                                        <div className="space-y-3">
                                            {[
                                                {
                                                    label: 'شروط الاستخدام',
                                                    action: () =>
                                                        alert('سيتم فتح شروط الاستخدام...'),
                                                },
                                                {
                                                    label: 'سياسة الخصوصية',
                                                    action: () =>
                                                        alert('سيتم فتح سياسة الخصوصية...'),
                                                },
                                                {
                                                    label: 'اتفاقية الترخيص',
                                                    action: () =>
                                                        alert('سيتم فتح اتفاقية الترخيص...'),
                                                },
                                                {
                                                    label: 'تقييم التطبيق',
                                                    action: () =>
                                                        alert('سيتم توجيهك لمتجر التطبيقات...'),
                                                },
                                                {
                                                    label: 'مشاركة التطبيق',
                                                    action: () =>
                                                        alert('سيتم فتح خيارات المشاركة...'),
                                                },
                                                {
                                                    label: 'التحقق من التحديثات',
                                                    action: () => alert('لا توجد تحديثات متاحة'),
                                                },
                                            ].map((item, index) => (
                                                <button
                                                    key={index}
                                                    onClick={item.action}
                                                    className="w-full text-right p-3 hover:bg-gray-50 rounded-lg border border-gray-200"
                                                >
                                                    <div className="font-medium">{item.label}</div>
                                                </button>
                                            ))}
                                        </div>

                                        <div className="pt-4 border-t border-gray-200">
                                            <button
                                                onClick={() => setShowLogoutConfirm(true)}
                                                className="w-full p-3 bg-red-50 text-red-600 rounded-xl font-medium"
                                            >
                                                تسجيل الخروج
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Reset Settings Confirmation */}
                    {showResetConfirm && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                            <div className="bg-white rounded-xl p-6 w-full max-w-sm">
                                <h3 className="font-bold text-lg mb-3 text-right">
                                    إعادة تعيين الإعدادات
                                </h3>
                                <p className="text-gray-600 mb-6 text-right">
                                    هل أنت متأكد من إعادة تعيين جميع الإعدادات إلى القيم الافتراضية؟
                                </p>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setShowResetConfirm(false)}
                                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                    >
                                        إلغاء
                                    </button>
                                    <button
                                        onClick={resetSettings}
                                        className="flex-1 bg-red-600 text-white py-3 rounded-xl font-bold"
                                    >
                                        إعادة تعيين
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Logout Confirmation */}
                    {showLogoutConfirm && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                            <div className="bg-white rounded-xl p-6 w-full max-w-sm">
                                <h3 className="font-bold text-lg mb-3 text-right">تسجيل الخروج</h3>
                                <p className="text-gray-600 mb-6 text-right">
                                    هل أنت متأكد من تسجيل الخروج من التطبيق؟
                                </p>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setShowLogoutConfirm(false)}
                                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                    >
                                        إلغاء
                                    </button>
                                    <button
                                        onClick={handleLogout}
                                        className="flex-1 bg-red-600 text-white py-3 rounded-xl font-bold"
                                    >
                                        تسجيل الخروج
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
