'use client';

import { useState } from 'react';

interface FAQItem {
    id: number;
    question: string;
    answer: string;
    category: 'booking' | 'payment' | 'technical' | 'general';
}

const faqItems: FAQItem[] = [
    {
        id: 1,
        question: 'كيف يمكنني حجز استشارة؟',
        answer: 'يمكنك حجز استشارة من خلال تصفح قائمة المستشارين، اختيار المستشار المناسب، تحديد التاريخ والوقت المناسب، ثم إتمام عملية الدفع.',
        category: 'booking',
    },
    {
        id: 2,
        question: 'ما هي طرق الدفع المتاحة؟',
        answer: 'نقبل جميع البطاقات الائتمانية (فيزا، ماستركارد، مدى) بالإضافة إلى Apple Pay و STC Pay والتحويل البنكي.',
        category: 'payment',
    },
    {
        id: 3,
        question: 'هل يمكنني إلغاء أو تعديل موعد الاستشارة؟',
        answer: 'يمكنك إلغاء أو تعديل موعد الاستشارة حتى 24 ساعة قبل الموعد المحدد. بعد ذلك، قد تطبق رسوم إلغاء بنسبة 50% من قيمة الاستشارة.',
        category: 'booking',
    },
    {
        id: 4,
        question: 'كيف تتم الاستشارة الصوتية؟',
        answer: 'ستتلقى إشعاراً قبل موعد الاستشارة بـ 15 دقيقة. يمكنك الدخول إلى التطبيق والضغط على "بدء المكالمة" في الوقت المحدد. تأكد من وجود اتصال إنترنت مستقر.',
        category: 'technical',
    },
    {
        id: 5,
        question: 'هل معلوماتي الشخصية آمنة؟',
        answer: 'نعم، نحن نستخدم أحدث تقنيات التشفير لحماية معلوماتك الشخصية ولا نشاركها مع أي طرف ثالث. جميع المحادثات محمية بتشفير من طرف إلى طرف.',
        category: 'general',
    },
    {
        id: 6,
        question: 'كيف يمكنني استرداد المبلغ؟',
        answer: 'يمكنك طلب استرداد المبلغ خلال 7 أيام من تاريخ الاستشارة إذا لم تكن راضياً عن الخدمة. سيتم مراجعة الطلب خلال 3-5 أيام عمل.',
        category: 'payment',
    },
    {
        id: 7,
        question: 'ما هي مدة الاستشارة الواحدة؟',
        answer: 'مدة الاستشارة الواحدة تتراوح بين 30-60 دقيقة حسب نوع الاستشارة والمستشار. يمكنك رؤية المدة المحددة عند الحجز.',
        category: 'booking',
    },
    {
        id: 8,
        question: 'هل يمكنني تقييم المستشار بعد الاستشارة؟',
        answer: 'نعم، يمكنك تقييم المستشار وكتابة مراجعة بعد انتهاء الاستشارة مباشرة. هذا يساعد المستشارين الآخرين على تحسين خدماتهم.',
        category: 'general',
    },
    {
        id: 9,
        question: 'ماذا لو انقطع الاتصال أثناء الاستشارة؟',
        answer: 'في حالة انقطاع الاتصال، سيتم إعادة الاتصال تلقائياً. إذا لم يتم حل المشكلة، تواصل مع الدعم الفني فوراً وسنقوم بتعويض الوقت المفقود.',
        category: 'technical',
    },
    {
        id: 10,
        question: 'هل يمكنني الحصول على تقرير بعد الاستشارة؟',
        answer: 'نعم، سيقوم المستشار بإرسال ملخص للاستشارة والتوصيات خلال 24 ساعة من انتهاء الجلسة إلى بريدك الإلكتروني.',
        category: 'general',
    },
    {
        id: 11,
        question: 'كيف أعرف أن المستشار مؤهل؟',
        answer: 'جميع المستشارين في منصتنا معتمدون ومرخصون. يمكنك رؤية مؤهلاتهم وخبراتهم وتقييمات العملاء السابقين في ملفهم الشخصي.',
        category: 'general',
    },
    {
        id: 12,
        question: 'هل يمكنني حجز أكثر من استشارة مع نفس المستشار؟',
        answer: 'نعم، يمكنك حجز جلسات متعددة مع نفس المستشار. كما يمكنك الاستفادة من خصومات الجلسات المتعددة.',
        category: 'booking',
    },
];

