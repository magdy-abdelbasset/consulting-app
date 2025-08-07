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
            data-oid="xk2vonl"
        >
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="7n.k4nr"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="nf_b7np"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="j6z1r6g"
                    >
                        <span data-oid="0u9160m">9:41</span>
                        <div className="flex gap-1" data-oid="7mwqukk">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="owcr412"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="hf6rkld"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="_9:yc9f"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white"
                        data-oid="znu2c4h"
                    >
                        <div className="flex items-center justify-between mb-2" data-oid="7aoddnx">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="n7gv3hq"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="a2ii5lm"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="e1n.3l."
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="15wvzhk">
                                إعداد الملف الشخصي
                            </h1>
                            <div className="w-6" data-oid="3vqsihb"></div>
                        </div>

                        {/* Progress Bar */}
                        <div className="flex items-center justify-center gap-2" data-oid="ci-ks7o">
                            {[1, 2, 3, 4].map((step) => (
                                <div
                                    key={step}
                                    className={`w-8 h-2 rounded-full ${
                                        step <= currentStep ? 'bg-white' : 'bg-white/30'
                                    }`}
                                    data-oid="598lqi7"
                                ></div>
                            ))}
                        </div>
                        <p className="text-center text-green-100 text-sm mt-2" data-oid="w2n_ywq">
                            الخطوة {currentStep} من 4
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto p-6" data-oid="w5vulgr">
                        {currentStep === 1 && (
                            <div data-oid="-t8d8hd">
                                <h2
                                    className="text-lg font-bold text-right mb-4"
                                    data-oid="0xxg:46"
                                >
                                    المعلومات الأساسية
                                </h2>

                                <div className="space-y-4" data-oid="pl0dy92">
                                    <div data-oid="e0av:ma">
                                        <label
                                            className="block text-right text-sm font-medium text-gray-700 mb-2"
                                            data-oid="6rbhlkr"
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
                                            data-oid="9815tl1"
                                        />
                                    </div>

                                    <div data-oid="39z_04y">
                                        <label
                                            className="block text-right text-sm font-medium text-gray-700 mb-2"
                                            data-oid="5rlzui."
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
                                            data-oid="tgen3mq"
                                        >
                                            <option value="" data-oid="ib_u8-8">
                                                اختر التخصص
                                            </option>
                                            {specialties.map((specialty, index) => (
                                                <option
                                                    key={index}
                                                    value={specialty}
                                                    data-oid="9aqlm7m"
                                                >
                                                    {specialty}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div data-oid="et5954u">
                                        <label
                                            className="block text-right text-sm font-medium text-gray-700 mb-2"
                                            data-oid="roybb68"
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
                                            data-oid="923ps8e"
                                        />
                                    </div>

                                    <div data-oid="qrrl-3j">
                                        <label
                                            className="block text-right text-sm font-medium text-gray-700 mb-2"
                                            data-oid="i2_aq-x"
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
                                            data-oid="5nyesxu"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {currentStep === 2 && (
                            <div data-oid="d0._bi_">
                                <h2
                                    className="text-lg font-bold text-right mb-4"
                                    data-oid="tm-lc8."
                                >
                                    نبذة عنك
                                </h2>

                                <div className="space-y-4" data-oid="aq48gcs">
                                    <div data-oid="ejs19qq">
                                        <label
                                            className="block text-right text-sm font-medium text-gray-700 mb-2"
                                            data-oid="o7uje3f"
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
                                            data-oid="0dfcxpm"
                                        />
                                    </div>

                                    <div data-oid="nk1uy:q">
                                        <label
                                            className="block text-right text-sm font-medium text-gray-700 mb-2"
                                            data-oid="vgvvkyz"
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
                                            data-oid="fcqc.sp"
                                        />
                                    </div>

                                    <div data-oid="bge:g1e">
                                        <label
                                            className="block text-right text-sm font-medium text-gray-700 mb-2"
                                            data-oid="h.stavn"
                                        >
                                            اللغات
                                        </label>
                                        <div className="grid grid-cols-2 gap-2" data-oid="28ah.ea">
                                            {languages.map((language, index) => (
                                                <label
                                                    key={index}
                                                    className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg"
                                                    data-oid="ldprkxa"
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
                                                        data-oid="ouuy:ml"
                                                    />

                                                    <span className="text-sm" data-oid=".01cr54">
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
                            <div data-oid="q3gufi_">
                                <h2
                                    className="text-lg font-bold text-right mb-4"
                                    data-oid="2b7cp6r"
                                >
                                    أوقات العمل
                                </h2>

                                <div className="space-y-4" data-oid="9sr4:3y">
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
                                            data-oid="we4iuc0"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-3"
                                                data-oid="afbdv2v"
                                            >
                                                <input
                                                    type="checkbox"
                                                    className="w-4 h-4"
                                                    data-oid="rohyafq"
                                                />

                                                <span className="font-medium" data-oid="v3y-w7o">
                                                    {day}
                                                </span>
                                            </div>
                                            <div
                                                className="grid grid-cols-2 gap-3"
                                                data-oid="zor8b7c"
                                            >
                                                <div data-oid="7ctr40a">
                                                    <label
                                                        className="block text-xs text-gray-500 mb-1"
                                                        data-oid="m9c1gg:"
                                                    >
                                                        إلى
                                                    </label>
                                                    <input
                                                        type="time"
                                                        className="w-full p-2 border border-gray-200 rounded-lg text-sm"
                                                        data-oid="3il461r"
                                                    />
                                                </div>
                                                <div data-oid="q4r74in">
                                                    <label
                                                        className="block text-xs text-gray-500 mb-1"
                                                        data-oid="ucump08"
                                                    >
                                                        من
                                                    </label>
                                                    <input
                                                        type="time"
                                                        className="w-full p-2 border border-gray-200 rounded-lg text-sm"
                                                        data-oid="_hwfc.-"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {currentStep === 4 && (
                            <div data-oid=".6i9:tt">
                                <h2
                                    className="text-lg font-bold text-right mb-4"
                                    data-oid="-xgn.w:"
                                >
                                    مراجعة البيانات
                                </h2>

                                <div className="space-y-4" data-oid="4ipm5gh">
                                    <div
                                        className="bg-white border border-gray-200 rounded-xl p-4"
                                        data-oid="obpycl:"
                                    >
                                        <h3
                                            className="font-bold text-right mb-2"
                                            data-oid="hzbcjbj"
                                        >
                                            المعلومات الأساسية
                                        </h3>
                                        <div
                                            className="space-y-2 text-sm text-gray-600"
                                            data-oid="_hn_p5b"
                                        >
                                            <p className="text-right" data-oid="ff1r0mo">
                                                الاسم: {formData.name || 'غير محدد'}
                                            </p>
                                            <p className="text-right" data-oid=".vx0ts5">
                                                التخصص: {formData.specialty || 'غير محدد'}
                                            </p>
                                            <p className="text-right" data-oid="dxl741n">
                                                الخبرة: {formData.experience || 'غير محدد'} سنة
                                            </p>
                                            <p className="text-right" data-oid="px5:3b5">
                                                السعر: {formData.hourlyRate || 'غير محدد'} ريال/ساعة
                                            </p>
                                        </div>
                                    </div>

                                    <div
                                        className="bg-white border border-gray-200 rounded-xl p-4"
                                        data-oid="sx-ku7_"
                                    >
                                        <h3
                                            className="font-bold text-right mb-2"
                                            data-oid="bm6k7b8"
                                        >
                                            النبذة الشخصية
                                        </h3>
                                        <p
                                            className="text-sm text-gray-600 text-right"
                                            data-oid="70hf74v"
                                        >
                                            {formData.bio || 'لم يتم إضافة نبذة'}
                                        </p>
                                    </div>

                                    <div
                                        className="bg-white border border-gray-200 rounded-xl p-4"
                                        data-oid="hp34wv3"
                                    >
                                        <h3
                                            className="font-bold text-right mb-2"
                                            data-oid="soh596s"
                                        >
                                            اللغات
                                        </h3>
                                        <p
                                            className="text-sm text-gray-600 text-right"
                                            data-oid="m-fs36z"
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
                    <div className="p-6 border-t border-gray-200" data-oid="djupesz">
                        <div className="flex gap-3" data-oid="pipry-d">
                            {currentStep > 1 && (
                                <button
                                    onClick={() => setCurrentStep(currentStep - 1)}
                                    className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-medium"
                                    data-oid="jhb-fau"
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
                                        window.location.href = '/consultant-dashboard';
                                    }
                                }}
                                className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 rounded-xl font-medium"
                                data-oid="7_e5v40"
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
