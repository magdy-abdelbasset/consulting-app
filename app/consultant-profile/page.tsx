'use client';

import { useState } from 'react';

interface Consultant {
    id: number;
    name: string;
    specialty: string;
    rating: string;
    price: string;
    avatar: string;
    experience: string;
    description: string;
    availableSlots: string[];
    reviews: number;
    languages: string[];
    education: string;
    isOnline: boolean;
    responseTime: string;
    completedConsultations: number;
    certifications: string[];
    workHistory: {
        position: string;
        company: string;
        duration: string;
    }[];
    reviewsList: {
        id: number;
        clientName: string;
        rating: number;
        comment: string;
        date: string;
    }[];
    specializations: string[];
}

// Sample consultant data - in a real app this would come from an API
const consultant: Consultant = {
    id: 1,
    name: 'د. أحمد محمد',
    specialty: 'استشاري قانوني',
    rating: '4.9',
    price: '150',
    avatar: 'أ',
    experience: '15 سنة خبرة',
    description:
        'متخصص في القانون التجاري والمدني مع خبرة واسعة في حل النزاعات القانونية والاستشارات التجارية. حاصل على دكتوراه في القانون من جامعة الملك سعود ولديه خبرة عملية في المحاماة والاستشارات القانونية لأكثر من 15 عاماً.',
    availableSlots: ['10:00 ص', '2:00 م', '4:00 م', '6:00 م'],
    reviews: 245,
    languages: ['العربية', 'الإنجليزية'],
    education: 'دكتوراه في القانون - جامعة الملك سعود',
    isOnline: true,
    responseTime: '5 دقائق',
    completedConsultations: 1250,
    certifications: [
        'عضو الهيئة السعودية للمحامين',
        'شهادة في التحكيم التجاري',
        'دبلوم القانون الدولي',
    ],

    workHistory: [
        {
            position: 'شريك أول',
            company: 'مكتب المحاماة المتقدم',
            duration: '2018 - حتى الآن',
        },
        {
            position: 'محامي أول',
            company: 'شركة الاستشارات القانونية',
            duration: '2015 - 2018',
        },
        {
            position: 'محامي',
            company: 'مكتب القانون والعدالة',
            duration: '2010 - 2015',
        },
    ],

    reviewsList: [
        {
            id: 1,
            clientName: 'محمد علي',
            rating: 5,
            comment: 'استشارة ممتازة وشرح واضح للمسائل القانونية. أنصح بالتعامل معه.',
            date: '2024-01-15',
        },
        {
            id: 2,
            clientName: 'فاطمة أحمد',
            rating: 5,
            comment: 'خبرة عالية ومعرفة عميقة بالقانون التجاري. ساعدني كثيراً في قضيتي.',
            date: '2024-01-10',
        },
        {
            id: 3,
            clientName: 'عبدالله سالم',
            rating: 4,
            comment: 'مستشار محترف ويجيب على جميع الاستفسارات بوضوح.',
            date: '2024-01-05',
        },
    ],

    specializations: [
        'القانون التجاري',
        'القانون المدني',
        'قانون الشركات',
        'التحكيم التجاري',
        'العقود والاتفاقيات',
    ],
};