const supportOptions = [
    {
        id: 'chat',
        title: 'الدردشة المباشرة',
        description: 'تحدث مع فريق الدعم الآن',
        icon: '💬',
        available: true,
        hours: '24/7',
    },
    {
        id: 'email',
        title: 'البريد الإلكتروني',
        description: 'support@consultation-app.com',
        icon: '📧',
        available: true,
        hours: 'خلال 24 ساعة',
    },
    {
        id: 'phone',
        title: 'الهاتف',
        description: '+966 11 123 4567',
        icon: '📞',
        available: true,
        hours: '8 ص - 10 م',
    },
    {
        id: 'whatsapp',
        title: 'واتساب',
        description: 'تواصل معنا عبر واتساب',
        icon: '📱',
        available: true,
        hours: '24/7',
    },
];

const helpCategories = [
    {
        id: 'getting-started',
        title: 'البدء',
        description: 'تعلم كيفية استخدام التطبيق',
        icon: '🚀',
        articles: ['إنشاء حساب جديد', 'إعداد الملف الشخصي', 'البحث عن مستشار'],
    },
    {
        id: 'booking',
        title: 'الحجوزات',
        description: 'كل ما تحتاج معرفته عن الحجوزات',
        icon: '📅',
        articles: ['كيفية حجز استشارة', 'تعديل أو إلغاء الحجز', 'أنواع الاستشارات المتاحة'],
    },
    {
        id: 'payment',
        title: 'المدفوعات',
        description: 'معلومات حول الدفع والفواتير',
        icon: '💳',
        articles: ['طرق الدفع المقبولة', 'سياسة الاسترداد', 'فهم الفواتير'],
    },
    {
        id: 'technical',
        title: 'الدعم التقني',
        description: 'حل المشاكل التقنية',
        icon: '🔧',
        articles: ['مشاكل الاتصال', 'جودة الصوت', 'متطلبات النظام'],
    },
];

