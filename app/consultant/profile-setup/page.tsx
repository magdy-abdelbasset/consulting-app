'use client';

import { useState } from 'react';

export default function ConsultantProfileSetup() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        specialty: '',
        experience: '',
        hourlyRate: '',
        bio: '',
        qualifications: '',
        languages: [],
        availability: {},
    });

    const specialties = [
        'استشارات قانونية',
        'استشارات طبية',
        'استشارات مالية',
        'استشارات تقنية',
        'استشارات تعليمية',
        'استشارات نفسية',
    ];

    const languages = ['العربية', 'الإنجليزية', 'الفرنسية', 'الألمانية'];

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4">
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
                    <div className="px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white">
                        <div className="flex items-center justify-between mb-2">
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
                            <h1 className="text-xl font-bold">إعداد الملف الشخصي</h1>
                            <div className="w-6"></div>
                        </div>

                        {/* Progress Bar */}
                        <div className="flex items-center justify-center gap-2">
                            {[1, 2, 3, 4].map((step) => (
                                <div
                                    key={step}
                                    className={`w-8 h-2 rounded-full ${
                                        step <= currentStep ? 'bg-white' : 'bg-white/30'
                                    }`}
                                ></div>
                            ))}
                        </div>
                        <p className="text-center text-green-100 text-sm mt-2">
                            الخطوة {currentStep} من 4
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto p-6">
                        {currentStep === 1 && (
                            <div>
                                <h2 className="text-lg font-bold text-right mb-4">
                                    المعلومات الأساسية
                                </h2>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-right text-sm font-medium text-gray-700 mb-2">
                                            الاسم الكامل
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({ ...formData, name: e.target.value })
                                            }
                                            className="w-full p-3 border border-gray-200 rounded-xl text-right"
                                            placeholder="أدخل اسمك الكامل"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-right text-sm font-medium text-gray-700 mb-2">
                                            التخصص
                                        </label>
                                        <select
                                            value={formData.specialty}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    specialty: e.target.value,
                                                })
                                            }
                                            className="w-full p-3 border border-gray-200 rounded-xl text-right"
                                        >
                                            <option value="">اختر التخصص</option>
                                            {specialties.map((specialty, index) => (
                                                <option key={index} value={specialty}>
                                                    {specialty}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-right text-sm font-medium text-gray-700 mb-2">
                                            سنوات الخبرة
                                        </label>
                                        <input
                                            type="number"
                                            value={formData.experience}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    experience: e.target.value,
                                                })
                                            }
                                            className="w-full p-3 border border-gray-200 rounded-xl text-right"
                                            placeholder="عدد سنوات الخبرة"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-right text-sm font-medium text-gray-700 mb-2">
                                            السعر بالساعة (ريال)
                                        </label>
                                        <input
                                            type="number"
                                            value={formData.hourlyRate}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    hourlyRate: e.target.value,
                                                })
                                            }
                                            className="w-full p-3 border border-gray-200 rounded-xl text-right"
                                            placeholder="150"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {currentStep === 2 && (
                            <div>
                                <h2 className="text-lg font-bold text-right mb-4">نبذة عنك</h2>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-right text-sm font-medium text-gray-700 mb-2">
                                            نبذة شخصية
                                        </label>
                                        <textarea
                                            value={formData.bio}
                                            onChange={(e) =>
                                                setFormData({ ...formData, bio: e.target.value })
                                            }
                                            rows={4}
                                            className="w-full p-3 border border-gray-200 rounded-xl text-right"
                                            placeholder="اكتب نبذة مختصرة عن خبرتك وتخصصك..."
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-right text-sm font-medium text-gray-700 mb-2">
                                            المؤهلات والشهادات
                                        </label>
                                        <textarea
                                            value={formData.qualifications}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    qualifications: e.target.value,
                                                })
                                            }
                                            rows={3}
                                            className="w-full p-3 border border-gray-200 rounded-xl text-right"
                                            placeholder="اذكر مؤهلاتك وشهادتك..."
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-right text-sm font-medium text-gray-700 mb-2">
                                            اللغات
                                        </label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {languages.map((language, index) => (
                                                <label
                                                    key={index}
                                                    className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        onChange={(e) => {
                                                            if (e.target.checked) {
                                                                setFormData({
                                                                    ...formData,
                                                                    languages: [
                                                                        ...formData.languages,
                                                                        language,
                                                                    ],
                                                                });
                                                            } else {
                                                                setFormData({
                                                                    ...formData,
                                                                    languages:
                                                                        formData.languages.filter(
                                                                            (l) => l !== language,
                                                                        ),
                                                                });
                                                            }
                                                        }}
                                                    />

                                                    <span className="text-sm">{language}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {currentStep === 3 && (
                            <div>
                                <h2 className="text-lg font-bold text-right mb-4">أوقات العمل</h2>

                                <div className="space-y-4">
                                    {[
                                        'الأحد',
                                        'الاثنين',
                                        'الثلاثاء',
                                        'الأربعاء',
                                        'الخميس',
                                        'الجمعة',
                                        'السبت',
                                    ].map((day, index) => (
                                        <div
                                            key={index}
                                            className="bg-white border border-gray-200 rounded-xl p-4"
                                        >
                                            <div className="flex items-center justify-between mb-3">
                                                <input type="checkbox" className="w-4 h-4" />

                                                <span className="font-medium">{day}</span>
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <label className="block text-xs text-gray-500 mb-1">
                                                        إلى
                                                    </label>
                                                    <input
                                                        type="time"
                                                        className="w-full p-2 border border-gray-200 rounded-lg text-sm"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-xs text-gray-500 mb-1">
                                                        من
                                                    </label>
                                                    <input
                                                        type="time"
                                                        className="w-full p-2 border border-gray-200 rounded-lg text-sm"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {currentStep === 4 && (
                            <div>
                                <h2 className="text-lg font-bold text-right mb-4">
                                    مراجعة البيانات
                                </h2>

                                <div className="space-y-4">
                                    <div className="bg-white border border-gray-200 rounded-xl p-4">
                                        <h3 className="font-bold text-right mb-2">
                                            المعلومات الأساسية
                                        </h3>
                                        <div className="space-y-2 text-sm text-gray-600">
                                            <p className="text-right">
                                                الاسم: {formData.name || 'غير محدد'}
                                            </p>
                                            <p className="text-right">
                                                التخصص: {formData.specialty || 'غير محدد'}
                                            </p>
                                            <p className="text-right">
                                                الخبرة: {formData.experience || 'غير محدد'} سنة
                                            </p>
                                            <p className="text-right">
                                                السعر: {formData.hourlyRate || 'غير محدد'} ريال/ساعة
                                            </p>
                                        </div>
                                    </div>

                                    <div className="bg-white border border-gray-200 rounded-xl p-4">
                                        <h3 className="font-bold text-right mb-2">
                                            النبذة الشخصية
                                        </h3>
                                        <p className="text-sm text-gray-600 text-right">
                                            {formData.bio || 'لم يتم إضافة نبذة'}
                                        </p>
                                    </div>

                                    <div className="bg-white border border-gray-200 rounded-xl p-4">
                                        <h3 className="font-bold text-right mb-2">اللغات</h3>
                                        <p className="text-sm text-gray-600 text-right">
                                            {formData.languages.length > 0
                                                ? formData.languages.join(', ')
                                                : 'لم يتم تحديد لغات'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Bottom Navigation */}
                    <div className="p-6 border-t border-gray-200">
                        <div className="flex gap-3">
                            {currentStep > 1 && (
                                <button
                                    onClick={() => setCurrentStep(currentStep - 1)}
                                    className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-medium"
                                >
                                    السابق
                                </button>
                            )}
                            <button
                                onClick={() => {
                                    if (currentStep < 4) {
                                        setCurrentStep(currentStep + 1);
                                    } else {
                                        // Save profile and redirect
                                        window.location.href = '/consultant';
                                    }
                                }}
                                className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 rounded-xl font-medium"
                            >
                                {currentStep === 4 ? 'حفظ الملف الشخصي' : 'التالي'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
