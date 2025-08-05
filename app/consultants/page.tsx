'use client';

import { useState } from 'react';

interface Consultant {
    id: number;
    name: string;
    specialty: string;
    subspecialty: string;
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
}

const consultants: Consultant[] = [
    {
        id: 1,
        name: 'د. أحمد محمد',
        specialty: 'استشاري قانوني',
        subspecialty: 'القانون التجاري',
        rating: '4.9',
        price: '150',
        avatar: 'أ',
        experience: '15 سنة خبرة',
        description:
            'متخصص في القانون التجاري والمدني مع خبرة واسعة في حل النزاعات القانونية والاستشارات التجارية',
        availableSlots: ['10:00 ص', '2:00 م', '4:00 م', '6:00 م'],
        reviews: 245,
        languages: ['العربية', 'الإنجليزية'],
        education: 'دكتوراه في القانون - جامعة الملك سعود',
        isOnline: true,
        responseTime: '5 دقائق',
    },
    {
        id: 2,
        name: 'د. فاطمة علي',
        specialty: 'استشارية طبية',
        subspecialty: 'الطب الباطني',
        rating: '4.8',
        price: '200',
        avatar: 'ف',
        experience: '12 سنة خبرة',
        description:
            'طبيبة باطنية متخصصة في الأمراض المزمنة والتشخيص المبكر مع اهتمام خاص بصحة المرأة',
        availableSlots: ['9:00 ص', '11:00 ص', '3:00 م', '5:00 م'],
        reviews: 189,
        languages: ['العربية', 'الفرنسية'],
        education: 'دكتوراه في الطب الباطني - جامعة القاهرة',
        isOnline: false,
        responseTime: '10 دقائق',
    },
    {
        id: 3,
        name: 'م. سارة أحمد',
        specialty: 'استشارية تقنية',
        subspecialty: 'تطوير التطبيقات',
        rating: '4.7',
        price: '120',
        avatar: 'س',
        experience: '8 سنوات خبرة',
        description:
            'مهندسة برمجيات متخصصة في تطوير التطبيقات والحلول التقنية المبتكرة وأمن المعلومات',
        availableSlots: ['1:00 م', '3:00 م', '7:00 م', '9:00 م'],
        reviews: 156,
        languages: ['العربية', 'الإنجليزية'],
        education: 'ماجستير هندسة البرمجيات - جامعة الملك فهد',
        isOnline: true,
        responseTime: '3 دقائق',
    },
    {
        id: 4,
        name: 'د. محمد حسن',
        specialty: 'استشاري مالي',
        subspecialty: 'الاستثمار والأسواق المالية',
        rating: '4.9',
        price: '180',
        avatar: 'م',
        experience: '20 سنة خبرة',
        description:
            'خبير في الاستثمار والتخطيط المالي وإدارة المحافظ الاستثمارية مع تخصص في الأسواق المالية',
        availableSlots: ['8:00 ص', '12:00 م', '4:00 م', '8:00 م'],
        reviews: 312,
        languages: ['العربية', 'الإنجليزية'],
        education: 'دكتوراه في الاقتصاد والمالية - جامعة الملك عبدالعزيز',
        isOnline: true,
        responseTime: '7 دقائق',
    },
    {
        id: 5,
        name: 'د. نورا خالد',
        specialty: 'استشارية نفسية',
        subspecialty: 'العلاج النفسي والأسري',
        rating: '4.8',
        price: '160',
        avatar: 'ن',
        experience: '10 سنوات خبرة',
        description:
            'أخصائية علم النفس الإكلينيكي متخصصة في العلاج النفسي والاستشارات الأسرية والزوجية',
        availableSlots: ['10:00 ص', '1:00 م', '5:00 م', '7:00 م'],
        reviews: 198,
        languages: ['العربية'],
        education: 'دكتوراه في علم النفس الإكلينيكي - جامعة الإمام',
        isOnline: false,
        responseTime: '15 دقيقة',
    },
    {
        id: 6,
        name: 'د. عبدالله الأحمد',
        specialty: 'استشاري تعليمي',
        subspecialty: 'التعليم الإلكتروني',
        rating: '4.6',
        price: '100',
        avatar: 'ع',
        experience: '18 سنة خبرة',
        description:
            'خبير في التطوير التعليمي والمناهج مع تخصص في استراتيجيات التعلم الحديثة والتعليم الإلكتروني',
        availableSlots: ['9:00 ص', '2:00 م', '6:00 م'],
        reviews: 134,
        languages: ['العربية', 'الإنجليزية'],
        education: 'دكتوراه في التربية وعلم النفس التعليمي',
        isOnline: true,
        responseTime: '12 دقيقة',
    },
    // Adding more consultants with different subspecialties
    {
        id: 7,
        name: 'د. خالد السعيد',
        specialty: 'استشاري قانوني',
        subspecialty: 'القانون الجنائي',
        rating: '4.7',
        price: '170',
        avatar: 'خ',
        experience: '12 سنة خبرة',
        description:
            'محامي متخصص في القانون الجنائي والدفاع الجنائي مع خبرة واسعة في القضايا الجنائية المعقدة',
        availableSlots: ['11:00 ص', '3:00 م', '7:00 م'],
        reviews: 167,
        languages: ['العربية', 'الإنجليزية'],
        education: 'ماجستير في القانون الجنائي - جامعة الأزهر',
        isOnline: true,
        responseTime: '8 دقائق',
    },
    {
        id: 8,
        name: 'د. مريم الزهراني',
        specialty: 'استشارية طبية',
        subspecialty: 'طب الأطفال',
        rating: '4.9',
        price: '220',
        avatar: 'م',
        experience: '14 سنة خبرة',
        description:
            'طبيبة أطفال متخصصة في صحة الطفل والتطعيمات مع خبرة في علاج أمراض الأطفال الشائعة',
        availableSlots: ['8:00 ص', '12:00 م', '4:00 م'],
        reviews: 298,
        languages: ['العربية', 'الإنجليزية'],
        education: 'دكتوراه في طب الأطفال - جامعة الملك عبدالعزيز',
        isOnline: true,
        responseTime: '6 دقائق',
    },
    {
        id: 9,
        name: 'م. عمر التميمي',
        specialty: 'استشاري تقنية',
        subspecialty: 'أمن المعلومات',
        rating: '4.8',
        price: '140',
        avatar: 'ع',
        experience: '10 سنوات خبرة',
        description: 'خبير أمن معلومات متخصص في حماية البيانات والشبكات مع خبرة في الأمن السيبراني',
        availableSlots: ['2:00 م', '6:00 م', '8:00 م'],
        reviews: 203,
        languages: ['العربية', 'الإنجليزية'],
        education: 'ماجستير في أمن المعلومات - جامعة الملك فهد',
        isOnline: false,
        responseTime: '4 دقائق',
    },
    {
        id: 10,
        name: 'د. ليلى الحربي',
        specialty: 'استشاري مالي',
        subspecialty: 'التخطيط المالي الشخصي',
        rating: '4.6',
        price: '130',
        avatar: 'ل',
        experience: '9 سنوات خبرة',
        description: 'مستشارة مالية متخصصة في التخطيط المالي الشخصي وإدارة الديون والادخار',
        availableSlots: ['10:00 ص', '1:00 م', '5:00 م'],
        reviews: 145,
        languages: ['العربية'],
        education: 'ماجستير في المالية - جامعة الإمام محمد بن سعود',
        isOnline: true,
        responseTime: '11 دقيقة',
    },
];

