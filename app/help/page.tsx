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
            data-oid="jcj-c4a"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="fkyt18y"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="_92iur0"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="h01936v"
                    >
                        <span data-oid="wy6yzm.">9:41</span>
                        <div className="flex gap-1" data-oid=".0anlo1">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="u_.h:pl"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="ly.fyu0"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="8:olkat"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="0-:lp.d"
                    >
                        <div className="flex items-center justify-between" data-oid="dv0t.7y">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="1m_mqpg"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="p9-8qec"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="3vebhyv"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="ptq936k">
                                المساعدة والدعم
                            </h1>
                            <button
                                onClick={() => setShowContactForm(true)}
                                className="text-white"
                                data-oid="b.r0txp"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="dj:6qy2"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                                        data-oid="xeu2-q7"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="t.0hngj">
                            نحن هنا لمساعدتك
                        </p>
                    </div>

                    {/* Quick Support Options */}
                    <div className="p-4 bg-white border-b border-gray-200" data-oid="hny5i5w">
                        <div className="grid grid-cols-2 gap-3" data-oid="3eg_h1h">
                            {supportOptions.slice(0, 4).map((option) => (
                                <button
                                    key={option.id}
                                    className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                    data-oid="eyoi2a0"
                                >
                                    <div className="text-lg" data-oid="rttnahr">
                                        {option.icon}
                                    </div>
                                    <div className="text-right flex-1" data-oid="w9pstpn">
                                        <div
                                            className="text-sm font-medium text-gray-800"
                                            data-oid="n8o0lpx"
                                        >
                                            {option.title}
                                        </div>
                                        <div className="text-xs text-gray-500" data-oid="8wm4vps">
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
                        data-oid="3_0fyh6"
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
                                data-oid="6qch:f8"
                            >
                                {category.label} ({category.count})
                            </button>
                        ))}
                    </div>

                    {/* FAQ List */}
                    <div className="flex-1 overflow-y-auto" data-oid="19m1.cl">
                        <div className="p-4 space-y-3" data-oid="_.fkp3j">
                            {filteredFAQs.map((faq) => (
                                <div
                                    key={faq.id}
                                    className="bg-white rounded-xl border border-gray-200 overflow-hidden"
                                    data-oid="sxztnc:"
                                >
                                    <button
                                        onClick={() => toggleFAQ(faq.id)}
                                        className="w-full p-4 text-right hover:bg-gray-50 transition-colors"
                                        data-oid="4qs61ve"
                                    >
                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="13sbm9r"
                                        >
                                            <svg
                                                className={`w-5 h-5 text-gray-400 transform transition-transform ${
                                                    expandedFAQ === faq.id ? 'rotate-180' : ''
                                                }`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="ukistp."
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M19 9l-7 7-7-7"
                                                    data-oid="m4ncxs5"
                                                />
                                            </svg>
                                            <h3
                                                className="font-medium text-gray-800 flex-1"
                                                data-oid="b.5ibys"
                                            >
                                                {faq.question}
                                            </h3>
                                        </div>
                                    </button>
                                    {expandedFAQ === faq.id && (
                                        <div className="px-4 pb-4" data-oid="m3rsvl1">
                                            <div
                                                className="bg-blue-50 rounded-lg p-3 border-r-4 border-blue-500"
                                                data-oid="1kdw:dq"
                                            >
                                                <p
                                                    className="text-sm text-gray-700 text-right leading-relaxed"
                                                    data-oid="g.8rtzx"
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
                            data-oid="8ejs3km"
                        >
                            <div className="text-center" data-oid="yc.zhde">
                                <div className="text-2xl mb-2" data-oid="nkqthxy">
                                    🤝
                                </div>
                                <h3 className="font-bold text-gray-800 mb-2" data-oid="66d:z.g">
                                    لم تجد ما تبحث عنه؟
                                </h3>
                                <p className="text-sm text-gray-600 mb-4" data-oid="54fx.cd">
                                    تواصل مع فريق الدعم للحصول على مساعدة شخصية
                                </p>
                                <button
                                    onClick={() => setShowContactForm(true)}
                                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold"
                                    data-oid=":v:9sfn"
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
                            data-oid="6e0gkuw"
                        >
                            <div
                                className="bg-white rounded-xl p-6 w-full max-w-sm max-h-[80%] overflow-y-auto"
                                data-oid="51ckzl7"
                            >
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid="dahk8b:"
                                >
                                    <button
                                        onClick={() => setShowContactForm(false)}
                                        className="text-gray-500"
                                        data-oid="llpyn_d"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="1.gqnpx"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M6 18L18 6M6 6l12 12"
                                                data-oid="_kmplk2"
                                            />
                                        </svg>
                                    </button>
                                    <h2 className="text-lg font-bold" data-oid="6cli4.1">
                                        تواصل معنا
                                    </h2>
                                </div>

                                <div className="space-y-4" data-oid="khjxm8f">
                                    <div data-oid="k01fyck">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="k402t.4"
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
                                            data-oid="gaeb3he"
                                        />
                                    </div>

                                    <div data-oid="9:2rqz0">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="1dibih3"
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
                                            data-oid="zfwmr4y"
                                        />
                                    </div>

                                    <div data-oid=".8.wa-9">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="lej.xrd"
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
                                            data-oid="kujmw9l"
                                        />
                                    </div>

                                    <div data-oid="357:hvs">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="ytj7tow"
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
                                            data-oid="aqhh_60"
                                        />
                                    </div>

                                    <div className="flex gap-3 pt-4" data-oid="oqvi2op">
                                        <button
                                            onClick={() => setShowContactForm(false)}
                                            className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                            data-oid="snb.-fw"
                                        >
                                            إلغاء
                                        </button>
                                        <button
                                            onClick={handleContactSubmit}
                                            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold"
                                            data-oid="2tjju_s"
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
