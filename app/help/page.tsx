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
        answer: 'نقبل جميع البطاقات الائتمانية (فيزا، ماستركارد، مدى) بالإضافة إلى Apple Pay و STC Pay.',
        category: 'payment',
    },
    {
        id: 3,
        question: 'هل يمكنني إلغاء أو تعديل موعد الاستشارة؟',
        answer: 'يمكنك إلغاء أو تعديل موعد الاستشارة حتى 24 ساعة قبل الموعد المحدد. بعد ذلك، قد تطبق رسوم إلغاء.',
        category: 'booking',
    },
    {
        id: 4,
        question: 'كيف تتم الاستشارة الصوتية؟',
        answer: 'ستتلقى إشعاراً قبل موعد الاستشارة بـ 15 دقيقة. يمكنك الدخول إلى التطبيق والضغط على "بدء المكالمة" في الوقت المحدد.',
        category: 'technical',
    },
    {
        id: 5,
        question: 'هل معلوماتي الشخصية آمنة؟',
        answer: 'نعم، نحن نستخدم أحدث تقنيات التشفير لحماية معلوماتك الشخصية ولا نشاركها مع أي طرف ثالث.',
        category: 'general',
    },
    {
        id: 6,
        question: 'كيف يمكنني استرداد المبلغ؟',
        answer: 'يمكنك طلب استرداد المبلغ خلال 7 أيام من تاريخ الاستشارة إذا لم تكن راضياً عن الخدمة. سيتم مراجعة الطلب خلال 3-5 أيام عمل.',
        category: 'payment',
    },
];

const supportOptions = [
    {
        id: 'chat',
        title: 'الدردشة المباشرة',
        description: 'تحدث مع فريق الدعم الآن',
        icon: '💬',
        available: true,
    },
    {
        id: 'email',
        title: 'البريد الإلكتروني',
        description: 'support@consultation-app.com',
        icon: '📧',
        available: true,
    },
    {
        id: 'phone',
        title: 'الهاتف',
        description: '+966 11 123 4567',
        icon: '📞',
        available: true,
    },
    {
        id: 'whatsapp',
        title: 'واتساب',
        description: 'تواصل معنا عبر واتساب',
        icon: '📱',
        available: true,
    },
];

