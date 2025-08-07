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
            data-oid="ga:bt:-"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="n_qct:5"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="-5l6czd"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="4ouxnuz"
                    >
                        <span data-oid="b49y8f7">9:41</span>
                        <div className="flex gap-1" data-oid="0rm5gu4">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="jfepig7"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="qp45pw9"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="gqynl9s"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="-jx5x:5"
                    >
                        <div className="flex items-center justify-between" data-oid="542y.2w">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="7c_f:8."
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="4twt0s8"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="w82t6f7"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="934d08:">
                                الإعدادات
                            </h1>
                            <button
                                onClick={() => setShowResetConfirm(true)}
                                className="text-white"
                                data-oid="ishhyfx"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="j38lubg"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                                        data-oid="1.8wkzj"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="n9cbkbi">
                            تخصيص تجربتك
                        </p>
                    </div>

                    {/* Categories */}
                    <div
                        className="flex overflow-x-auto bg-white border-b border-gray-200 px-4"
                        data-oid="2rxt2ek"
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
                                data-oid="gjhohm-"
                            >
                                <span className="text-sm" data-oid="w25_o48">
                                    {category.icon}
                                </span>
                                <span data-oid="2-zy3s2">{category.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Settings Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="u:5o7rv">
                        {activeCategory === 'general' && (
                            <div className="p-4 space-y-4" data-oid="nly97st">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="-.bhlud"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="atef905"
                                    >
                                        الإعدادات العامة
                                    </h3>

                                    <div className="space-y-4" data-oid="xszhwvh">
                                        <div data-oid="rfhrvuu">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="707m2gf"
                                            >
                                                اللغة
                                            </label>
                                            <select
                                                value={settings.language}
                                                onChange={(e) =>
                                                    updateSimpleSetting('language', e.target.value)
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                                data-oid="7t61n67"
                                            >
                                                <option value="ar" data-oid="_mc-kkh">
                                                    العربية
                                                </option>
                                                <option value="en" data-oid="b5mxd82">
                                                    English
                                                </option>
                                                <option value="fr" data-oid="adple1t">
                                                    Français
                                                </option>
                                            </select>
                                        </div>

                                        <div data-oid="_u_zdkd">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="cu:b-2b"
                                            >
                                                المظهر
                                            </label>
                                            <select
                                                value={settings.theme}
                                                onChange={(e) =>
                                                    updateSimpleSetting('theme', e.target.value)
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                                data-oid="h1j59c3"
                                            >
                                                <option value="light" data-oid="b.f7:jj">
                                                    فاتح
                                                </option>
                                                <option value="dark" data-oid="jwj5dt6">
                                                    داكن
                                                </option>
                                                <option value="auto" data-oid="p07u63i">
                                                    تلقائي
                                                </option>
                                            </select>
                                        </div>

                                        <div data-oid="of_rdit">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="3d5vjmn"
                                            >
                                                المنطقة الزمنية
                                            </label>
                                            <select
                                                value={settings.timezone}
                                                onChange={(e) =>
                                                    updateSimpleSetting('timezone', e.target.value)
                                                }
                                                className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                                data-oid="d7u_mr3"
                                            >
                                                <option value="Asia/Riyadh" data-oid="2_zvn2f">
                                                    الرياض (GMT+3)
                                                </option>
                                                <option value="Asia/Dubai" data-oid="-:p5wht">
                                                    دبي (GMT+4)
                                                </option>
                                                <option value="Africa/Cairo" data-oid="aofboq_">
                                                    القاهرة (GMT+2)
                                                </option>
                                                <option value="Europe/London" data-oid="4s7gu62">
                                                    لندن (GMT+0)
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeCategory === 'notifications' && (
                            <div className="p-4 space-y-4" data-oid=".5maf73">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="4bdgat7"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="-otcu-u"
                                    >
                                        إعدادات الإشعارات
                                    </h3>

                                    <div className="space-y-4" data-oid="nt_mvt7">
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
                                                data-oid="yj2sx1i"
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
                                                    data-oid="nf-vm.g"
                                                />

                                                <div
                                                    className="text-right flex-1 mr-3"
                                                    data-oid="_ylipr9"
                                                >
                                                    <div className="font-medium" data-oid="py3ctin">
                                                        {item.label}
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="jq05ryi"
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
                            <div className="p-4 space-y-4" data-oid="n:11d:h">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="6y3j6u0"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="pbh9su-"
                                    >
                                        إعدادات الخصوصية
                                    </h3>

                                    <div className="space-y-4" data-oid=":r4f..t">
                                        <div data-oid="96:qzqd">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="c9-kn34"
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
                                                data-oid="s79fcwc"
                                            >
                                                <option value="public" data-oid="snnn8v9">
                                                    عام
                                                </option>
                                                <option value="private" data-oid="c-4-exn">
                                                    خاص
                                                </option>
                                                <option value="consultants-only" data-oid="ai2hmsb">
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
                                                data-oid="_rfbu9h"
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
                                                    data-oid="bvmy94o"
                                                />

                                                <div
                                                    className="text-right flex-1 mr-3"
                                                    data-oid="v-l73p5"
                                                >
                                                    <div className="font-medium" data-oid="zdu:ipj">
                                                        {item.label}
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="nngzep7"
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
                            <div className="p-4 space-y-4" data-oid="ilw9ryl">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="ycs1c5g"
                                >
                                    <div
                                        className="flex items-center justify-between mb-4"
                                        data-oid="uu.3m4:"
                                    >
                                        <button
                                            onClick={testAudioVideo}
                                            className="text-blue-600 text-sm font-medium"
                                            data-oid="67fpqth"
                                        >
                                            اختبار الأجهزة
                                        </button>
                                        <h3
                                            className="font-bold text-gray-800 text-right"
                                            data-oid="m1r_ev."
                                        >
                                            الصوت والفيديو
                                        </h3>
                                    </div>

                                    <div className="space-y-4" data-oid="7pdi5vm">
                                        <div data-oid="9uf0h6a">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="6-r_awl"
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
                                                data-oid="24oqt-g"
                                            >
                                                <option value="low" data-oid="0bq8m_j">
                                                    منخفضة
                                                </option>
                                                <option value="medium" data-oid="cjhr29k">
                                                    متوسطة
                                                </option>
                                                <option value="high" data-oid="q6t-.wl">
                                                    عالية
                                                </option>
                                            </select>
                                        </div>

                                        <div data-oid="5.zxwm-">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid=".9d15y4"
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
                                                data-oid="ay684ex"
                                            >
                                                <option value="sd" data-oid="4-t.f34">
                                                    SD (480p)
                                                </option>
                                                <option value="hd" data-oid="9j_fzrm">
                                                    HD (720p)
                                                </option>
                                                <option value="fhd" data-oid=".pjyy:q">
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
                                                data-oid="fr.-fbc"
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
                                                    data-oid=".bmy-ph"
                                                />

                                                <div
                                                    className="text-right flex-1 mr-3"
                                                    data-oid="d:ib3em"
                                                >
                                                    <div className="font-medium" data-oid="0h00h54">
                                                        {item.label}
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="hha21o2"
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
                            <div className="p-4 space-y-4" data-oid="ly1x_s4">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="goci6oa"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="1.7248h"
                                    >
                                        إعدادات الأمان
                                    </h3>

                                    <div className="space-y-4" data-oid="hh2x_-x">
                                        <div data-oid="a4y-5_m">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="ybh7pj2"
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
                                                data-oid="nt12f:4"
                                            >
                                                <option value={15} data-oid="2lw64:e">
                                                    15 دقيقة
                                                </option>
                                                <option value={30} data-oid="s.rac_r">
                                                    30 دقيقة
                                                </option>
                                                <option value={60} data-oid="1n_f:f6">
                                                    ساعة واحدة
                                                </option>
                                                <option value={120} data-oid="fm_4soe">
                                                    ساعتان
                                                </option>
                                                <option value={0} data-oid="989rez7">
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
                                                data-oid="y040c_o"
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
                                                    data-oid="q8_-2re"
                                                />

                                                <div
                                                    className="text-right flex-1 mr-3"
                                                    data-oid="p.-.ei3"
                                                >
                                                    <div className="font-medium" data-oid="y-zy0pg">
                                                        {item.label}
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="87bg9cr"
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
                                            data-oid="blok:4z"
                                        >
                                            تغيير كلمة المرور
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeCategory === 'accessibility' && (
                            <div className="p-4 space-y-4" data-oid="wj4tw4g">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="jh6:r9b"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="5-z_r2r"
                                    >
                                        إمكانية الوصول
                                    </h3>

                                    <div className="space-y-4" data-oid="b052e46">
                                        <div data-oid="3awp45r">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="cx1:pr7"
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
                                                data-oid="09hg6rn"
                                            >
                                                <option value="small" data-oid="2:n--lz">
                                                    صغير
                                                </option>
                                                <option value="medium" data-oid="azp53uy">
                                                    متوسط
                                                </option>
                                                <option value="large" data-oid="ou88xdp">
                                                    كبير
                                                </option>
                                                <option value="extra-large" data-oid="yx3sxb5">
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
                                                data-oid="tobpp0e"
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
                                                    data-oid="4jzqgwb"
                                                />

                                                <div
                                                    className="text-right flex-1 mr-3"
                                                    data-oid="z-.4spq"
                                                >
                                                    <div className="font-medium" data-oid="5v.oc0q">
                                                        {item.label}
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="c9kq1.i"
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
                            <div className="p-4 space-y-4" data-oid="b8dpr9r">
                                <div
                                    className="bg-white rounded-xl p-4 border border-gray-200"
                                    data-oid="hlwzcxn"
                                >
                                    <h3
                                        className="font-bold text-gray-800 mb-4 text-right"
                                        data-oid="k8:w2p2"
                                    >
                                        حول التطبيق
                                    </h3>

                                    <div className="space-y-4" data-oid="u190cc1">
                                        <div className="text-center py-4" data-oid="7oiapmx">
                                            <div
                                                className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold"
                                                data-oid="x3mj7.8"
                                            >
                                                📱
                                            </div>
                                            <h4 className="font-bold text-lg" data-oid="ea2s:it">
                                                تطبيق الاستشارات
                                            </h4>
                                            <p className="text-gray-500 text-sm" data-oid="6k0oe67">
                                                الإصدار 2.1.0
                                            </p>
                                        </div>

                                        <div className="space-y-3" data-oid="-n1q1do">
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
                                                    data-oid="0hrtg9s"
                                                >
                                                    <div className="font-medium" data-oid="u68s9q-">
                                                        {item.label}
                                                    </div>
                                                </button>
                                            ))}
                                        </div>

                                        <div
                                            className="pt-4 border-t border-gray-200"
                                            data-oid="60ge5ie"
                                        >
                                            <button
                                                onClick={() => setShowLogoutConfirm(true)}
                                                className="w-full p-3 bg-red-50 text-red-600 rounded-xl font-medium"
                                                data-oid="du6bx85"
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
                            data-oid="z2l23ya"
                        >
                            <div
                                className="bg-white rounded-xl p-6 w-full max-w-sm"
                                data-oid="z6w2ejm"
                            >
                                <h3
                                    className="font-bold text-lg mb-3 text-right"
                                    data-oid="98vw0xa"
                                >
                                    إعادة تعيين الإعدادات
                                </h3>
                                <p className="text-gray-600 mb-6 text-right" data-oid="3.esp0:">
                                    هل أنت متأكد من إعادة تعيين جميع الإعدادات إلى القيم الافتراضية؟
                                </p>
                                <div className="flex gap-3" data-oid="hqo8qjp">
                                    <button
                                        onClick={() => setShowResetConfirm(false)}
                                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                        data-oid="1mcj.66"
                                    >
                                        إلغاء
                                    </button>
                                    <button
                                        onClick={resetSettings}
                                        className="flex-1 bg-red-600 text-white py-3 rounded-xl font-bold"
                                        data-oid=":o.jnuu"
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
                            data-oid="if.56jr"
                        >
                            <div
                                className="bg-white rounded-xl p-6 w-full max-w-sm"
                                data-oid="m6.mcn-"
                            >
                                <h3
                                    className="font-bold text-lg mb-3 text-right"
                                    data-oid="04hjeto"
                                >
                                    تسجيل الخروج
                                </h3>
                                <p className="text-gray-600 mb-6 text-right" data-oid="ha2h442">
                                    هل أنت متأكد من تسجيل الخروج من التطبيق؟
                                </p>
                                <div className="flex gap-3" data-oid="fi9vomv">
                                    <button
                                        onClick={() => setShowLogoutConfirm(false)}
                                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                        data-oid="kw2vsto"
                                    >
                                        إلغاء
                                    </button>
                                    <button
                                        onClick={handleLogout}
                                        className="flex-1 bg-red-600 text-white py-3 rounded-xl font-bold"
                                        data-oid="i_70xri"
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
