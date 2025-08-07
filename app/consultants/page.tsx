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
            data-oid="m51fca_"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="y:04gb4"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="ctz1npx"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="-.b_8m7"
                    >
                        <span data-oid="2--.2pp">9:41</span>
                        <div className="flex gap-1" data-oid="1gaio_q">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="s7s1f5t"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid=":bpkohp"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="7l.96_e"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="ntat1o9"
                    >
                        <div className="flex items-center justify-between" data-oid="_o45opt">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="tmcek-j"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="kut47ks"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="uth-gmj"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="k-87:cs">
                                المستشارون
                            </h1>
                            <div className="w-6" data-oid="yjl:k60"></div>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid=":jfi431">
                            اختر من بين {consultants.length} مستشار متخصص
                        </p>
                    </div>

                    {/* Search and Filters */}
                    <div className="p-4 bg-white border-b border-gray-200" data-oid="izr:3ej">
                        {/* Search Bar */}
                        <div className="relative mb-3" data-oid="3wsl-o8">
                            <input
                                type="text"
                                placeholder="ابحث عن مستشار..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full p-2 pr-8 border border-gray-200 rounded-lg bg-gray-50 text-right text-sm"
                                data-oid="d:lqnq-"
                            />

                            <svg
                                className="w-4 h-4 absolute right-2.5 top-2.5 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                data-oid="4xorpfm"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    data-oid="xya02.d"
                                />
                            </svg>
                        </div>

                        {/* Filters Row */}
                        <div className="space-y-2 mb-3" data-oid="1_0hskp">
                            <div className="flex gap-2" data-oid="8lil85h">
                                <select
                                    value={selectedSpecialty}
                                    onChange={(e) => handleSpecialtyChange(e.target.value)}
                                    className="flex-1 p-2 border border-gray-200 rounded-lg text-sm text-right"
                                    data-oid="-8a5igk"
                                >
                                    {specialties.map((specialty) => (
                                        <option
                                            key={specialty}
                                            value={specialty}
                                            data-oid="8tec3xu"
                                        >
                                            {specialty}
                                        </option>
                                    ))}
                                </select>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="flex-1 p-2 border border-gray-200 rounded-lg text-sm text-right"
                                    data-oid="ti:dp8f"
                                >
                                    {sortOptions.map((option) => (
                                        <option
                                            key={option.value}
                                            value={option.value}
                                            data-oid="-blt8te"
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
                                    data-oid="7tpmug5"
                                >
                                    {availableSubspecialties.map((subspecialty) => (
                                        <option
                                            key={subspecialty}
                                            value={subspecialty}
                                            data-oid="7c68o:a"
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
                            data-oid="sgiq1l8"
                        >
                            <span data-oid="2defd98">المتاحون الآن فقط</span>
                            <input
                                type="checkbox"
                                checked={showOnlineOnly}
                                onChange={(e) => setShowOnlineOnly(e.target.checked)}
                                className="text-blue-600"
                                data-oid="05zyhze"
                            />
                        </label>
                    </div>

                    {/* Consultants List */}
                    <div className="flex-1 overflow-y-auto" data-oid="8wst2kq">
                        {selectedConsultant ? (
                            /* Consultant Detail View */
                            <div className="p-4" data-oid="4tpm-e8">
                                <button
                                    onClick={() => setSelectedConsultant(null)}
                                    className="flex items-center gap-2 text-blue-600 mb-4"
                                    data-oid="536hxc4"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        data-oid="zlq1ym5"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M15 19l-7-7 7-7"
                                            data-oid="vfm4n6c"
                                        />
                                    </svg>
                                    <span className="text-sm" data-oid="x--jf5q">
                                        رجوع للقائمة
                                    </span>
                                </button>

                                <div
                                    className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-4"
                                    data-oid="lxv97-9"
                                >
                                    <div
                                        className="flex items-center gap-3 mb-4"
                                        data-oid="l9cropm"
                                    >
                                        <div
                                            className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold"
                                            data-oid="a32o.pc"
                                        >
                                            {selectedConsultant.avatar}
                                        </div>
                                        <div className="flex-1 text-right" data-oid="hq97phx">
                                            <h2
                                                className="text-xl font-bold text-gray-800"
                                                data-oid="gc8mz1b"
                                            >
                                                {selectedConsultant.name}
                                            </h2>
                                            <p
                                                className="text-blue-600 font-medium"
                                                data-oid="zpboyya"
                                            >
                                                {selectedConsultant.specialty}
                                            </p>
                                            <p
                                                className="text-sm text-gray-600 bg-blue-50 px-2 py-1 rounded-full inline-block"
                                                data-oid="ci6j-i9"
                                            >
                                                {selectedConsultant.subspecialty}
                                            </p>
                                            <div
                                                className="flex items-center justify-end gap-2 mt-1"
                                                data-oid="c0m071y"
                                            >
                                                <span
                                                    className="text-sm text-gray-500"
                                                    data-oid="7.efiyv"
                                                >
                                                    ({selectedConsultant.reviews} تقييم)
                                                </span>
                                                <span
                                                    className="text-yellow-500"
                                                    data-oid="is6w0tu"
                                                >
                                                    ⭐
                                                </span>
                                                <span className="font-medium" data-oid=".8w_l-4">
                                                    {selectedConsultant.rating}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="text-center" data-oid="41k53_s">
                                            <div
                                                className={`w-3 h-3 rounded-full mb-1 ${selectedConsultant.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                                data-oid="7d8rned"
                                            ></div>
                                            <span
                                                className="text-xs text-gray-500"
                                                data-oid="y_cd2.x"
                                            >
                                                {selectedConsultant.isOnline ? 'متاح' : 'غير متاح'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="space-y-4" data-oid="f2eoluj">
                                        <div data-oid="l2rjc:a">
                                            <h3
                                                className="font-bold text-gray-800 mb-2 text-right"
                                                data-oid="cxy0s5p"
                                            >
                                                نبذة عن المستشار
                                            </h3>
                                            <p
                                                className="text-gray-600 text-sm text-right leading-relaxed"
                                                data-oid="91ou1e_"
                                            >
                                                {selectedConsultant.description}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4" data-oid="8n1r:ss">
                                            <div className="text-right" data-oid="mjdrr3x">
                                                <h4
                                                    className="font-medium text-gray-800 mb-1"
                                                    data-oid="x:ox9-d"
                                                >
                                                    الخبرة
                                                </h4>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="zwrxjmk"
                                                >
                                                    {selectedConsultant.experience}
                                                </p>
                                            </div>
                                            <div className="text-right" data-oid="qcm8thx">
                                                <h4
                                                    className="font-medium text-gray-800 mb-1"
                                                    data-oid="--q1:-h"
                                                >
                                                    وقت الاستجابة
                                                </h4>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="nh2iyzw"
                                                >
                                                    {selectedConsultant.responseTime}
                                                </p>
                                            </div>
                                        </div>

                                        <div data-oid="otiw-yd">
                                            <h4
                                                className="font-medium text-gray-800 mb-2 text-right"
                                                data-oid="d:ok1-_"
                                            >
                                                المؤهلات العلمية
                                            </h4>
                                            <p
                                                className="text-sm text-gray-600 text-right"
                                                data-oid=":e94-kz"
                                            >
                                                {selectedConsultant.education}
                                            </p>
                                        </div>

                                        <div data-oid="h5yd2iq">
                                            <h4
                                                className="font-medium text-gray-800 mb-2 text-right"
                                                data-oid="7-io9ly"
                                            >
                                                اللغات
                                            </h4>
                                            <div
                                                className="flex gap-2 justify-end"
                                                data-oid="q2bhahu"
                                            >
                                                {selectedConsultant.languages.map((lang, index) => (
                                                    <span
                                                        key={index}
                                                        className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs"
                                                        data-oid="8er2zei"
                                                    >
                                                        {lang}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div data-oid="o.oymod">
                                            <h4
                                                className="font-medium text-gray-800 mb-2 text-right"
                                                data-oid="82dp_jj"
                                            >
                                                الأوقات المتاحة اليوم
                                            </h4>
                                            <div
                                                className="flex flex-wrap gap-2 justify-end"
                                                data-oid="wfnwbiw"
                                            >
                                                {selectedConsultant.availableSlots.map(
                                                    (slot, index) => (
                                                        <span
                                                            key={index}
                                                            className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
                                                            data-oid="tf9wips"
                                                        >
                                                            {slot}
                                                        </span>
                                                    ),
                                                )}
                                            </div>
                                        </div>

                                        <div className="border-t pt-4" data-oid="a.7mzzv">
                                            <div
                                                className="flex items-center justify-between mb-4"
                                                data-oid="-ryw85c"
                                            >
                                                <button
                                                    onClick={() =>
                                                        handleBookConsultant(selectedConsultant)
                                                    }
                                                    className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
                                                    data-oid="bbphv.f"
                                                >
                                                    احجز الآن
                                                </button>
                                                <div className="text-right" data-oid="s0rcw1b">
                                                    <div
                                                        className="text-2xl font-bold text-blue-600"
                                                        data-oid="2:x82lf"
                                                    >
                                                        {selectedConsultant.price} ريال
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="g1cvb19"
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
                            <div className="p-4 space-y-3" data-oid="l95-pw7">
                                {filteredAndSortedConsultants.length === 0 ? (
                                    <div className="text-center py-8" data-oid="ipn6m3y">
                                        <div
                                            className="text-gray-400 text-4xl mb-2"
                                            data-oid="ymcy68p"
                                        >
                                            🔍
                                        </div>
                                        <p className="text-gray-500" data-oid="mup8_rw">
                                            لا توجد نتائج مطابقة للبحث
                                        </p>
                                    </div>
                                ) : (
                                    filteredAndSortedConsultants.map((consultant) => (
                                        <div
                                            key={consultant.id}
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
                                            onClick={() => setSelectedConsultant(consultant)}
                                            data-oid="yesvl-1"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-3"
                                                data-oid="5rgeo:h"
                                            >
                                                <div
                                                    className="flex items-center gap-3"
                                                    data-oid="spfr3h0"
                                                >
                                                    <div className="relative" data-oid="6i820f7">
                                                        <div
                                                            className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                                            data-oid="_oqc57n"
                                                        >
                                                            {consultant.avatar}
                                                        </div>
                                                        <div
                                                            className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${consultant.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                                            data-oid="-o_0n7n"
                                                        ></div>
                                                    </div>
                                                    <div className="text-right" data-oid="vabyx2z">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid=":4x7rgm"
                                                        >
                                                            {consultant.name}
                                                        </h3>
                                                        <p
                                                            className="text-sm text-blue-600 font-medium"
                                                            data-oid="4-:7v7n"
                                                        >
                                                            {consultant.specialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block"
                                                            data-oid="ljg2.f2"
                                                        >
                                                            {consultant.subspecialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-400 mt-1"
                                                            data-oid="ei09vum"
                                                        >
                                                            {consultant.experience}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right" data-oid="poky4ob">
                                                    <div
                                                        className="flex items-center gap-1 mb-1"
                                                        data-oid="llxro2c"
                                                    >
                                                        <span
                                                            className="text-xs text-gray-500"
                                                            data-oid="b6mclf9"
                                                        >
                                                            ({consultant.reviews})
                                                        </span>
                                                        <span
                                                            className="text-yellow-500"
                                                            data-oid="xfptsbh"
                                                        >
                                                            ⭐
                                                        </span>
                                                        <span
                                                            className="text-sm text-gray-600"
                                                            data-oid="na3o3gu"
                                                        >
                                                            {consultant.rating}
                                                        </span>
                                                    </div>
                                                    <div
                                                        className="text-lg font-bold text-blue-600"
                                                        data-oid="pbdxtul"
                                                    >
                                                        {consultant.price} ريال
                                                    </div>
                                                    <div
                                                        className="text-xs text-gray-500"
                                                        data-oid="-m_8lhc"
                                                    >
                                                        يرد خلال {consultant.responseTime}
                                                    </div>
                                                </div>
                                            </div>

                                            <p
                                                className="text-sm text-gray-600 text-right mb-3 line-clamp-2"
                                                data-oid="pols_cn"
                                            >
                                                {consultant.description}
                                            </p>

                                            <div
                                                className="flex items-center justify-between"
                                                data-oid="ukimh_g"
                                            >
                                                <div className="flex gap-2" data-oid="h6oc-iq">
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            window.location.href =
                                                                '/consultant-profile';
                                                        }}
                                                        className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm hover:bg-gray-200"
                                                        data-oid=".r5xw:r"
                                                    >
                                                        الملف الشخصي
                                                    </button>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleBookConsultant(consultant);
                                                        }}
                                                        className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-sm hover:shadow-md"
                                                        data-oid="evqy-c9"
                                                    >
                                                        احجز الآن
                                                    </button>
                                                </div>
                                                <div className="flex gap-1" data-oid=".r-_6ni">
                                                    {consultant.languages
                                                        .slice(0, 2)
                                                        .map((lang, index) => (
                                                            <span
                                                                key={index}
                                                                className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs"
                                                                data-oid="m-bc4ww"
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