const specialtiesWithSubs = {
    'جميع التخصصات': [],
    'استشاري قانوني': [
        'جميع التخصصات الفرعية',
        'القانون التجاري',
        'القانون الجنائي',
        'القانون المدني',
        'قانون الأسرة',
        'القانون الإداري',
        'قانون العمل',
    ],

    'استشارية طبية': [
        'جميع التخصصات الفرعية',
        'الطب الباطني',
        'طب الأطفال',
        'طب النساء والولادة',
        'الطب النفسي',
        'طب الأسرة',
        'الجراحة العامة',
    ],

    'استشارية تقنية': [
        'جميع التخصصات الفرعية',
        'تطوير التطبيقات',
        'أمن المعلومات',
        'تطوير المواقع',
        'الذكاء الاصطناعي',
        'إدارة قواعد البيانات',
        'الشبكات والأنظمة',
    ],

    'استشاري مالي': [
        'جميع التخصصات الفرعية',
        'الاستثمار والأسواق المالية',
        'التخطيط المالي الشخصي',
        'المحاسبة والضرائب',
        'التأمين',
        'البنوك والمصارف',
        'ريادة الأعمال',
    ],

    'استشارية نفسية': [
        'جميع التخصصات الفرعية',
        'العلاج النفسي والأسري',
        'علم النفس التربوي',
        'علم النفس الإكلينيكي',
        'الإرشاد الزوجي',
        'علاج الإدمان',
        'علم نفس الطفل',
    ],

    'استشاري تعليمي': [
        'جميع التخصصات الفرعية',
        'التعليم الإلكتروني',
        'تطوير المناهج',
        'التربية الخاصة',
        'الإدارة التعليمية',
        'تقنيات التعليم',
        'التدريب المهني',
    ],
};