export default function HelpPage() {
    const [activeCategory, setActiveCategory] = useState<
        'all' | 'booking' | 'payment' | 'technical' | 'general'
    >('all');
    const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
    const [showContactForm, setShowContactForm] = useState(false);
    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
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

        alert('تم إرسال رسالتك بنجاح. سنتواصل معك قريباً');
        setShowContactForm(false);
        setContactForm({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="6h7emm9"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="00bzu0w"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="iv2adoi"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid=":w16tou"
                    >
                        <span data-oid="yf65zxn">9:41</span>
                        <div className="flex gap-1" data-oid="8s4n0.5">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="jmupg7s"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="hlkfqzb"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="ob:-hwz"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="zs.c8gg"
                    >
                        <div className="flex items-center justify-between" data-oid="0kqxk5w">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="r7irrxu"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="c7l1_92"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="d.00ze-"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="sbzlh3x">
                                المساعدة والدعم
                            </h1>
                            <button
                                onClick={() => setShowContactForm(true)}
                                className="text-white"
                                data-oid="zl90f1c"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="vof.t3f"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                                        data-oid="akof8hf"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="dwg1xa8">
                            نحن هنا لمساعدتك
                        </p>
                    </div>

                    {/* Quick Support Options */}
                    <div className="p-4 bg-white border-b border-gray-200" data-oid=":5bgwe0">
                        <div className="grid grid-cols-2 gap-3" data-oid="vs:ko93">
                            {supportOptions.slice(0, 4).map((option) => (
                                <button
                                    key={option.id}
                                    className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                    data-oid="6.lkqy3"
                                >
                                    <div className="text-lg" data-oid="6:e6bzh">
                                        {option.icon}
                                    </div>
                                    <div className="text-right flex-1" data-oid="wo2rax2">
                                        <div
                                            className="text-sm font-medium text-gray-800"
                                            data-oid="g8i6ibt"
                                        >
                                            {option.title}
                                        </div>
                                        <div className="text-xs text-gray-500" data-oid="84896um">
                                            {option.description}
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* FAQ Categories */}
                    <div
                        className="flex overflow-x-auto bg-white border-b border-gray-200 px-4"
                        data-oid="ib97q0a"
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
                                data-oid="wopxcmv"
                            >
                                {category.label} ({category.count})
                            </button>
                        ))}
                    </div>

                    {/* FAQ List */}
                    <div className="flex-1 overflow-y-auto" data-oid="72nc_s7">
                        <div className="p-4 space-y-3" data-oid="3g-jb1b">
                            {filteredFAQs.map((faq) => (
                                <div
                                    key={faq.id}
                                    className="bg-white rounded-xl border border-gray-200 overflow-hidden"
                                    data-oid="ik6a57m"
                                >
                                    <button
                                        onClick={() => toggleFAQ(faq.id)}
                                        className="w-full p-4 text-right hover:bg-gray-50 transition-colors"
                                        data-oid="idczop_"
                                    >
                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="qyfppg6"
                                        >
                                            <svg
                                                className={`w-5 h-5 text-gray-400 transform transition-transform ${
                                                    expandedFAQ === faq.id ? 'rotate-180' : ''
                                                }`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="iukrl8y"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M19 9l-7 7-7-7"
                                                    data-oid="hbua0vt"
                                                />
                                            </svg>
                                            <h3
                                                className="font-medium text-gray-800 flex-1"
                                                data-oid="2743.we"
                                            >
                                                {faq.question}
                                            </h3>
                                        </div>
                                    </button>
                                    {expandedFAQ === faq.id && (
                                        <div className="px-4 pb-4" data-oid="5y29g29">
                                            <div
                                                className="bg-blue-50 rounded-lg p-3 border-r-4 border-blue-500"
                                                data-oid="ibf:.qm"
                                            >
                                                <p
                                                    className="text-sm text-gray-700 text-right leading-relaxed"
                                                    data-oid="xu._-o2"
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
                            data-oid="r9kweod"
                        >
                            <div className="text-center" data-oid="fykgc3r">
                                <div className="text-2xl mb-2" data-oid="oi00d-9">
                                    🤝
                                </div>
                                <h3 className="font-bold text-gray-800 mb-2" data-oid="4sp.paq">
                                    لم تجد ما تبحث عنه؟
                                </h3>
                                <p className="text-sm text-gray-600 mb-4" data-oid="2l_jl0e">
                                    تواصل مع فريق الدعم للحصول على مساعدة شخصية
                                </p>
                                <button
                                    onClick={() => setShowContactForm(true)}
                                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold"
                                    data-oid="2ooatoj"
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
                            data-oid="ba7w10-"
                        >
                            <div
                                className="bg-white rounded-xl p-6 w-full max-w-sm max-h-[80%] overflow-y-auto"
                                data-oid="d42brei"
                            >
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid="d9d9pu4"
                                >
                                    <button
                                        onClick={() => setShowContactForm(false)}
                                        className="text-gray-500"
                                        data-oid="8h-:ee-"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="jv55xe9"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M6 18L18 6M6 6l12 12"
                                                data-oid=":jvpik1"
                                            />
                                        </svg>
                                    </button>
                                    <h2 className="text-lg font-bold" data-oid=":2_cpfw">
                                        تواصل معنا
                                    </h2>
                                </div>

                                <div className="space-y-4" data-oid="2kl.pim">
                                    <div data-oid="bu.-_ap">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="w2bmoxs"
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
                                            data-oid="c_6z__n"
                                        />
                                    </div>

                                    <div data-oid="39.1.t3">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="sfglo6f"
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
                                            data-oid="mmonxf."
                                        />
                                    </div>

                                    <div data-oid="1vpo3og">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="pnbozv9"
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
                                            data-oid="u:xxhg8"
                                        />
                                    </div>

                                    <div data-oid="eui4zvx">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="ylm2cbr"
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
                                            data-oid="papx-t7"
                                        />
                                    </div>

                                    <div className="flex gap-3 pt-4" data-oid="omsrc72">
                                        <button
                                            onClick={() => setShowContactForm(false)}
                                            className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                            data-oid="ar2:nz3"
                                        >
                                            إلغاء
                                        </button>
                                        <button
                                            onClick={handleContactSubmit}
                                            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold"
                                            data-oid="-zwlyxx"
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