export default function ConsultantProfilePage() {
    const [activeTab, setActiveTab] = useState('overview');
    const [showAllReviews, setShowAllReviews] = useState(false);

    const handleBookConsultant = () => {
        window.location.href = `/book-now?consultant=${consultant.id}`;
    };

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, index) => (
            <span
                key={index}
                className={`text-lg ${index < rating ? 'text-yellow-500' : 'text-gray-300'}`}
                data-oid="zb7h:9y"
            >
                ⭐
            </span>
        ));
    };

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="4q74t:g"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="_de6u2z"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="97bcn3."
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="yuqv.qh"
                    >
                        <span data-oid=":4b5wr-">9:41</span>
                        <div className="flex gap-1" data-oid="a.98xle">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="x9r.q.7"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="_3j11qb"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="2g_rbqr"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="esna_t2"
                    >
                        <div className="flex items-center justify-between" data-oid="2a-_4qe">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="gx2.vn4"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="eno_c10"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="ewv_2ty"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="8_-_q8y">
                                الملف الشخصي
                            </h1>
                            <div className="w-6" data-oid="8._f4pb"></div>
                        </div>
                    </div>

                    {/* Profile Header */}
                    <div className="p-6 bg-white border-b border-gray-200" data-oid="bvs2ix-">
                        <div className="flex items-center gap-4 mb-4" data-oid="5cwfwot">
                            <div
                                className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold"
                                data-oid="4kkvm8l"
                            >
                                {consultant.avatar}
                            </div>
                            <div className="flex-1 text-right" data-oid="a:hfh:z">
                                <h2 className="text-xl font-bold text-gray-800" data-oid="fexzy8i">
                                    {consultant.name}
                                </h2>
                                <p className="text-blue-600 font-medium" data-oid="5il0gn6">
                                    {consultant.specialty}
                                </p>
                                <div
                                    className="flex items-center justify-end gap-2 mt-1"
                                    data-oid="5syd8.w"
                                >
                                    <span className="text-sm text-gray-500" data-oid="s555s-x">
                                        ({consultant.reviews} تقييم)
                                    </span>
                                    <span className="text-yellow-500" data-oid="tk4qiu0">
                                        ⭐
                                    </span>
                                    <span className="font-medium" data-oid="n7eibff">
                                        {consultant.rating}
                                    </span>
                                </div>
                            </div>
                            <div className="text-center" data-oid=":f_ybkd">
                                <div
                                    className={`w-4 h-4 rounded-full mb-1 ${consultant.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                    data-oid="xsb045-"
                                ></div>
                                <span className="text-xs text-gray-500" data-oid="k6ttatd">
                                    {consultant.isOnline ? 'متاح' : 'غير متاح'}
                                </span>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-4" data-oid="9iout74">
                            <div className="text-center" data-oid="1dziyx:">
                                <div className="text-lg font-bold text-blue-600" data-oid="2p8mplx">
                                    {consultant.completedConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="ichpgkt">
                                    استشارة مكتملة
                                </div>
                            </div>
                            <div className="text-center" data-oid="crzq19.">
                                <div
                                    className="text-lg font-bold text-green-600"
                                    data-oid="axl:tcp"
                                >
                                    {consultant.experience}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="em1zqmu">
                                    خبرة
                                </div>
                            </div>
                            <div className="text-center" data-oid="vme5ui5">
                                <div
                                    className="text-lg font-bold text-purple-600"
                                    data-oid="5qhzf-s"
                                >
                                    {consultant.responseTime}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="litm-dy">
                                    وقت الاستجابة
                                </div>
                            </div>
                        </div>

                        {/* Book Button */}
                        <button
                            onClick={handleBookConsultant}
                            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2.5 rounded-lg font-semibold text-base shadow-md hover:shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-[1.02]"
                            data-oid="zp.y6nb"
                        >
                            احجز استشارة - {consultant.price} ريال
                        </button>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 bg-white" data-oid="tm9.z6q">
                        {[
                            { id: 'overview', label: 'نظرة عامة' },
                            { id: 'experience', label: 'الخبرة' },
                            { id: 'reviews', label: 'التقييمات' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex-1 py-3 px-4 text-sm font-medium ${
                                    activeTab === tab.id
                                        ? 'text-blue-600 border-b-2 border-blue-600'
                                        : 'text-gray-500'
                                }`}
                                data-oid="2dm1:mx"
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="saadoda">
                        {activeTab === 'overview' && (
                            <div className="p-6 space-y-6" data-oid="wtdmqdt">
                                {/* About */}
                                <div data-oid="eefg4z.">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="h5uho-b"
                                    >
                                        نبذة عن المستشار
                                    </h3>
                                    <p
                                        className="text-gray-600 text-sm text-right leading-relaxed"
                                        data-oid="qw:l-ng"
                                    >
                                        {consultant.description}
                                    </p>
                                </div>

                                {/* Specializations */}
                                <div data-oid="k.q1uog">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="dzqgrp:"
                                    >
                                        التخصصات
                                    </h3>
                                    <div
                                        className="flex flex-wrap gap-2 justify-end"
                                        data-oid="od09mg7"
                                    >
                                        {consultant.specializations.map((spec, index) => (
                                            <span
                                                key={index}
                                                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                                                data-oid="x.n-7mf"
                                            >
                                                {spec}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Languages */}
                                <div data-oid="gijiht6">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="z-3pxxi"
                                    >
                                        اللغات
                                    </h3>
                                    <div className="flex gap-2 justify-end" data-oid=".grx5dk">
                                        {consultant.languages.map((lang, index) => (
                                            <span
                                                key={index}
                                                className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                                                data-oid="8b940gd"
                                            >
                                                {lang}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Available Times */}
                                <div data-oid="f8-y2i5">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="2jh9j72"
                                    >
                                        الأوقات المتاحة اليوم
                                    </h3>
                                    <div
                                        className="flex flex-wrap gap-2 justify-end"
                                        data-oid="jeumu_3"
                                    >
                                        {consultant.availableSlots.map((slot, index) => (
                                            <span
                                                key={index}
                                                className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm"
                                                data-oid="tx7.z.n"
                                            >
                                                {slot}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'experience' && (
                            <div className="p-6 space-y-6" data-oid="zq8u0ve">
                                {/* Education */}
                                <div data-oid="uf2hgom">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="wdr.uic"
                                    >
                                        المؤهلات العلمية
                                    </h3>
                                    <div className="bg-gray-50 rounded-xl p-4" data-oid=".mhs2uq">
                                        <p className="text-gray-700 text-right" data-oid="5khmbk8">
                                            {consultant.education}
                                        </p>
                                    </div>
                                </div>

                                {/* Certifications */}
                                <div data-oid="09hui6m">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="5fw_l3n"
                                    >
                                        الشهادات والعضويات
                                    </h3>
                                    <div className="space-y-2" data-oid="1kuqj2s">
                                        {consultant.certifications.map((cert, index) => (
                                            <div
                                                key={index}
                                                className="bg-blue-50 rounded-lg p-3 border border-blue-200"
                                                data-oid="52swegb"
                                            >
                                                <p
                                                    className="text-blue-800 text-right text-sm"
                                                    data-oid="xqgcty-"
                                                >
                                                    {cert}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Work History */}
                                <div data-oid="po9r3ct">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="7l4uvmw"
                                    >
                                        الخبرة العملية
                                    </h3>
                                    <div className="space-y-3" data-oid="-amky19">
                                        {consultant.workHistory.map((work, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-xl p-4 border border-gray-200"
                                                data-oid="hxvoel2"
                                            >
                                                <div className="text-right" data-oid="b-ifeo_">
                                                    <h4
                                                        className="font-bold text-gray-800"
                                                        data-oid="ftb-4xs"
                                                    >
                                                        {work.position}
                                                    </h4>
                                                    <p
                                                        className="text-blue-600 text-sm"
                                                        data-oid="umctq6p"
                                                    >
                                                        {work.company}
                                                    </p>
                                                    <p
                                                        className="text-gray-500 text-xs mt-1"
                                                        data-oid=".5xre3o"
                                                    >
                                                        {work.duration}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'reviews' && (
                            <div className="p-6" data-oid="nm_3flc">
                                {/* Reviews Summary */}
                                <div
                                    className="bg-yellow-50 rounded-xl p-4 mb-6 border border-yellow-200"
                                    data-oid="lxfq7xk"
                                >
                                    <div className="text-center" data-oid="kttt6wk">
                                        <div
                                            className="text-3xl font-bold text-yellow-600 mb-2"
                                            data-oid="pblbi4h"
                                        >
                                            {consultant.rating}
                                        </div>
                                        <div
                                            className="flex justify-center mb-2"
                                            data-oid="weo4xg2"
                                        >
                                            {renderStars(Math.floor(parseFloat(consultant.rating)))}
                                        </div>
                                        <p className="text-sm text-gray-600" data-oid="ar3-gv9">
                                            بناءً على {consultant.reviews} تقييم
                                        </p>
                                    </div>
                                </div>

                                {/* Reviews List */}
                                <div className="space-y-4" data-oid=".s_t06h">
                                    <h3
                                        className="font-bold text-gray-800 text-right"
                                        data-oid="r:jc-rd"
                                    >
                                        آراء العملاء
                                    </h3>
                                    {consultant.reviewsList
                                        .slice(
                                            0,
                                            showAllReviews ? consultant.reviewsList.length : 3,
                                        )
                                        .map((review) => (
                                            <div
                                                key={review.id}
                                                className="bg-white rounded-xl p-4 border border-gray-200"
                                                data-oid="4w84b-6"
                                            >
                                                <div
                                                    className="flex items-center justify-between mb-2"
                                                    data-oid="_cf58a-"
                                                >
                                                    <span
                                                        className="text-xs text-gray-500"
                                                        data-oid="xzc7obo"
                                                    >
                                                        {new Date(review.date).toLocaleDateString(
                                                            'ar-SA',
                                                        )}
                                                    </span>
                                                    <div className="text-right" data-oid=":8k7mi9">
                                                        <h4
                                                            className="font-medium text-gray-800"
                                                            data-oid="no5792_"
                                                        >
                                                            {review.clientName}
                                                        </h4>
                                                        <div
                                                            className="flex justify-end"
                                                            data-oid=":_9z_rd"
                                                        >
                                                            {renderStars(review.rating)}
                                                        </div>
                                                    </div>
                                                </div>
                                                <p
                                                    className="text-gray-600 text-sm text-right leading-relaxed"
                                                    data-oid="09o.izi"
                                                >
                                                    {review.comment}
                                                </p>
                                            </div>
                                        ))}

                                    {consultant.reviewsList.length > 3 && (
                                        <button
                                            onClick={() => setShowAllReviews(!showAllReviews)}
                                            className="w-full text-blue-600 text-sm font-medium py-2"
                                            data-oid="rjfc8:o"
                                        >
                                            {showAllReviews ? 'عرض أقل' : 'عرض المزيد من التقييمات'}
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
