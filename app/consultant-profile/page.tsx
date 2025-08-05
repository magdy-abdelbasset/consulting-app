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
                data-oid="f2k5_a8"
            >
                ⭐
            </span>
        ));
    };

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid=":axiybs"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="3i.xl8v"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="prr2_il"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="q11-b16"
                    >
                        <span data-oid="aa5z6yu">9:41</span>
                        <div className="flex gap-1" data-oid="bgv6cnc">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="e6xq_ii"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="8r.mr.8"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="66qz.3a"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="kl2fk45"
                    >
                        <div className="flex items-center justify-between" data-oid="ee4n5fe">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="s59p5jj"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="dfkmhsa"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="he9nunp"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="30oixl4">
                                الملف الشخصي
                            </h1>
                            <div className="w-6" data-oid="1f99jz2"></div>
                        </div>
                    </div>

                    {/* Profile Header */}
                    <div className="p-6 bg-white border-b border-gray-200" data-oid="oyb:_ao">
                        <div className="flex items-center gap-4 mb-4" data-oid="d161khz">
                            <div
                                className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold"
                                data-oid="93nxjsl"
                            >
                                {consultant.avatar}
                            </div>
                            <div className="flex-1 text-right" data-oid="3aqw69k">
                                <h2 className="text-xl font-bold text-gray-800" data-oid="u115.eq">
                                    {consultant.name}
                                </h2>
                                <p className="text-blue-600 font-medium" data-oid=":n0zppp">
                                    {consultant.specialty}
                                </p>
                                <div
                                    className="flex items-center justify-end gap-2 mt-1"
                                    data-oid="9om80hk"
                                >
                                    <span className="text-sm text-gray-500" data-oid="ts9nnfw">
                                        ({consultant.reviews} تقييم)
                                    </span>
                                    <span className="text-yellow-500" data-oid=".6wi-lu">
                                        ⭐
                                    </span>
                                    <span className="font-medium" data-oid="vw6b:cb">
                                        {consultant.rating}
                                    </span>
                                </div>
                            </div>
                            <div className="text-center" data-oid="65z9d1q">
                                <div
                                    className={`w-4 h-4 rounded-full mb-1 ${consultant.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                    data-oid="x29lhuo"
                                ></div>
                                <span className="text-xs text-gray-500" data-oid="uwrqvi0">
                                    {consultant.isOnline ? 'متاح' : 'غير متاح'}
                                </span>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-4" data-oid=".nym4qm">
                            <div className="text-center" data-oid="3yi.g68">
                                <div className="text-lg font-bold text-blue-600" data-oid="s3jgr10">
                                    {consultant.completedConsultations}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="_-xdk8:">
                                    استشارة مكتملة
                                </div>
                            </div>
                            <div className="text-center" data-oid="wh7rrii">
                                <div
                                    className="text-lg font-bold text-green-600"
                                    data-oid="ke7emta"
                                >
                                    {consultant.experience}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="x9xokn3">
                                    خبرة
                                </div>
                            </div>
                            <div className="text-center" data-oid="y:8pt:y">
                                <div
                                    className="text-lg font-bold text-purple-600"
                                    data-oid="in3_cpr"
                                >
                                    {consultant.responseTime}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="i55w-n8">
                                    وقت الاستجابة
                                </div>
                            </div>
                        </div>

                        {/* Book Button */}
                        <button
                            onClick={handleBookConsultant}
                            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2.5 rounded-lg font-semibold text-base shadow-md hover:shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-[1.02]"
                            data-oid="6v8tnk6"
                        >
                            احجز استشارة - {consultant.price} ريال
                        </button>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 bg-white" data-oid="cm2se.1">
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
                                data-oid=":5gv5f7"
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="wy4vjcm">
                        {activeTab === 'overview' && (
                            <div className="p-6 space-y-6" data-oid=".9t02a.">
                                {/* About */}
                                <div data-oid="x5j3eki">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="swxs3cp"
                                    >
                                        نبذة عن المستشار
                                    </h3>
                                    <p
                                        className="text-gray-600 text-sm text-right leading-relaxed"
                                        data-oid="bhs7x:a"
                                    >
                                        {consultant.description}
                                    </p>
                                </div>

                                {/* Specializations */}
                                <div data-oid="v3:jbic">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="jxu.-_y"
                                    >
                                        التخصصات
                                    </h3>
                                    <div
                                        className="flex flex-wrap gap-2 justify-end"
                                        data-oid="r0wt65i"
                                    >
                                        {consultant.specializations.map((spec, index) => (
                                            <span
                                                key={index}
                                                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                                                data-oid=":t-dqwk"
                                            >
                                                {spec}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Languages */}
                                <div data-oid="ktd_sm3">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="l0off13"
                                    >
                                        اللغات
                                    </h3>
                                    <div className="flex gap-2 justify-end" data-oid=":vs7-cs">
                                        {consultant.languages.map((lang, index) => (
                                            <span
                                                key={index}
                                                className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                                                data-oid="mhh1_7e"
                                            >
                                                {lang}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Available Times */}
                                <div data-oid="vyaapqt">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="eq9atfy"
                                    >
                                        الأوقات المتاحة اليوم
                                    </h3>
                                    <div
                                        className="flex flex-wrap gap-2 justify-end"
                                        data-oid="38xi_in"
                                    >
                                        {consultant.availableSlots.map((slot, index) => (
                                            <span
                                                key={index}
                                                className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm"
                                                data-oid="afh_4vj"
                                            >
                                                {slot}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'experience' && (
                            <div className="p-6 space-y-6" data-oid="cq7w885">
                                {/* Education */}
                                <div data-oid="pvgkv1:">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="brbzvv8"
                                    >
                                        المؤهلات العلمية
                                    </h3>
                                    <div className="bg-gray-50 rounded-xl p-4" data-oid="sdji051">
                                        <p className="text-gray-700 text-right" data-oid="l0hi9h2">
                                            {consultant.education}
                                        </p>
                                    </div>
                                </div>

                                {/* Certifications */}
                                <div data-oid="iq:q1fi">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="a0qw9ln"
                                    >
                                        الشهادات والعضويات
                                    </h3>
                                    <div className="space-y-2" data-oid="p7:4ech">
                                        {consultant.certifications.map((cert, index) => (
                                            <div
                                                key={index}
                                                className="bg-blue-50 rounded-lg p-3 border border-blue-200"
                                                data-oid="c62k-0k"
                                            >
                                                <p
                                                    className="text-blue-800 text-right text-sm"
                                                    data-oid="obbb_jn"
                                                >
                                                    {cert}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Work History */}
                                <div data-oid="c0fdyua">
                                    <h3
                                        className="font-bold text-gray-800 mb-3 text-right"
                                        data-oid="c.lz7e4"
                                    >
                                        الخبرة العملية
                                    </h3>
                                    <div className="space-y-3" data-oid="-j.-16i">
                                        {consultant.workHistory.map((work, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-xl p-4 border border-gray-200"
                                                data-oid="-esnq2c"
                                            >
                                                <div className="text-right" data-oid="klu12_k">
                                                    <h4
                                                        className="font-bold text-gray-800"
                                                        data-oid="oeuaurp"
                                                    >
                                                        {work.position}
                                                    </h4>
                                                    <p
                                                        className="text-blue-600 text-sm"
                                                        data-oid="-:urd5d"
                                                    >
                                                        {work.company}
                                                    </p>
                                                    <p
                                                        className="text-gray-500 text-xs mt-1"
                                                        data-oid="v.be-9d"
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
                            <div className="p-6" data-oid="rxzdzk9">
                                {/* Reviews Summary */}
                                <div
                                    className="bg-yellow-50 rounded-xl p-4 mb-6 border border-yellow-200"
                                    data-oid=".3rf54m"
                                >
                                    <div className="text-center" data-oid="bvgcpax">
                                        <div
                                            className="text-3xl font-bold text-yellow-600 mb-2"
                                            data-oid="jwb_j1l"
                                        >
                                            {consultant.rating}
                                        </div>
                                        <div
                                            className="flex justify-center mb-2"
                                            data-oid="hk3jvvz"
                                        >
                                            {renderStars(Math.floor(parseFloat(consultant.rating)))}
                                        </div>
                                        <p className="text-sm text-gray-600" data-oid="01t0fqx">
                                            بناءً على {consultant.reviews} تقييم
                                        </p>
                                    </div>
                                </div>

                                {/* Reviews List */}
                                <div className="space-y-4" data-oid="m:lc3ua">
                                    <h3
                                        className="font-bold text-gray-800 text-right"
                                        data-oid="weu46kt"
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
                                                data-oid="b:36ezc"
                                            >
                                                <div
                                                    className="flex items-center justify-between mb-2"
                                                    data-oid="e:35b0l"
                                                >
                                                    <span
                                                        className="text-xs text-gray-500"
                                                        data-oid="w77vmd0"
                                                    >
                                                        {new Date(review.date).toLocaleDateString(
                                                            'ar-SA',
                                                        )}
                                                    </span>
                                                    <div className="text-right" data-oid="0b7gsai">
                                                        <h4
                                                            className="font-medium text-gray-800"
                                                            data-oid="2:xnfbb"
                                                        >
                                                            {review.clientName}
                                                        </h4>
                                                        <div
                                                            className="flex justify-end"
                                                            data-oid="kijg9z2"
                                                        >
                                                            {renderStars(review.rating)}
                                                        </div>
                                                    </div>
                                                </div>
                                                <p
                                                    className="text-gray-600 text-sm text-right leading-relaxed"
                                                    data-oid="2-7dix7"
                                                >
                                                    {review.comment}
                                                </p>
                                            </div>
                                        ))}

                                    {consultant.reviewsList.length > 3 && (
                                        <button
                                            onClick={() => setShowAllReviews(!showAllReviews)}
                                            className="w-full text-blue-600 text-sm font-medium py-2"
                                            data-oid="7q8v5tc"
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