const specialties = Object.keys(specialtiesWithSubs);

const sortOptions = [
    { value: 'rating', label: 'الأعلى تقييماً' },
    { value: 'price-low', label: 'الأقل سعراً' },
    { value: 'price-high', label: 'الأعلى سعراً' },
    { value: 'experience', label: 'الأكثر خبرة' },
    { value: 'reviews', label: 'الأكثر تقييماً' },
];

export default function ConsultantsPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSpecialty, setSelectedSpecialty] = useState('جميع التخصصات');
    const [selectedSubspecialty, setSelectedSubspecialty] = useState('جميع التخصصات الفرعية');
    const [sortBy, setSortBy] = useState('rating');
    const [showOnlineOnly, setShowOnlineOnly] = useState(false);
    const [selectedConsultant, setSelectedConsultant] = useState<Consultant | null>(null);

    const filteredAndSortedConsultants = consultants
        .filter((consultant) => {
            const matchesSearch =
                consultant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                consultant.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                consultant.subspecialty.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesSpecialty =
                selectedSpecialty === 'جميع التخصصات' || consultant.specialty === selectedSpecialty;
            const matchesSubspecialty =
                selectedSubspecialty === 'جميع التخصصات الفرعية' ||
                consultant.subspecialty === selectedSubspecialty;
            const matchesOnlineFilter = !showOnlineOnly || consultant.isOnline;

            return matchesSearch && matchesSpecialty && matchesSubspecialty && matchesOnlineFilter;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case 'rating':
                    return parseFloat(b.rating) - parseFloat(a.rating);
                case 'price-low':
                    return parseInt(a.price) - parseInt(b.price);
                case 'price-high':
                    return parseInt(b.price) - parseInt(a.price);
                case 'experience':
                    return parseInt(b.experience) - parseInt(a.experience);
                case 'reviews':
                    return b.reviews - a.reviews;
                default:
                    return 0;
            }
        });

    const handleSpecialtyChange = (specialty: string) => {
        setSelectedSpecialty(specialty);
        setSelectedSubspecialty('جميع التخصصات الفرعية');
    };

    const handleBookConsultant = (consultant: Consultant) => {
        window.location.href = `/book-now?consultant=${consultant.id}`;
    };

    const availableSubspecialties =
        selectedSpecialty === 'جميع التخصصات'
            ? []
            : specialtiesWithSubs[selectedSpecialty as keyof typeof specialtiesWithSubs] || [];

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="byl9ptb"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="kgas3h6"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="atq51g-"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="88e6lbw"
                    >
                        <span data-oid="p6im_n7">9:41</span>
                        <div className="flex gap-1" data-oid="i8u.z3g">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="g_t6mcq"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="ut48rk7"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="od:i4dm"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid=".6a7tye"
                    >
                        <div className="flex items-center justify-between" data-oid="q4twx91">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="o3tthrx"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="xf2dhs_"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="6c2m.ql"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="qxuejkt">
                                المستشارون
                            </h1>
                            <div className="w-6" data-oid="jv22-vl"></div>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="umkb48w">
                            اختر من بين {consultants.length} مستشار متخصص
                        </p>
                    </div>

                    {/* Search and Filters */}
                    <div className="p-4 bg-white border-b border-gray-200" data-oid="t2zmohv">
                        {/* Search Bar */}
                        <div className="relative mb-3" data-oid="70mhjaa">
                            <input
                                type="text"
                                placeholder="ابحث عن مستشار..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full p-2 pr-8 border border-gray-200 rounded-lg bg-gray-50 text-right text-sm"
                                data-oid="fguas0j"
                            />

                            <svg
                                className="w-4 h-4 absolute right-2.5 top-2.5 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                data-oid="6.u8bp7"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    data-oid="nq8lg5k"
                                />
                            </svg>
                        </div>

                        {/* Filters Row */}
                        <div className="space-y-2 mb-3" data-oid="eqctsgg">
                            <div className="flex gap-2" data-oid="jh2d8jk">
                                <select
                                    value={selectedSpecialty}
                                    onChange={(e) => handleSpecialtyChange(e.target.value)}
                                    className="flex-1 p-2 border border-gray-200 rounded-lg text-sm text-right"
                                    data-oid="nhj3swr"
                                >
                                    {specialties.map((specialty) => (
                                        <option
                                            key={specialty}
                                            value={specialty}
                                            data-oid="zp2o3f9"
                                        >
                                            {specialty}
                                        </option>
                                    ))}
                                </select>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="flex-1 p-2 border border-gray-200 rounded-lg text-sm text-right"
                                    data-oid="a6ir7vn"
                                >
                                    {sortOptions.map((option) => (
                                        <option
                                            key={option.value}
                                            value={option.value}
                                            data-oid="e:it9p4"
                                        >
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            {availableSubspecialties.length > 0 && (
                                <select
                                    value={selectedSubspecialty}
                                    onChange={(e) => setSelectedSubspecialty(e.target.value)}
                                    className="w-full p-2 border border-gray-200 rounded-lg text-sm text-right bg-blue-50 border-blue-200"
                                    data-oid="subspecialty-select"
                                >
                                    {availableSubspecialties.map((subspecialty) => (
                                        <option
                                            key={subspecialty}
                                            value={subspecialty}
                                            data-oid="s:rstd4"
                                        >
                                            {subspecialty}
                                        </option>
                                    ))}
                                </select>
                            )}
                        </div>

                        {/* Online Filter */}
                        <label
                            className="flex items-center justify-end gap-2 text-sm"
                            data-oid="c7j-4iy"
                        >
                            <span data-oid="j0xsp13">المتاحون الآن فقط</span>
                            <input
                                type="checkbox"
                                checked={showOnlineOnly}
                                onChange={(e) => setShowOnlineOnly(e.target.checked)}
                                className="text-blue-600"
                                data-oid="y181syr"
                            />
                        </label>
                    </div>

                    {/* Consultants List */}
                    <div className="flex-1 overflow-y-auto" data-oid="lkm7q2z">
                        {selectedConsultant ? (
                            /* Consultant Detail View */
                            <div className="p-4" data-oid="e.oup3l">
                                <button
                                    onClick={() => setSelectedConsultant(null)}
                                    className="flex items-center gap-2 text-blue-600 mb-4"
                                    data-oid="unff.j8"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        data-oid="gadnn4v"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M15 19l-7-7 7-7"
                                            data-oid="8kcbk8y"
                                        />
                                    </svg>
                                    <span className="text-sm" data-oid="5cr6sa2">
                                        رجوع للقائمة
                                    </span>
                                </button>

                                <div
                                    className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-4"
                                    data-oid="jqwsoxe"
                                >
                                    <div
                                        className="flex items-center gap-3 mb-4"
                                        data-oid="_jd34af"
                                    >
                                        <div
                                            className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold"
                                            data-oid="h40j5uk"
                                        >
                                            {selectedConsultant.avatar}
                                        </div>
                                        <div className="flex-1 text-right" data-oid="sub7fkn">
                                            <h2
                                                className="text-xl font-bold text-gray-800"
                                                data-oid="h2v0p28"
                                            >
                                                {selectedConsultant.name}
                                            </h2>
                                            <p
                                                className="text-blue-600 font-medium"
                                                data-oid="44hpfza"
                                            >
                                                {selectedConsultant.specialty}
                                            </p>
                                            <p
                                                className="text-sm text-gray-600 bg-blue-50 px-2 py-1 rounded-full inline-block"
                                                data-oid="subspecialty-detail"
                                            >
                                                {selectedConsultant.subspecialty}
                                            </p>
                                            <div
                                                className="flex items-center justify-end gap-2 mt-1"
                                                data-oid="o9c6aau"
                                            >
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid="8nfn2ah"
                                                >
                                                    ({selectedConsultant.reviews} تقييم)
                                                </span>
                                                <span
                                                    className="text-yellow-500"
                                                    data-oid=":yjgjsv"
                                                >
                                                    ⭐
                                                </span>
                                                <span className="font-medium" data-oid="xd9l5il">
                                                    {selectedConsultant.rating}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="text-center" data-oid="yqapxes">
                                            <div
                                                className={`w-3 h-3 rounded-full mb-1 ${selectedConsultant.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                                data-oid=":driikn"
                                            ></div>
                                            <span
                                                className="text-xs text-gray-500"
                                                data-oid="prqz5o3"
                                            >
                                                {selectedConsultant.isOnline ? 'متاح' : 'غير متاح'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="space-y-4" data-oid="a_27:b3">
                                        <div data-oid="-iflugm">
                                            <h3
                                                className="font-bold text-gray-800 mb-2 text-right"
                                                data-oid="ftu:7ac"
                                            >
                                                نبذة عن المستشار
                                            </h3>
                                            <p
                                                className="text-gray-600 text-sm text-right leading-relaxed"
                                                data-oid=":.y8zyx"
                                            >
                                                {selectedConsultant.description}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4" data-oid=".0u-_zr">
                                            <div className="text-right" data-oid="0.6lp95">
                                                <h4
                                                    className="font-medium text-gray-800 mb-1"
                                                    data-oid="og-1-nk"
                                                >
                                                    الخبرة
                                                </h4>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="6tm6.sq"
                                                >
                                                    {selectedConsultant.experience}
                                                </p>
                                            </div>
                                            <div className="text-right" data-oid="ld_ak2_">
                                                <h4
                                                    className="font-medium text-gray-800 mb-1"
                                                    data-oid=".c-cj53"
                                                >
                                                    وقت الاستجابة
                                                </h4>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="izdy5el"
                                                >
                                                    {selectedConsultant.responseTime}
                                                </p>
                                            </div>
                                        </div>

                                        <div data-oid="g61gqi8">
                                            <h4
                                                className="font-medium text-gray-800 mb-2 text-right"
                                                data-oid=":n27s10"
                                            >
                                                المؤهلات العلمية
                                            </h4>
                                            <p
                                                className="text-sm text-gray-600 text-right"
                                                data-oid="pao:hhd"
                                            >
                                                {selectedConsultant.education}
                                            </p>
                                        </div>

                                        <div data-oid="rztyuv9">
                                            <h4
                                                className="font-medium text-gray-800 mb-2 text-right"
                                                data-oid="nll9hgz"
                                            >
                                                اللغات
                                            </h4>
                                            <div
                                                className="flex gap-2 justify-end"
                                                data-oid="_r.ivs:"
                                            >
                                                {selectedConsultant.languages.map((lang, index) => (
                                                    <span
                                                        key={index}
                                                        className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs"
                                                        data-oid="0jro97t"
                                                    >
                                                        {lang}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div data-oid="4osg3g_">
                                            <h4
                                                className="font-medium text-gray-800 mb-2 text-right"
                                                data-oid="jby7q60"
                                            >
                                                الأوقات المتاحة اليوم
                                            </h4>
                                            <div
                                                className="flex flex-wrap gap-2 justify-end"
                                                data-oid="0ja036v"
                                            >
                                                {selectedConsultant.availableSlots.map(
                                                    (slot, index) => (
                                                        <span
                                                            key={index}
                                                            className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
                                                            data-oid="004vbri"
                                                        >
                                                            {slot}
                                                        </span>
                                                    ),
                                                )}
                                            </div>
                                        </div>

                                        <div className="border-t pt-4" data-oid="7irqe9a">
                                            <div
                                                className="flex items-center justify-between mb-4"
                                                data-oid="lpmjkfz"
                                            >
                                                <button
                                                    onClick={() =>
                                                        handleBookConsultant(selectedConsultant)
                                                    }
                                                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold"
                                                    data-oid="g_6in9s"
                                                >
                                                    احجز الآن
                                                </button>
                                                <div className="text-right" data-oid="8fb1lbd">
                                                    <div
                                                        className="text-2xl font-bold text-blue-600"
                                                        data-oid="qj8ky4a"
                                                    >
                                                        {selectedConsultant.price} ريال
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="rz63ieb"
                                                    >
                                                        للجلسة الواحدة
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            /* Consultants Grid */
                            <div className="p-4 space-y-3" data-oid="hi5l1yx">
                                {filteredAndSortedConsultants.length === 0 ? (
                                    <div className="text-center py-8" data-oid="nu0y0c_">
                                        <div
                                            className="text-gray-400 text-4xl mb-2"
                                            data-oid="i6d30o3"
                                        >
                                            🔍
                                        </div>
                                        <p className="text-gray-500" data-oid="kgg2-we">
                                            لا توجد نتائج مطابقة للبحث
                                        </p>
                                    </div>
                                ) : (
                                    filteredAndSortedConsultants.map((consultant) => (
                                        <div
                                            key={consultant.id}
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
                                            onClick={() => setSelectedConsultant(consultant)}
                                            data-oid="uqhyx38"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-3"
                                                data-oid="a4w-3dj"
                                            >
                                                <div
                                                    className="flex items-center gap-3"
                                                    data-oid="i8bo-w8"
                                                >
                                                    <div className="relative" data-oid="7b2o_4k">
                                                        <div
                                                            className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                                            data-oid="mtf2:ec"
                                                        >
                                                            {consultant.avatar}
                                                        </div>
                                                        <div
                                                            className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${consultant.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                                            data-oid="35ev9vq"
                                                        ></div>
                                                    </div>
                                                    <div className="text-right" data-oid="qm:t5:z">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid="_2n.hx."
                                                        >
                                                            {consultant.name}
                                                        </h3>
                                                        <p
                                                            className="text-sm text-blue-600 font-medium"
                                                            data-oid="-01mz3w"
                                                        >
                                                            {consultant.specialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block"
                                                            data-oid="subspecialty-tag"
                                                        >
                                                            {consultant.subspecialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-400 mt-1"
                                                            data-oid="d:kqoni"
                                                        >
                                                            {consultant.experience}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right" data-oid="p2:ekj4">
                                                    <div
                                                        className="flex items-center gap-1 mb-1"
                                                        data-oid=".bm3xvv"
                                                    >
                                                        <span
                                                            className="text-xs text-gray-500"
                                                            data-oid="7775dlp"
                                                        >
                                                            ({consultant.reviews})
                                                        </span>
                                                        <span
                                                            className="text-yellow-500"
                                                            data-oid="sjr3tw2"
                                                        >
                                                            ⭐
                                                        </span>
                                                        <span
                                                            className="text-sm text-gray-600"
                                                            data-oid="ytgh:ju"
                                                        >
                                                            {consultant.rating}
                                                        </span>
                                                    </div>
                                                    <div
                                                        className="text-lg font-bold text-blue-600"
                                                        data-oid="y8_nyky"
                                                    >
                                                        {consultant.price} ريال
                                                    </div>
                                                    <div
                                                        className="text-xs text-gray-500"
                                                        data-oid="s6.m5e7"
                                                    >
                                                        يرد خلال {consultant.responseTime}
                                                    </div>
                                                </div>
                                            </div>

                                            <p
                                                className="text-sm text-gray-600 text-right mb-3 line-clamp-2"
                                                data-oid="g_.p.xs"
                                            >
                                                {consultant.description}
                                            </p>

                                            <div
                                                className="flex items-center justify-between"
                                                data-oid="77ca1np"
                                            >
                                                <div className="flex gap-2" data-oid="hpg5abu">
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            window.location.href =
                                                                '/consultant-profile';
                                                        }}
                                                        className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm hover:bg-gray-200"
                                                        data-oid="x1b92zr"
                                                    >
                                                        الملف الشخصي
                                                    </button>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleBookConsultant(consultant);
                                                        }}
                                                        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
                                                        data-oid="yea4lne"
                                                    >
                                                        احجز الآن
                                                    </button>
                                                </div>
                                                <div className="flex gap-1" data-oid="57x1id5">
                                                    {consultant.languages
                                                        .slice(0, 2)
                                                        .map((lang, index) => (
                                                            <span
                                                                key={index}
                                                                className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs"
                                                                data-oid="b5bz4i8"
                                                            >
                                                                {lang}
                                                            </span>
                                                        ))}
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