export default function HelpPage() {
    const [activeCategory, setActiveCategory] = useState<
        'all' | 'booking' | 'payment' | 'technical' | 'general'
    >('all');
    const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
    const [showContactForm, setShowContactForm] = useState(false);
    const [showHelpCategories, setShowHelpCategories] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
        priority: 'medium',
    });

    const categories = [
        { id: 'all', label: 'الكل', count: faqItems.length },
        {
            id: 'booking',
            label: 'الحجوزات',
            count: faqItems.filter((item) => item.category === 'booking').length,
        },
        {
            id: 'payment',
            label: 'المدفوعات',
            count: faqItems.filter((item) => item.category === 'payment').length,
        },
        {
            id: 'technical',
            label: 'تقني',
            count: faqItems.filter((item) => item.category === 'technical').length,
        },
        {
            id: 'general',
            label: 'عام',
            count: faqItems.filter((item) => item.category === 'general').length,
        },
    ];

    const filteredFAQs =
        activeCategory === 'all'
            ? faqItems
            : faqItems.filter((item) => item.category === activeCategory);

    const toggleFAQ = (id: number) => {
        setExpandedFAQ(expandedFAQ === id ? null : id);
    };

    const handleContactSubmit = () => {
        if (!contactForm.name || !contactForm.email || !contactForm.message) {
            alert('يرجى ملء جميع الحقول المطلوبة');
            return;
        }

        // Simulate API call
        setTimeout(() => {
            alert('تم إرسال رسالتك بنجاح. سنتواصل معك قريباً');
            setShowContactForm(false);
            setContactForm({ name: '', email: '', subject: '', message: '', priority: 'medium' });
        }, 1000);
    };

    const handleSupportOptionClick = (optionId: string) => {
        switch (optionId) {
            case 'chat':
                alert('سيتم توجيهك إلى الدردشة المباشرة...');
                break;
            case 'email':
                window.location.href = 'mailto:support@consultation-app.com';
                break;
            case 'phone':
                window.location.href = 'tel:+966111234567';
                break;
            case 'whatsapp':
                window.open('https://wa.me/966111234567', '_blank');
                break;
        }
    };

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="v0m9-2s"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="g_ddt5o"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="z.e_dg."
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="73kclr1"
                    >
                        <span data-oid="43lrmvr">9:41</span>
                        <div className="flex gap-1" data-oid="7tf9q:t">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="qvo-7xt"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="rjkk8ut"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="tdk_ci_"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="hgxkgru"
                    >
                        <div className="flex items-center justify-between" data-oid="i440b6a">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="x5aipnr"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="ler7dzc"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="hak:fw9"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="4v-oj:3">
                                المساعدة والدعم
                            </h1>
                            <button
                                onClick={() => setShowHelpCategories(!showHelpCategories)}
                                className="text-white"
                                data-oid="nbarz6b"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="7yqumlc"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                        data-oid="ki.bee5"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="2jqec_v">
                            نحن هنا لمساعدتك 24/7
                        </p>

                        {/* Search Bar */}
                        <div className="mt-4" data-oid="d5f.doa">
                            <div className="relative" data-oid="dpzpiej">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="ابحث في الأسئلة الشائعة..."
                                    className="w-full p-3 pr-10 rounded-xl text-gray-800 text-right"
                                    data-oid="b.i0u:_"
                                />

                                <svg
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="3xpv:f4"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                        data-oid="r.nje8u"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Quick Support Options */}
                    <div className="p-4 bg-white border-b border-gray-200" data-oid="mke89au">
                        <h2
                            className="text-lg font-bold text-gray-800 mb-3 text-right"
                            data-oid="5ibp9rk"
                        >
                            تواصل معنا
                        </h2>
                        <div className="grid grid-cols-2 gap-3" data-oid="tpp_wcl">
                            {supportOptions.map((option) => (
                                <button
                                    key={option.id}
                                    onClick={() => handleSupportOptionClick(option.id)}
                                    className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
                                    data-oid="iv1f-38"
                                >
                                    <div className="text-lg" data-oid="89o.wlk">
                                        {option.icon}
                                    </div>
                                    <div className="text-right flex-1" data-oid="m-a6dzw">
                                        <div
                                            className="text-sm font-medium text-gray-800"
                                            data-oid="5so9hl9"
                                        >
                                            {option.title}
                                        </div>
                                        <div className="text-xs text-gray-500" data-oid="m7mpk72">
                                            {option.hours}
                                        </div>
                                    </div>
                                    {option.available && (
                                        <div
                                            className="w-2 h-2 bg-green-500 rounded-full"
                                            data-oid="7k_djx:"
                                        ></div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Help Categories Modal */}
                    {showHelpCategories && (
                        <div
                            className="absolute inset-0 bg-white z-40 overflow-y-auto"
                            data-oid=".9y.wy_"
                        >
                            <div
                                className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                                data-oid="655hts-"
                            >
                                <div
                                    className="flex items-center justify-between"
                                    data-oid="via_q49"
                                >
                                    <button
                                        onClick={() => setShowHelpCategories(false)}
                                        className="text-white"
                                        data-oid="yvc5sv3"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="jrxc9kd"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 19l-7-7 7-7"
                                                data-oid="s24u4mq"
                                            />
                                        </svg>
                                    </button>
                                    <h2 className="text-xl font-bold" data-oid="og9f3og">
                                        مركز المساعدة
                                    </h2>
                                    <div data-oid="uqigyjl"></div>
                                </div>
                            </div>

                            <div className="p-4 space-y-4" data-oid="ag9.1xp">
                                {helpCategories.map((category) => (
                                    <div
                                        key={category.id}
                                        className="bg-white rounded-xl border border-gray-200 p-4"
                                        data-oid="3iia8vm"
                                    >
                                        <div
                                            className="flex items-center gap-3 mb-3"
                                            data-oid="_uz89z6"
                                        >
                                            <div className="text-2xl" data-oid="au2rvnb">
                                                {category.icon}
                                            </div>
                                            <div className="flex-1 text-right" data-oid="y55sjfy">
                                                <h3
                                                    className="font-bold text-gray-800"
                                                    data-oid="79apl77"
                                                >
                                                    {category.title}
                                                </h3>
                                                <p
                                                    className="text-sm text-gray-600"
                                                    data-oid="fs4zb3u"
                                                >
                                                    {category.description}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="space-y-2" data-oid="kmvzn6r">
                                            {category.articles.map((article, index) => (
                                                <button
                                                    key={index}
                                                    className="w-full text-right p-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                    data-oid="1zkwa-z"
                                                >
                                                    • {article}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* FAQ Categories */}
                    <div
                        className="flex overflow-x-auto bg-white border-b border-gray-200 px-4"
                        data-oid=".v0zu2_"
                    >
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id as any)}
                                className={`flex-shrink-0 py-3 px-4 text-sm font-medium border-b-2 ${
                                    activeCategory === category.id
                                        ? 'text-blue-600 border-blue-600'
                                        : 'text-gray-500 border-transparent'
                                }`}
                                data-oid="5mtc0xf"
                            >
                                {category.label} ({category.count})
                            </button>
                        ))}
                    </div>

                    {/* FAQ List */}
                    <div className="flex-1 overflow-y-auto" data-oid="zo1.3ek">
                        <div className="p-4 space-y-3" data-oid="ecj0zvi">
                            {filteredFAQs.map((faq) => (
                                <div
                                    key={faq.id}
                                    className="bg-white rounded-xl border border-gray-200 overflow-hidden"
                                    data-oid="pe9e1e9"
                                >
                                    <button
                                        onClick={() => toggleFAQ(faq.id)}
                                        className="w-full p-4 text-right hover:bg-gray-50 transition-colors"
                                        data-oid="r6_ju-5"
                                    >
                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="3wr2bvg"
                                        >
                                            <svg
                                                className={`w-5 h-5 text-gray-400 transform transition-transform ${
                                                    expandedFAQ === faq.id ? 'rotate-180' : ''
                                                }`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="hvfcgmk"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M19 9l-7 7-7-7"
                                                    data-oid="ld4od1b"
                                                />
                                            </svg>
                                            <h3
                                                className="font-medium text-gray-800 flex-1"
                                                data-oid="zz.20.."
                                            >
                                                {faq.question}
                                            </h3>
                                        </div>
                                    </button>
                                    {expandedFAQ === faq.id && (
                                        <div className="px-4 pb-4" data-oid="o5ivo8t">
                                            <div
                                                className="bg-blue-50 rounded-lg p-3 border-r-4 border-blue-500"
                                                data-oid="3qle0tz"
                                            >
                                                <p
                                                    className="text-sm text-gray-700 text-right leading-relaxed"
                                                    data-oid="1wh.69g"
                                                >
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Additional Help Section */}
                        <div
                            className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 border-t border-gray-200"
                            data-oid="tevxm1o"
                        >
                            <div className="text-center" data-oid="24h1:yl">
                                <div className="text-2xl mb-2" data-oid="t.isdwc">
                                    🤝
                                </div>
                                <h3 className="font-bold text-gray-800 mb-2" data-oid="atb31a0">
                                    لم تجد ما تبحث عنه؟
                                </h3>
                                <p className="text-sm text-gray-600 mb-4" data-oid="xnf1-i0">
                                    تواصل مع فريق الدعم للحصول على مساعدة شخصية
                                </p>
                                <button
                                    onClick={() => setShowContactForm(true)}
                                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold"
                                    data-oid="jy6s:p0"
                                >
                                    تواصل معنا
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form Modal */}
                    {showContactForm && (
                        <div
                            className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
                            data-oid="ayofbvf"
                        >
                            <div
                                className="bg-white rounded-xl p-6 w-full max-w-sm max-h-[80%] overflow-y-auto"
                                data-oid="ki-m_pv"
                            >
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid="3pp4yb4"
                                >
                                    <button
                                        onClick={() => setShowContactForm(false)}
                                        className="text-gray-500"
                                        data-oid="8oird8."
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid=".ian0mr"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M6 18L18 6M6 6l12 12"
                                                data-oid="uvn-mdj"
                                            />
                                        </svg>
                                    </button>
                                    <h2 className="text-lg font-bold" data-oid="hn2d6b_">
                                        تواصل معنا
                                    </h2>
                                </div>

                                <div className="space-y-4" data-oid="wo_ay0x">
                                    <div data-oid="zq3co3z">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="-m1spq3"
                                        >
                                            الاسم *
                                        </label>
                                        <input
                                            type="text"
                                            value={contactForm.name}
                                            onChange={(e) =>
                                                setContactForm({
                                                    ...contactForm,
                                                    name: e.target.value,
                                                })
                                            }
                                            className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                            placeholder="اسمك الكامل"
                                            data-oid="z8_g3im"
                                        />
                                    </div>

                                    <div data-oid="5uvga6b">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="3huplpd"
                                        >
                                            البريد الإلكتروني *
                                        </label>
                                        <input
                                            type="email"
                                            value={contactForm.email}
                                            onChange={(e) =>
                                                setContactForm({
                                                    ...contactForm,
                                                    email: e.target.value,
                                                })
                                            }
                                            className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                            placeholder="example@email.com"
                                            data-oid="1xy_955"
                                        />
                                    </div>

                                    <div data-oid="xh.wuis">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid=":5hf8et"
                                        >
                                            الموضوع
                                        </label>
                                        <input
                                            type="text"
                                            value={contactForm.subject}
                                            onChange={(e) =>
                                                setContactForm({
                                                    ...contactForm,
                                                    subject: e.target.value,
                                                })
                                            }
                                            className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                            placeholder="موضوع الرسالة"
                                            data-oid="1kpusa6"
                                        />
                                    </div>

                                    <div data-oid="cvmchaq">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="s6bttdc"
                                        >
                                            الأولوية
                                        </label>
                                        <select
                                            value={contactForm.priority}
                                            onChange={(e) =>
                                                setContactForm({
                                                    ...contactForm,
                                                    priority: e.target.value,
                                                })
                                            }
                                            className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                            data-oid="ooqvc7a"
                                        >
                                            <option value="low" data-oid="mfnfp7z">
                                                منخفضة
                                            </option>
                                            <option value="medium" data-oid="tz4yfxt">
                                                متوسطة
                                            </option>
                                            <option value="high" data-oid="98pn.2g">
                                                عالية
                                            </option>
                                            <option value="urgent" data-oid="o0p:lmr">
                                                عاجلة
                                            </option>
                                        </select>
                                    </div>

                                    <div data-oid=".ctpqi7">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="da3waph"
                                        >
                                            الرسالة *
                                        </label>
                                        <textarea
                                            value={contactForm.message}
                                            onChange={(e) =>
                                                setContactForm({
                                                    ...contactForm,
                                                    message: e.target.value,
                                                })
                                            }
                                            className="w-full p-3 border border-gray-300 rounded-xl text-right h-32 resize-none"
                                            placeholder="اكتب رسالتك هنا..."
                                            data-oid="u:i_qj."
                                        />
                                    </div>

                                    <div className="flex gap-3 pt-4" data-oid="w7fjepx">
                                        <button
                                            onClick={() => setShowContactForm(false)}
                                            className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                            data-oid="..kabga"
                                        >
                                            إلغاء
                                        </button>
                                        <button
                                            onClick={handleContactSubmit}
                                            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold"
                                            data-oid="_jzqu9g"
                                        >
                                            إرسال
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
