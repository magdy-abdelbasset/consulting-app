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
                data-oid="18lxjxz"
            >
                ⭐
            </span>
        ));
    };

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="oadsg69"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="nj3c84c"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="yaa_12n"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="vi8.crw"
                    >
                        <span data-oid="7:3jz5r">9:41</span>
                        <div className="flex gap-1" data-oid="tlrlop3">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="z6bb8le"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="05d.q_k"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="9zeawn2"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="zkz7qn."
                    >
                        <div className="flex items-center justify-between" data-oid=":n2k9tm">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="e.qo5q:"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="xj.idly"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="2hndyx1"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="8ukksao">
                                الملف الشخصي
                            </h1>
                            <div className="w-6" data-oid="t:fyw00"></div>
                        </div>
                    </div>

                    {/* Profile Header */}
                    <div className="p-6 bg-white border-b border-gray-200" data-oid="2i_3u2d">
                        <div className="flex items-center gap-4 mb-4" data-oid="_ooaoao">
                            <div
                                className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold"
                                data-oid="buxji8y"
                            >
                                {consultant.avatar}
                            </div>
                            <div className="flex-1 text-right" data-oid="d:qzapi">
                                <h2 className="text-xl font-bold text-gray-800" data-oid=":v5g3j5">
                                    {consultant.name}
                                </h2>
                                <p className="text-blue-600 font-medium" data-oid="s6qjbtz">
                                    {consultant.specialty}
                                </p>
                                <div
                                    className="flex items-center justify-end gap-2 mt-1"
                                    data-oid="hgtwpo5"
                                >
                                    <span className="text-sm text-gray-500" data-oid="9wfmzmy">
                                        ({consultant.reviews} تقييم)
                                    </span>
                                    <span className="text-yellow-500" data-oid="ve4g.c2">
                                        ⭐
                                    </span>
                                    <span className="font-medium" data-oid="k_pnevb">
                                        {consultant.rating}
                                    </span>
                                </div>
                            </div>
                            <div className="text-center" data-oid="7dws68b">
                                <div
                                    className={`w-4 h-4 rounded-full mb-1 ${consultant.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                    data-oid="-hr3.0n"
                                ></div>
                                <span className="text-xs text-gray-500" data-oid="2umm.0b">
                                    {consultant.isOnline ? 'متاح' : 'غير متاح'}
                                </span>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-4" data-oid="6vs2ons">
                            <div className="text-center" data-oid="5ow.:61">
                                <div className="text-lg font-bold text-blue-600" data-oid="sgv-mvf">
                                    {consultant.completedConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="58cdaf2">
                                    استشارة مكتملة
                                </div>
                            </div>
                            <div className="text-center" data-oid="-ro7z9t">
                                <div
                                    className="text-lg font-bold text-green-600"
                                    data-oid="jkwjjth"
                                >
                                    {consultant.experience}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="3ql73di">
                                    خبرة
                                </div>
                            </div>
                            <div className="text-center" data-oid="k8-3k72">
                                <div
                                    className="text-lg font-bold text-purple-600"
                                    data-oid="q12f::y"
                                >
                                    {consultant.responseTime}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="_gm5rt_">
                                    وقت الاستجابة
                                </div>
                            </div>
                        </div>

                        {/* Book Button */}
                        <button
                            onClick={handleBookConsultant}
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
                            data-oid="w7ap781"
                        >
                            احجز استشارة - {consultant.price} ريال
                        </button>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 bg-white" data-oid="w368.8l">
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
                                data-oid="r4q2662"
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="6hoeujj">
                        {activeTab === 'overview' && (
                            <div className="p-6 space-y-6" data-oid="tja0:ap">
                                {/* About */}
                                <div data-oid="-fi.e2v">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="qtt0dgj"
                                    >
                                        نبذة عن المستشار
                                    </h3>
                                    <p
                                        className="text-gray-600 text-sm text-right leading-relaxed"
                                        data-oid="1ese5rp"
                                    >
                                        {consultant.description}
                                    </p>
                                </div>

                                {/* Specializations */}
                                <div data-oid="bei1j5_">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="w37dcuh"
                                    >
                                        التخصصات
                                    </h3>
                                    <div
                                        className="flex flex-wrap gap-2 justify-end"
                                        data-oid="-fz5:y5"
                                    >
                                        {consultant.specializations.map((spec, index) => (
                                            <span
                                                key={index}
                                                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                                                data-oid="mnueg.e"
                                            >
                                                {spec}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Languages */}
                                <div data-oid="i196sgh">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="lrbedz-"
                                    >
                                        اللغات
                                    </h3>
                                    <div className="flex gap-2 justify-end" data-oid="rx9fzcc">
                                        {consultant.languages.map((lang, index) => (
                                            <span
                                                key={index}
                                                className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                                                data-oid="xtrr9ij"
                                            >
                                                {lang}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Available Times */}
                                <div data-oid="eti.8wf">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="mi1r0am"
                                    >
                                        الأوقات المتاحة اليوم
                                    </h3>
                                    <div
                                        className="flex flex-wrap gap-2 justify-end"
                                        data-oid="sq5eqpf"
                                    >
                                        {consultant.availableSlots.map((slot, index) => (
                                            <span
                                                key={index}
                                                className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm"
                                                data-oid="9i:j:9s"
                                            >
                                                {slot}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'experience' && (
                            <div className="p-6 space-y-6" data-oid="sznrf03">
                                {/* Education */}
                                <div data-oid="sr82afr">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="blj620t"
                                    >
                                        المؤهلات العلمية
                                    </h3>
                                    <div className="bg-gray-50 rounded-xl p-4" data-oid="frt:c1:">
                                        <p className="text-gray-700 text-right" data-oid="-kcn.na">
                                            {consultant.education}
                                        </p>
                                    </div>
                                </div>

                                {/* Certifications */}
                                <div data-oid="7ohasn_">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="mpyq:es"
                                    >
                                        الشهادات والعضويات
                                    </h3>
                                    <div className="space-y-2" data-oid="2ycbn1s">
                                        {consultant.certifications.map((cert, index) => (
                                            <div
                                                key={index}
                                                className="bg-blue-50 rounded-lg p-3 border border-blue-200"
                                                data-oid="ff7qmn0"
                                            >
                                                <p
                                                    className="text-blue-800 text-right text-sm"
                                                    data-oid="fgsyv1c"
                                                >
                                                    {cert}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Work History */}
                                <div data-oid="5j1exep">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="_kmzqah"
                                    >
                                        الخبرة العملية
                                    </h3>
                                    <div className="space-y-3" data-oid="zk282sm">
                                        {consultant.workHistory.map((work, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-xl p-4 border border-gray-200"
                                                data-oid="by3hmdy"
                                            >
                                                <div className="text-right" data-oid="dzea0.o">
                                                    <h4
                                                        className="font-bold text-gray-800"
                                                        data-oid="v_a5gj6"
                                                    >
                                                        {work.position}
                                                    </h4>
                                                    <p
                                                        className="text-blue-600 text-sm"
                                                        data-oid="p8mc5lb"
                                                    >
                                                        {work.company}
                                                    </p>
                                                    <p
                                                        className="text-gray-500 text-xs mt-1"
                                                        data-oid="hf-m4ed"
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
                            <div className="p-6" data-oid="skdvug2">
                                {/* Reviews Summary */}
                                <div
                                    className="bg-yellow-50 rounded-xl p-4 mb-6 border border-yellow-200"
                                    data-oid="4.e.z-k"
                                >
                                    <div className="text-center" data-oid="cw2r90i">
                                        <div
                                            className="text-3xl font-bold text-yellow-600 mb-2"
                                            data-oid="suv4qkf"
                                        >
                                            {consultant.rating}
                                        </div>
                                        <div
                                            className="flex justify-center mb-2"
                                            data-oid="ssl5bix"
                                        >
                                            {renderStars(Math.floor(parseFloat(consultant.rating)))}
                                        </div>
                                        <p className="text-sm text-gray-600" data-oid="3ji-22r">
                                            بناءً على {consultant.reviews} تقييم
                                        </p>
                                    </div>
                                </div>

                                {/* Reviews List */}
                                <div className="space-y-4" data-oid="z2v073_">
                                    <h3
                                        className="font-bold text-gray-800 text-right"
                                        data-oid="2yod9r4"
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
                                                data-oid="aezc24:"
                                            >
                                                <div
                                                    className="flex items-center justify-between mb-2"
                                                    data-oid="9rlyj-c"
                                                >
                                                    <span
                                                        className="text-xs text-gray-500"
                                                        data-oid="c_lzl0m"
                                                    >
                                                        {new Date(review.date).toLocaleDateString(
                                                            'ar-SA',
                                                        )}
                                                    </span>
                                                    <div className="text-right" data-oid="mr7:fo0">
                                                        <h4
                                                            className="font-medium text-gray-800"
                                                            data-oid="13me3et"
                                                        >
                                                            {review.clientName}
                                                        </h4>
                                                        <div
                                                            className="flex justify-end"
                                                            data-oid="e-t4xin"
                                                        >
                                                            {renderStars(review.rating)}
                                                        </div>
                                                    </div>
                                                </div>
                                                <p
                                                    className="text-gray-600 text-sm text-right leading-relaxed"
                                                    data-oid="r4em9do"
                                                >
                                                    {review.comment}
                                                </p>
                                            </div>
                                        ))}

                                    {consultant.reviewsList.length > 3 && (
                                        <button
                                            onClick={() => setShowAllReviews(!showAllReviews)}
                                            className="w-full text-blue-600 text-sm font-medium py-2"
                                            data-oid="lp9xsp4"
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
