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
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="q.bvs:6"
        >
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="e3vbh9m"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="lt0l48i"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="q2x045x"
                    >
                        <span data-oid="re.:dti">9:41</span>
                        <div className="flex gap-1" data-oid=".03:c6d">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="7mret:l"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="ywtuuom"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="whmcyvd"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white"
                        data-oid="sm5b67z"
                    >
                        <div className="flex items-center justify-between mb-2" data-oid="7-fobpe">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="quqt.t4"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="ota-27u"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="db:fpo-"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid=".m8:jbg">
                                إعداد الملف الشخصي
                            </h1>
                            <div className="w-6" data-oid="vn812h."></div>
                        </div>

                        {/* Progress Bar */}
                        <div className="flex items-center justify-center gap-2" data-oid="xkb60ic">
                            {[1, 2, 3, 4].map((step) => (
                                <div
                                    key={step}
                                    className={`w-8 h-2 rounded-full ${
                                        step <= currentStep ? 'bg-white' : 'bg-white/30'
                                    }`}
                                    data-oid="o_rz0ty"
                                ></div>
                            ))}
                        </div>
                        <p className="text-center text-green-100 text-sm mt-2" data-oid="0ce2chs">
                            الخطوة {currentStep} من 4
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto p-6" data-oid="11u518g">
                        {currentStep === 1 && (
                            <div data-oid="8b9r__s">
                                <h2
                                    className="text-lg font-bold text-right mb-4"
                                    data-oid="ppcev06"
                                >
                                    المعلومات الأساسية
                                </h2>

                                <div className="space-y-4" data-oid="qzjipvk">
                                    <div data-oid=":uoabey">
                                        <label
                                            className="block text-right text-sm font-medium text-gray-700 mb-2"
                                            data-oid="9ztwh3p"
                                        >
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
                                            data-oid="900yi8g"
                                        />
                                    </div>

                                    <div data-oid="618upb1">
                                        <label
                                            className="block text-right text-sm font-medium text-gray-700 mb-2"
                                            data-oid="e43irjv"
                                        >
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
                                            data-oid="xix.v12"
                                        >
                                            <option value="" data-oid=".ab:.v0">
                                                اختر التخصص
                                            </option>
                                            {specialties.map((specialty, index) => (
                                                <option
                                                    key={index}
                                                    value={specialty}
                                                    data-oid="dwxji4w"
                                                >
                                                    {specialty}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div data-oid="_t9a2ad">
                                        <label
                                            className="block text-right text-sm font-medium text-gray-700 mb-2"
                                            data-oid="3rg2jtz"
                                        >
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
                                            data-oid="832i0uh"
                                        />
                                    </div>

                                    <div data-oid="-nvj:43">
                                        <label
                                            className="block text-right text-sm font-medium text-gray-700 mb-2"
                                            data-oid="a90v0oh"
                                        >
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
                                            data-oid="sriv.9g"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {currentStep === 2 && (
                            <div data-oid="6sq_fmd">
                                <h2
                                    className="text-lg font-bold text-right mb-4"
                                    data-oid="l6d97vg"
                                >
                                    نبذة عنك
                                </h2>

                                <div className="space-y-4" data-oid="u.o5swe">
                                    <div data-oid=".u0xazd">
                                        <label
                                            className="block text-right text-sm font-medium text-gray-700 mb-2"
                                            data-oid="h-x-.dp"
                                        >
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
                                            data-oid="itt6f6-"
                                        />
                                    </div>

                                    <div data-oid="pfl4uev">
                                        <label
                                            className="block text-right text-sm font-medium text-gray-700 mb-2"
                                            data-oid="d5xda1g"
                                        >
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
                                            data-oid="zo4x.tt"
                                        />
                                    </div>

                                    <div data-oid="_4bo.w3">
                                        <label
                                            className="block text-right text-sm font-medium text-gray-700 mb-2"
                                            data-oid="enzs:zs"
                                        >
                                            اللغات
                                        </label>
                                        <div className="grid grid-cols-2 gap-2" data-oid="4jysro-">
                                            {languages.map((language, index) => (
                                                <label
                                                    key={index}
                                                    className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg"
                                                    data-oid="g4nj9m:"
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
                                                        data-oid="ieuvjsh"
                                                    />

                                                    <span className="text-sm" data-oid="dm.0g_z">
                                                        {language}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {currentStep === 3 && (
                            <div data-oid="2filtwn">
                                <h2
                                    className="text-lg font-bold text-right mb-4"
                                    data-oid="y4.iokm"
                                >
                                    أوقات العمل
                                </h2>

                                <div className="space-y-4" data-oid="my.jkfl">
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
                                            data-oid="_6uli29"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-3"
                                                data-oid="iqo-28k"
                                            >
                                                <input
                                                    type="checkbox"
                                                    className="w-4 h-4"
                                                    data-oid="nwhkkv1"
                                                />
                                                <span className="font-medium" data-oid="tpm:hek">
                                                    {day}
                                                </span>
                                            </div>
                                            <div
                                                className="grid grid-cols-2 gap-3"
                                                data-oid="4k8o8:6"
                                            >
                                                <div data-oid="9nsh32q">
                                                    <label
                                                        className="block text-xs text-gray-500 mb-1"
                                                        data-oid="mu.f7.."
                                                    >
                                                        إلى
                                                    </label>
                                                    <input
                                                        type="time"
                                                        className="w-full p-2 border border-gray-200 rounded-lg text-sm"
                                                        data-oid="e6g7v-_"
                                                    />
                                                </div>
                                                <div data-oid="bu54txp">
                                                    <label
                                                        className="block text-xs text-gray-500 mb-1"
                                                        data-oid="8y3ch97"
                                                    >
                                                        من
                                                    </label>
                                                    <input
                                                        type="time"
                                                        className="w-full p-2 border border-gray-200 rounded-lg text-sm"
                                                        data-oid="acg30tx"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {currentStep === 4 && (
                            <div data-oid="0mp2dy:">
                                <h2
                                    className="text-lg font-bold text-right mb-4"
                                    data-oid="18m-cig"
                                >
                                    مراجعة البيانات
                                </h2>

                                <div className="space-y-4" data-oid="n6yyzog">
                                    <div
                                        className="bg-white border border-gray-200 rounded-xl p-4"
                                        data-oid="gseovb3"
                                    >
                                        <h3
                                            className="font-bold text-right mb-2"
                                            data-oid="dq6fqgf"
                                        >
                                            المعلومات الأساسية
                                        </h3>
                                        <div
                                            className="space-y-2 text-sm text-gray-600"
                                            data-oid="a.7st_8"
                                        >
                                            <p className="text-right" data-oid="9:_7-nu">
                                                الاسم: {formData.name || 'غير محدد'}
                                            </p>
                                            <p className="text-right" data-oid="l_:ixig">
                                                التخصص: {formData.specialty || 'غير محدد'}
                                            </p>
                                            <p className="text-right" data-oid="dp9glza">
                                                الخبرة: {formData.experience || 'غير محدد'} سنة
                                            </p>
                                            <p className="text-right" data-oid="c_uar1z">
                                                السعر: {formData.hourlyRate || 'غير محدد'} ريال/ساعة
                                            </p>
                                        </div>
                                    </div>

                                    <div
                                        className="bg-white border border-gray-200 rounded-xl p-4"
                                        data-oid="v87-9h_"
                                    >
                                        <h3
                                            className="font-bold text-right mb-2"
                                            data-oid="1y2jd.5"
                                        >
                                            النبذة الشخصية
                                        </h3>
                                        <p
                                            className="text-sm text-gray-600 text-right"
                                            data-oid="s1sffxm"
                                        >
                                            {formData.bio || 'لم يتم إضافة نبذة'}
                                        </p>
                                    </div>

                                    <div
                                        className="bg-white border border-gray-200 rounded-xl p-4"
                                        data-oid="ptjyml:"
                                    >
                                        <h3
                                            className="font-bold text-right mb-2"
                                            data-oid="54ea.ab"
                                        >
                                            اللغات
                                        </h3>
                                        <p
                                            className="text-sm text-gray-600 text-right"
                                            data-oid="lueq7tm"
                                        >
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
                    <div className="p-6 border-t border-gray-200" data-oid="7c1d5ol">
                        <div className="flex gap-3" data-oid="risn24g">
                            {currentStep > 1 && (
                                <button
                                    onClick={() => setCurrentStep(currentStep - 1)}
                                    className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-medium"
                                    data-oid="c9jeja6"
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
                                data-oid="owey:a6"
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
