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
            data-oid="7yb4l3-"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid=".i31uqr"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="p0.f1i0"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="rlzn1.-"
                    >
                        <span data-oid="6sv_24u">9:41</span>
                        <div className="flex gap-1" data-oid="3m.dfuy">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="lx13:rt"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="5qf8fza"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="906ay:9"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid=":e9cula"
                    >
                        <div className="flex items-center justify-between" data-oid="uxp1l_i">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="236wqdw"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="n5gl6d7"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="3s7vm-i"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="10zyu4.">
                                المستشارون
                            </h1>
                            <div className="w-6" data-oid="t4lz_rn"></div>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="ytn27qo">
                            اختر من بين {consultants.length} مستشار متخصص
                        </p>
                    </div>

                    {/* Search and Filters */}
                    <div className="p-4 bg-white border-b border-gray-200" data-oid="epo1zsi">
                        {/* Search Bar */}
                        <div className="relative mb-3" data-oid="l20se9e">
                            <input
                                type="text"
                                placeholder="ابحث عن مستشار..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full p-2 pr-8 border border-gray-200 rounded-lg bg-gray-50 text-right text-sm"
                                data-oid="vj4r3fr"
                            />

                            <svg
                                className="w-4 h-4 absolute right-2.5 top-2.5 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                data-oid="mue0.vb"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    data-oid="lxvmn6-"
                                />
                            </svg>
                        </div>

                        {/* Filters Row */}
                        <div className="space-y-2 mb-3" data-oid="421z:ac">
                            <div className="flex gap-2" data-oid=":mlh6v:">
                                <select
                                    value={selectedSpecialty}
                                    onChange={(e) => handleSpecialtyChange(e.target.value)}
                                    className="flex-1 p-2 border border-gray-200 rounded-lg text-sm text-right"
                                    data-oid="jislf4y"
                                >
                                    {specialties.map((specialty) => (
                                        <option
                                            key={specialty}
                                            value={specialty}
                                            data-oid="zjhan:1"
                                        >
                                            {specialty}
                                        </option>
                                    ))}
                                </select>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="flex-1 p-2 border border-gray-200 rounded-lg text-sm text-right"
                                    data-oid="8d4hhjx"
                                >
                                    {sortOptions.map((option) => (
                                        <option
                                            key={option.value}
                                            value={option.value}
                                            data-oid="uzoc_07"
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
                                    data-oid="5n_42-y"
                                >
                                    {availableSubspecialties.map((subspecialty) => (
                                        <option
                                            key={subspecialty}
                                            value={subspecialty}
                                            data-oid="cz4hmuw"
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
                            data-oid="f1c6r.f"
                        >
                            <span data-oid="sj2yp3v">المتاحون الآن فقط</span>
                            <input
                                type="checkbox"
                                checked={showOnlineOnly}
                                onChange={(e) => setShowOnlineOnly(e.target.checked)}
                                className="text-blue-600"
                                data-oid="m3wl3pc"
                            />
                        </label>
                    </div>

                    {/* Consultants List */}
                    <div className="flex-1 overflow-y-auto" data-oid="ffsgmmr">
                        {selectedConsultant ? (
                            /* Consultant Detail View */
                            <div className="p-4" data-oid="of:kypc">
                                <button
                                    onClick={() => setSelectedConsultant(null)}
                                    className="flex items-center gap-2 text-blue-600 mb-4"
                                    data-oid="rmf:86s"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        data-oid="_zf_e82"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M15 19l-7-7 7-7"
                                            data-oid="82v0xpn"
                                        />
                                    </svg>
                                    <span className="text-sm" data-oid="0chpak0">
                                        رجوع للقائمة
                                    </span>
                                </button>

                                <div
                                    className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-4"
                                    data-oid="3u7.3a_"
                                >
                                    <div
                                        className="flex items-center gap-3 mb-4"
                                        data-oid="k.pw6mk"
                                    >
                                        <div
                                            className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold"
                                            data-oid="gl0wt2v"
                                        >
                                            {selectedConsultant.avatar}
                                        </div>
                                        <div className="flex-1 text-right" data-oid="s9e.qi.">
                                            <h2
                                                className="text-xl font-bold text-gray-800"
                                                data-oid="u4:z_-3"
                                            >
                                                {selectedConsultant.name}
                                            </h2>
                                            <p
                                                className="text-blue-600 font-medium"
                                                data-oid=":2u:ev9"
                                            >
                                                {selectedConsultant.specialty}
                                            </p>
                                            <p
                                                className="text-sm text-gray-600 bg-blue-50 px-2 py-1 rounded-full inline-block"
                                                data-oid="_hxj594"
                                            >
                                                {selectedConsultant.subspecialty}
                                            </p>
                                            <div
                                                className="flex items-center justify-end gap-2 mt-1"
                                                data-oid="w39d7.1"
                                            >
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid="_qj0r:o"
                                                >
                                                    ({selectedConsultant.reviews} تقييم)
                                                </span>
                                                <span
                                                    className="text-yellow-500"
                                                    data-oid="edchzfp"
                                                >
                                                    ⭐
                                                </span>
                                                <span className="font-medium" data-oid="if_ylcu">
                                                    {selectedConsultant.rating}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="text-center" data-oid="b4vnwti">
                                            <div
                                                className={`w-3 h-3 rounded-full mb-1 ${selectedConsultant.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                                data-oid="x.5797."
                                            ></div>
                                            <span
                                                className="text-xs text-gray-500"
                                                data-oid="rg-ttel"
                                            >
                                                {selectedConsultant.isOnline ? 'متاح' : 'غير متاح'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="space-y-4" data-oid="s6pa2uh">
                                        <div data-oid="ys_q:or">
                                            <h3
                                                className="font-bold text-gray-800 mb-2 text-right"
                                                data-oid="ox_va2x"
                                            >
                                                نبذة عن المستشار
                                            </h3>
                                            <p
                                                className="text-gray-600 text-sm text-right leading-relaxed"
                                                data-oid="s-u5j.p"
                                            >
                                                {selectedConsultant.description}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4" data-oid="3xh2cdc">
                                            <div className="text-right" data-oid="sl75h5_">
                                                <h4
                                                    className="font-medium text-gray-800 mb-1"
                                                    data-oid="7nklml8"
                                                >
                                                    الخبرة
                                                </h4>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="8bafuo9"
                                                >
                                                    {selectedConsultant.experience}
                                                </p>
                                            </div>
                                            <div className="text-right" data-oid="v1l:y.v">
                                                <h4
                                                    className="font-medium text-gray-800 mb-1"
                                                    data-oid=".evgcam"
                                                >
                                                    وقت الاستجابة
                                                </h4>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="4d:cl80"
                                                >
                                                    {selectedConsultant.responseTime}
                                                </p>
                                            </div>
                                        </div>

                                        <div data-oid="3tz3sb3">
                                            <h4
                                                className="font-medium text-gray-800 mb-2 text-right"
                                                data-oid="a3n7h.p"
                                            >
                                                المؤهلات العلمية
                                            </h4>
                                            <p
                                                className="text-sm text-gray-600 text-right"
                                                data-oid="w2x_sdc"
                                            >
                                                {selectedConsultant.education}
                                            </p>
                                        </div>

                                        <div data-oid="3s:z676">
                                            <h4
                                                className="font-medium text-gray-800 mb-2 text-right"
                                                data-oid=":te825-"
                                            >
                                                اللغات
                                            </h4>
                                            <div
                                                className="flex gap-2 justify-end"
                                                data-oid="qwebz4e"
                                            >
                                                {selectedConsultant.languages.map((lang, index) => (
                                                    <span
                                                        key={index}
                                                        className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs"
                                                        data-oid="3jcx-db"
                                                    >
                                                        {lang}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div data-oid="0q0xq1.">
                                            <h4
                                                className="font-medium text-gray-800 mb-2 text-right"
                                                data-oid="atfw18u"
                                            >
                                                الأوقات المتاحة اليوم
                                            </h4>
                                            <div
                                                className="flex flex-wrap gap-2 justify-end"
                                                data-oid="bux:pvg"
                                            >
                                                {selectedConsultant.availableSlots.map(
                                                    (slot, index) => (
                                                        <span
                                                            key={index}
                                                            className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
                                                            data-oid="mx02ygt"
                                                        >
                                                            {slot}
                                                        </span>
                                                    ),
                                                )}
                                            </div>
                                        </div>

                                        <div className="border-t pt-4" data-oid="r_.zhf5">
                                            <div
                                                className="flex items-center justify-between mb-4"
                                                data-oid="5ssj20i"
                                            >
                                                <button
                                                    onClick={() =>
                                                        handleBookConsultant(selectedConsultant)
                                                    }
                                                    className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
                                                    data-oid="l-68b6m"
                                                >
                                                    احجز الآن
                                                </button>
                                                <div className="text-right" data-oid="eot:.2-">
                                                    <div
                                                        className="text-2xl font-bold text-blue-600"
                                                        data-oid="xvlda6x"
                                                    >
                                                        {selectedConsultant.price} ريال
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="x-udcd0"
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
                            <div className="p-4 space-y-3" data-oid="faw9::p">
                                {filteredAndSortedConsultants.length === 0 ? (
                                    <div className="text-center py-8" data-oid="vn5m2.r">
                                        <div
                                            className="text-gray-400 text-4xl mb-2"
                                            data-oid="h.j8iv8"
                                        >
                                            🔍
                                        </div>
                                        <p className="text-gray-500" data-oid="g08ygli">
                                            لا توجد نتائج مطابقة للبحث
                                        </p>
                                    </div>
                                ) : (
                                    filteredAndSortedConsultants.map((consultant) => (
                                        <div
                                            key={consultant.id}
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
                                            onClick={() => setSelectedConsultant(consultant)}
                                            data-oid="10o9yyr"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-3"
                                                data-oid="uw5shq1"
                                            >
                                                <div
                                                    className="flex items-center gap-3"
                                                    data-oid="-k7z1pv"
                                                >
                                                    <div className="relative" data-oid="au5ks-l">
                                                        <div
                                                            className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                                            data-oid="82t9et3"
                                                        >
                                                            {consultant.avatar}
                                                        </div>
                                                        <div
                                                            className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${consultant.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                                            data-oid="xfp.n__"
                                                        ></div>
                                                    </div>
                                                    <div className="text-right" data-oid="v7.of8p">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid="c1sf1i-"
                                                        >
                                                            {consultant.name}
                                                        </h3>
                                                        <p
                                                            className="text-sm text-blue-600 font-medium"
                                                            data-oid="12ra86u"
                                                        >
                                                            {consultant.specialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block"
                                                            data-oid="dbzln6n"
                                                        >
                                                            {consultant.subspecialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-400 mt-1"
                                                            data-oid=":h1nhgr"
                                                        >
                                                            {consultant.experience}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right" data-oid="p7ww6nr">
                                                    <div
                                                        className="flex items-center gap-1 mb-1"
                                                        data-oid="2z-giie"
                                                    >
                                                        <span
                                                            className="text-xs text-gray-500"
                                                            data-oid="cixvacs"
                                                        >
                                                            ({consultant.reviews})
                                                        </span>
                                                        <span
                                                            className="text-yellow-500"
                                                            data-oid="_2g52jq"
                                                        >
                                                            ⭐
                                                        </span>
                                                        <span
                                                            className="text-sm text-gray-600"
                                                            data-oid="h6wqjk:"
                                                        >
                                                            {consultant.rating}
                                                        </span>
                                                    </div>
                                                    <div
                                                        className="text-lg font-bold text-blue-600"
                                                        data-oid="dsy:k9p"
                                                    >
                                                        {consultant.price} ريال
                                                    </div>
                                                    <div
                                                        className="text-xs text-gray-500"
                                                        data-oid="g6xuhqu"
                                                    >
                                                        يرد خلال {consultant.responseTime}
                                                    </div>
                                                </div>
                                            </div>

                                            <p
                                                className="text-sm text-gray-600 text-right mb-3 line-clamp-2"
                                                data-oid="35tch1x"
                                            >
                                                {consultant.description}
                                            </p>

                                            <div
                                                className="flex items-center justify-between"
                                                data-oid="sl1bs9e"
                                            >
                                                <div className="flex gap-2" data-oid="di6.yjc">
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            window.location.href =
                                                                '/consultant-profile';
                                                        }}
                                                        className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm hover:bg-gray-200"
                                                        data-oid="v3cldjr"
                                                    >
                                                        الملف الشخصي
                                                    </button>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleBookConsultant(consultant);
                                                        }}
                                                        className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-sm hover:shadow-md"
                                                        data-oid="25nv_3y"
                                                    >
                                                        احجز الآن
                                                    </button>
                                                </div>
                                                <div className="flex gap-1" data-oid="zuggeg8">
                                                    {consultant.languages
                                                        .slice(0, 2)
                                                        .map((lang, index) => (
                                                            <span
                                                                key={index}
                                                                className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs"
                                                                data-oid="iql0-kh"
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
