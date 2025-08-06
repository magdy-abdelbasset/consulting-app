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
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="0_rkyc3"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="7ei3g3j"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="w5ru2sf"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="8ou9upp"
                    >
                        <span data-oid="c-9454j">9:41</span>
                        <div className="flex gap-1" data-oid="rbtz0_l">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="qeedei:"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="r6migi1"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="ukeooel"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="g1d35.1"
                    >
                        <div className="flex items-center justify-between" data-oid="n81q2qp">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="muvkipt"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="315m._f"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="ar0a3y4"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="zu7fa5i">
                                الإعدادات
                            </h1>
                            <button
                                onClick={() => setShowResetConfirm(true)}
                                className="text-white"
                                data-oid="wro4wx4"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="ii1fnq-"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                                        data-oid="bqsl12p"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="h9neodu">
                            تخصيص تجربتك
                        </p>
                    </div>

                    {/* Categories */}
                    <div
                        className="flex overflow-x-auto bg-white border-b border-gray-200 px-4"
                        data-oid="6pmeu:c"
                    >
                        {settingsCategories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`flex-shrink-0 py-3 px-3 text-xs font-medium border-b-2 flex items-center gap-1 ${
                                    activeCategory === category.id
                                        ? 'text-blue-600 border-blue-600'
                                        : 'text-gray-500 border-transparent'
                                }`}
                                data-oid="9zcu4n9"
                            >
                                <span className="text-sm" data-oid="c7r_yei">
                                    {category.icon}
                                </span>
                                <span data-oid="4mplfo3">{category.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Settings Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="r2pynw8">
                        {activeCategory === 'general' && (
                            <div className="p-4 space-y-4" data-oid="zgrzcl8">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid=".jwijwn"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="b5asak2"
                                    >
                                        الإعدادات العامة
                                    </h3>

                                    <div className="space-y-4" data-oid="yhdzevb">
                                        <div data-oid="04b3pdl">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="0ff8rwt"
                                            >
                                                اللغة
                                            </label>
                                            <select
                                                value={settings.language}
                                                onChange={(e) =>
                                                    updateSimpleSetting('language', e.target.value)
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                                data-oid="01ai7x1"
                                            >
                                                <option value="ar" data-oid="i1hvxuk">
                                                    العربية
                                                </option>
                                                <option value="en" data-oid="u-dthmv">
                                                    English
                                                </option>
                                                <option value="fr" data-oid="efla1pa">
                                                    Français
                                                </option>
                                            </select>
                                        </div>

                                        <div data-oid="x00m1qs">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="mi79u5-"
                                            >
                                                المظهر
                                            </label>
                                            <select
                                                value={settings.theme}
                                                onChange={(e) =>
                                                    updateSimpleSetting('theme', e.target.value)
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                                data-oid="hz2-fh_"
                                            >
                                                <option value="light" data-oid="27h7dpx">
                                                    فاتح
                                                </option>
                                                <option value="dark" data-oid="sbz.z:5">
                                                    داكن
                                                </option>
                                                <option value="auto" data-oid="zn4j2o.">
                                                    تلقائي
                                                </option>
                                            </select>
                                        </div>

                                        <div data-oid="_xh3lwx">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="_vh-nbv"
                                            >
                                                المنطقة الزمنية
                                            </label>
                                            <select
                                                value={settings.timezone}
                                                onChange={(e) =>
                                                    updateSimpleSetting('timezone', e.target.value)
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                                data-oid="2n2n7-w"
                                            >
                                                <option value="Asia/Riyadh" data-oid=":yqe.ei">
                                                    الرياض (GMT+3)
                                                </option>
                                                <option value="Asia/Dubai" data-oid="q2_l0y1">
                                                    دبي (GMT+4)
                                                </option>
                                                <option value="Africa/Cairo" data-oid="7gwbd__">
                                                    القاهرة (GMT+2)
                                                </option>
                                                <option value="Europe/London" data-oid="-nlilfr">
                                                    لندن (GMT+0)
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeCategory === 'notifications' && (
                            <div className="p-4 space-y-4" data-oid="ky7_i4:">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="w8zjnce"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="epehus0"
                                    >
                                        إعدادات الإشعارات
                                    </h3>

                                    <div className="space-y-4" data-oid="6zbp4ou">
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
                                                data-oid="-_odm4z"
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
                                                    data-oid="2s1z0s1"
                                                />

                                                <div
                                                    className="text-right flex-1 mr-3"
                                                    data-oid="vbus6_5"
                                                >
                                                    <div className="font-medium" data-oid="-kzfc-s">
                                                        {item.label}
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="n12so:b"
                                                    >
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
                            <div className="p-4 space-y-4" data-oid="eegwim2">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="8f3c-cq"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="5fi9sgo"
                                    >
                                        إعدادات الخصوصية
                                    </h3>

                                    <div className="space-y-4" data-oid="8s7y4a7">
                                        <div data-oid="zyw73tz">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="m4:v3sa"
                                            >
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
                                                data-oid="f-obsiy"
                                            >
                                                <option value="public" data-oid="pdlr-u7">
                                                    عام
                                                </option>
                                                <option value="private" data-oid="v-3b8le">
                                                    خاص
                                                </option>
                                                <option value="consultants-only" data-oid="1lwe_xq">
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
                                                data-oid="._0hr-:"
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
                                                    data-oid="61ps8gq"
                                                />

                                                <div
                                                    className="text-right flex-1 mr-3"
                                                    data-oid="obc0jp_"
                                                >
                                                    <div className="font-medium" data-oid="t5.86o6">
                                                        {item.label}
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="9wnwwk_"
                                                    >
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
                            <div className="p-4 space-y-4" data-oid="66b2dea">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="a5:n7:7"
                                >
                                    <div
                                        className="flex items-center justify-between mb-4"
                                        data-oid="4_5rmn7"
                                    >
                                        <button
                                            onClick={testAudioVideo}
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="vnrfwzn"
                                        >
                                            اختبار الأجهزة
                                        </button>
                                        <h3
                                            className="font-bold text-gray-800 text-right"
                                            data-oid="gj7-2y_"
                                        >
                                            الصوت والفيديو
                                        </h3>
                                    </div>

                                    <div className="space-y-4" data-oid="2phg7y3">
                                        <div data-oid="tykntns">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="4ggx625"
                                            >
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
                                                data-oid="xld6b7l"
                                            >
                                                <option value="low" data-oid="x86oydb">
                                                    منخفضة
                                                </option>
                                                <option value="medium" data-oid="bnwpyy.">
                                                    متوسطة
                                                </option>
                                                <option value="high" data-oid="rkm3ik.">
                                                    عالية
                                                </option>
                                            </select>
                                        </div>

                                        <div data-oid="pq2-ciu">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid=":.-5jmt"
                                            >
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
                                                data-oid="idnl:0d"
                                            >
                                                <option value="sd" data-oid="zwxbv1o">
                                                    SD (480p)
                                                </option>
                                                <option value="hd" data-oid="q8:9igz">
                                                    HD (720p)
                                                </option>
                                                <option value="fhd" data-oid="o3mb6lx">
                                                    Full HD (1080p)
                                                </option>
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
                                                data-oid="ais:wqq"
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
                                                    data-oid="_j56du7"
                                                />

                                                <div
                                                    className="text-right flex-1 mr-3"
                                                    data-oid="yrqt41r"
                                                >
                                                    <div className="font-medium" data-oid="kb42jh5">
                                                        {item.label}
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid=":yvp0km"
                                                    >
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
                            <div className="p-4 space-y-4" data-oid=".v8-9lj">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="e4xdc7a"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="wkw22ce"
                                    >
                                        إعدادات الأمان
                                    </h3>

                                    <div className="space-y-4" data-oid="j1l.x_s">
                                        <div data-oid="iecfyrw">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="n6nlz27"
                                            >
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
                                                data-oid="lwucb15"
                                            >
                                                <option value={15} data-oid="nk0jdks">
                                                    15 دقيقة
                                                </option>
                                                <option value={30} data-oid="qt8zfue">
                                                    30 دقيقة
                                                </option>
                                                <option value={60} data-oid="rc__j49">
                                                    ساعة واحدة
                                                </option>
                                                <option value={120} data-oid="08d0u92">
                                                    ساعتان
                                                </option>
                                                <option value={0} data-oid="b_93weg">
                                                    لا تنتهي
                                                </option>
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
                                                data-oid="41t.9s4"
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
                                                    data-oid="6z0qupx"
                                                />

                                                <div
                                                    className="text-right flex-1 mr-3"
                                                    data-oid="y2k4r-d"
                                                >
                                                    <div className="font-medium" data-oid="no1csgm">
                                                        {item.label}
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="g97azk1"
                                                    >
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
                                            data-oid=":39ptuu"
                                        >
                                            تغيير كلمة المرور
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeCategory === 'accessibility' && (
                            <div className="p-4 space-y-4" data-oid="c3g.v.u">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="k9xnfum"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="mt4vcqt"
                                    >
                                        إمكانية الوصول
                                    </h3>

                                    <div className="space-y-4" data-oid="nn.dnrf">
                                        <div data-oid="a:t0-g9">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="5-0ndzz"
                                            >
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
                                                data-oid="ey4ds4e"
                                            >
                                                <option value="small" data-oid="t121u20">
                                                    صغير
                                                </option>
                                                <option value="medium" data-oid="79:xpls">
                                                    متوسط
                                                </option>
                                                <option value="large" data-oid="1ls_xvz">
                                                    كبير
                                                </option>
                                                <option value="extra-large" data-oid="02-1dc-">
                                                    كبير جداً
                                                </option>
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
                                                data-oid="e-wa0i3"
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
                                                    data-oid="bj0ceww"
                                                />

                                                <div
                                                    className="text-right flex-1 mr-3"
                                                    data-oid="10c4srj"
                                                >
                                                    <div className="font-medium" data-oid="lhso-:u">
                                                        {item.label}
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="ygy4aza"
                                                    >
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
                            <div className="p-4 space-y-4" data-oid="dr.nas8">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="vz1ctt."
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="u5yc7az"
                                    >
                                        حول التطبيق
                                    </h3>

                                    <div className="space-y-4" data-oid="np7v76m">
                                        <div className="text-center py-4" data-oid="mmkdl.m">
                                            <div
                                                className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold"
                                                data-oid="0i9jy46"
                                            >
                                                📱
                                            </div>
                                            <h4 className="font-bold text-lg" data-oid="5l20h08">
                                                تطبيق الاستشارات
                                            </h4>
                                            <p className="text-gray-500 text-sm" data-oid="4n7yzoa">
                                                الإصدار 2.1.0
                                            </p>
                                        </div>

                                        <div className="space-y-3" data-oid="r3aykw_">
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
                                                    data-oid="z6vcf31"
                                                >
                                                    <div className="font-medium" data-oid="16bhq6:">
                                                        {item.label}
                                                    </div>
                                                </button>
                                            ))}
                                        </div>

                                        <div
                                            className="pt-4 border-t border-gray-200"
                                            data-oid=".lfb-wb"
                                        >
                                            <button
                                                onClick={() => setShowLogoutConfirm(true)}
                                                className="w-full p-3 bg-red-50 text-red-600 rounded-xl font-medium"
                                                data-oid=":ri465c"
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
                        <div
                            className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
                            data-oid="s023_91"
                        >
                            <div
                                className="bg-white rounded-xl p-6 w-full max-w-sm"
                                data-oid="3tk6ui5"
                            >
                                <h3
                                    className="font-bold text-lg mb-3 text-right"
                                    data-oid="u8_3q_e"
                                >
                                    إعادة تعيين الإعدادات
                                </h3>
                                <p className="text-gray-600 mb-6 text-right" data-oid="9yu36_y">
                                    هل أنت متأكد من إعادة تعيين جميع الإعدادات إلى القيم الافتراضية؟
                                </p>
                                <div className="flex gap-3" data-oid="0i7lh.0">
                                    <button
                                        onClick={() => setShowResetConfirm(false)}
                                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                        data-oid="4jh92.f"
                                    >
                                        إلغاء
                                    </button>
                                    <button
                                        onClick={resetSettings}
                                        className="flex-1 bg-red-600 text-white py-3 rounded-xl font-bold"
                                        data-oid="7iobohi"
                                    >
                                        إعادة تعيين
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Logout Confirmation */}
                    {showLogoutConfirm && (
                        <div
                            className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
                            data-oid="b79qjad"
                        >
                            <div
                                className="bg-white rounded-xl p-6 w-full max-w-sm"
                                data-oid="drc-97e"
                            >
                                <h3
                                    className="font-bold text-lg mb-3 text-right"
                                    data-oid="bk11763"
                                >
                                    تسجيل الخروج
                                </h3>
                                <p className="text-gray-600 mb-6 text-right" data-oid="q_mkctl">
                                    هل أنت متأكد من تسجيل الخروج من التطبيق؟
                                </p>
                                <div className="flex gap-3" data-oid="ez702n2">
                                    <button
                                        onClick={() => setShowLogoutConfirm(false)}
                                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                        data-oid="q_mrntw"
                                    >
                                        إلغاء
                                    </button>
                                    <button
                                        onClick={handleLogout}
                                        className="flex-1 bg-red-600 text-white py-3 rounded-xl font-bold"
                                        data-oid="g2oi.r-"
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
