'use client';

import { useState } from 'react';

interface PaymentMethod {
    id: string;
    type: 'visa' | 'mastercard' | 'mada' | 'applepay' | 'stcpay';
    last4?: string;
    expiryDate?: string;
    holderName?: string;
    isDefault: boolean;
    isActive: boolean;
}

const paymentMethods: PaymentMethod[] = [
    {
        id: '1',
        type: 'visa',
        last4: '4532',
        expiryDate: '12/26',
        holderName: 'محمد أحمد',
        isDefault: true,
        isActive: true,
    },
    {
        id: '2',
        type: 'mastercard',
        last4: '8765',
        expiryDate: '08/25',
        holderName: 'محمد أحمد',
        isDefault: false,
        isActive: true,
    },
    {
        id: '3',
        type: 'mada',
        last4: '1234',
        expiryDate: '03/27',
        holderName: 'محمد أحمد',
        isDefault: false,
        isActive: true,
    },
    {
        id: '4',
        type: 'applepay',
        last4: '',
        expiryDate: '',
        holderName: 'محمد أحمد',
        isDefault: false,
        isActive: true,
    },
    {
        id: '5',
        type: 'stcpay',
        last4: '7890',
        expiryDate: '',
        holderName: 'محمد أحمد',
        isDefault: false,
        isActive: true,
    },
];

export default function PaymentMethodsPage() {
    const [showAddCard, setShowAddCard] = useState(false);
    const [selectedMethod, setSelectedMethod] = useState<string>('1');
    const [newCard, setNewCard] = useState({
        number: '',
        expiryDate: '',
        cvv: '',
        holderName: '',
        type: 'visa' as PaymentMethod['type'],
    });

    const getCardIcon = (type: PaymentMethod['type']) => {
        switch (type) {
            case 'visa':
                return '💳';
            case 'mastercard':
                return '💳';
            case 'mada':
                return '🏦';
            case 'applepay':
                return '📱';
            case 'stcpay':
                return '📱';
            default:
                return '💳';
        }
    };

    const getCardColor = (type: PaymentMethod['type']) => {
        switch (type) {
            case 'visa':
                return 'from-blue-500 to-blue-600';
            case 'mastercard':
                return 'from-red-500 to-red-600';
            case 'mada':
                return 'from-green-500 to-green-600';
            case 'applepay':
                return 'from-gray-800 to-black';
            case 'stcpay':
                return 'from-purple-500 to-purple-600';
            default:
                return 'from-gray-500 to-gray-600';
        }
    };

    const getCardName = (type: PaymentMethod['type']) => {
        switch (type) {
            case 'visa':
                return 'فيزا';
            case 'mastercard':
                return 'ماستركارد';
            case 'mada':
                return 'مدى';
            case 'applepay':
                return 'آبل باي';
            case 'stcpay':
                return 'STC Pay';
            default:
                return type;
        }
    };

    const handleAddCard = () => {
        // In a real app, this would integrate with a payment processor
        alert('تم إضافة طريقة الدفع بنجاح');
        setShowAddCard(false);
        setNewCard({
            number: '',
            expiryDate: '',
            cvv: '',
            holderName: '',
            type: 'visa',
        });
    };

    const handleSetDefault = (methodId: string) => {
        setSelectedMethod(methodId);
        alert('تم تعيين طريقة الدفع الافتراضية');
    };

    const handleDeleteMethod = (methodId: string) => {
        if (confirm('هل أنت متأكد من حذف طريقة الدفع هذه؟')) {
            alert('تم حذف طريقة الدفع');
        }
    };

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="f48ek6t"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid=".uj.77u"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="j77.3uq"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="_o0xzps"
                    >
                        <span data-oid="ixcwt:3">9:41</span>
                        <div className="flex gap-1" data-oid="sz-uz5k">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="x_etehq"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="aqxkl7n"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="joq2y4k"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="8go_2o6"
                    >
                        <div className="flex items-center justify-between" data-oid="ucqa4.z">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="dh_ivrp"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="53jxw0n"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="65jnw.y"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="3:frl:9">
                                طرق الدفع
                            </h1>
                            <button
                                onClick={() => setShowAddCard(true)}
                                className="text-white"
                                data-oid="br7u05o"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="a-tc5lb"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                        data-oid=":._3-fy"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="u2z3eud">
                            إدارة وتنظيم طرق الدفع الخاصة بك
                        </p>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="gb5v6qq">
                        <div className="p-6 space-y-6" data-oid="ghl8cjg">
                            {/* Default Payment Method */}
                            <div className="space-y-3" data-oid="s3pld6e">
                                <h2
                                    className="text-lg font-bold text-right text-gray-800"
                                    data-oid="a8dotb5"
                                >
                                    طريقة الدفع الافتراضية
                                </h2>
                                {paymentMethods
                                    .filter((method) => method.isDefault)
                                    .map((method) => (
                                        <div
                                            key={method.id}
                                            className={`bg-gradient-to-r ${getCardColor(method.type)} rounded-xl p-4 text-white shadow-lg border-2 border-yellow-400`}
                                            data-oid="tudl3-u"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-4"
                                                data-oid="6rz5hay"
                                            >
                                                <div className="text-2xl" data-oid="_nfdzqm">
                                                    {getCardIcon(method.type)}
                                                </div>
                                                <div className="text-right" data-oid="pxc8zmh">
                                                    <div
                                                        className="text-lg font-bold"
                                                        data-oid="1q7j9hh"
                                                    >
                                                        {getCardName(method.type)}
                                                    </div>
                                                    <div
                                                        className="text-xs bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full font-bold"
                                                        data-oid="iqdj_:j"
                                                    >
                                                        ⭐ افتراضي
                                                    </div>
                                                </div>
                                            </div>

                                            {method.last4 && (
                                                <div className="space-y-2" data-oid="pt91dg4">
                                                    <div
                                                        className="text-xl font-mono tracking-wider"
                                                        data-oid="4bfu_dt"
                                                    >
                                                        •••• •••• •••• {method.last4}
                                                    </div>
                                                    <div
                                                        className="flex justify-between items-center text-sm"
                                                        data-oid="qjh2wu2"
                                                    >
                                                        <div data-oid="ugjz0pw">
                                                            {method.expiryDate}
                                                        </div>
                                                        <div data-oid="8310fal">
                                                            {method.holderName}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                            </div>

                            {/* Other Payment Methods */}
                            <div className="space-y-3" data-oid="f0a5gwh">
                                <h2
                                    className="text-lg font-bold text-right text-gray-800"
                                    data-oid="barmugo"
                                >
                                    طرق الدفع الأخرى
                                </h2>
                                {paymentMethods
                                    .filter((method) => !method.isDefault)
                                    .map((method) => (
                                        <div
                                            key={method.id}
                                            className={`bg-gradient-to-r ${getCardColor(method.type)} rounded-xl p-4 text-white shadow-lg`}
                                            data-oid="ro927ak"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-4"
                                                data-oid="x6z1b3i"
                                            >
                                                <div className="text-2xl" data-oid="gsdhh5l">
                                                    {getCardIcon(method.type)}
                                                </div>
                                                <div className="text-right" data-oid="pp7duui">
                                                    <div
                                                        className="text-lg font-bold"
                                                        data-oid="h:aj-xz"
                                                    >
                                                        {getCardName(method.type)}
                                                    </div>
                                                    {method.isActive && (
                                                        <div
                                                            className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded-full"
                                                            data-oid="z68s3kg"
                                                        >
                                                            نشط
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {method.last4 && (
                                                <div className="space-y-2 mb-4" data-oid="31-vzbn">
                                                    <div
                                                        className="text-xl font-mono tracking-wider"
                                                        data-oid="n:.856_"
                                                    >
                                                        •••• •••• •••• {method.last4}
                                                    </div>
                                                    {method.expiryDate && (
                                                        <div
                                                            className="flex justify-between items-center text-sm"
                                                            data-oid="2.78w6u"
                                                        >
                                                            <div data-oid="meg3g3u">
                                                                {method.expiryDate}
                                                            </div>
                                                            <div data-oid="qo3bao6">
                                                                {method.holderName}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            )}

                                            <div className="flex gap-2" data-oid="9q_8zqh">
                                                <button
                                                    onClick={() => handleSetDefault(method.id)}
                                                    className="flex-1 bg-white bg-opacity-20 py-2 rounded-lg text-sm font-medium hover:bg-opacity-30 transition-all"
                                                    data-oid=":3z82i1"
                                                >
                                                    تعيين كافتراضي
                                                </button>
                                                <button
                                                    className="flex-1 bg-white bg-opacity-20 py-2 rounded-lg text-sm font-medium hover:bg-opacity-30 transition-all"
                                                    data-oid="pq3t3if"
                                                >
                                                    تعديل
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteMethod(method.id)}
                                                    className="flex-1 bg-red-500 bg-opacity-80 py-2 rounded-lg text-sm font-medium hover:bg-opacity-100 transition-all"
                                                    data-oid="l8bbwq5"
                                                >
                                                    حذف
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                            </div>

                            {/* Add New Payment Method */}
                            <div className="space-y-3" data-oid="iooqf5-">
                                <h2
                                    className="text-lg font-bold text-right text-gray-800"
                                    data-oid="susi6vg"
                                >
                                    إضافة طريقة دفع جديدة
                                </h2>

                                {/* Quick Add Options */}
                                <div className="grid grid-cols-2 gap-3" data-oid="omyt96e">
                                    <button
                                        onClick={() => setShowAddCard(true)}
                                        className="bg-white border-2 border-blue-200 rounded-xl p-4 text-center hover:border-blue-400 hover:bg-blue-50 transition-all"
                                        data-oid="z08rn21"
                                    >
                                        <div className="text-2xl mb-2" data-oid="0c23y1_">
                                            💳
                                        </div>
                                        <div
                                            className="text-sm font-medium text-gray-700"
                                            data-oid="tg77b7i"
                                        >
                                            إضافة بطاقة
                                        </div>
                                    </button>
                                    <button
                                        className="bg-white border-2 border-gray-200 rounded-xl p-4 text-center hover:border-purple-400 hover:bg-purple-50 transition-all"
                                        data-oid="e2aq8ys"
                                    >
                                        <div className="text-2xl mb-2" data-oid="g2avayr">
                                            📱
                                        </div>
                                        <div
                                            className="text-sm font-medium text-gray-700"
                                            data-oid="v5y_.6z"
                                        >
                                            محفظة رقمية
                                        </div>
                                    </button>
                                </div>

                                {/* Full Add Button */}
                                <button
                                    onClick={() => setShowAddCard(true)}
                                    className="w-full border-2 border-dashed border-gray-300 rounded-xl p-6 text-gray-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all"
                                    data-oid="u7iu_qk"
                                >
                                    <div className="text-3xl mb-2" data-oid="2x197_r">
                                        +
                                    </div>
                                    <div className="font-medium" data-oid="_prkk.m">
                                        إضافة طريقة دفع جديدة
                                    </div>
                                    <div className="text-sm text-gray-400 mt-1" data-oid="s1hnfxw">
                                        بطاقة ائتمان، مدى، أو محفظة رقمية
                                    </div>
                                </button>
                            </div>

                            {/* Security Info */}
                            <div
                                className="bg-green-50 border border-green-200 rounded-xl p-4"
                                data-oid="b-boogo"
                            >
                                <div className="flex items-center gap-3 mb-2" data-oid="y571ghy">
                                    <div className="text-green-600 text-xl" data-oid="2a8bz1h">
                                        🔒
                                    </div>
                                    <h3 className="font-bold text-green-800" data-oid="w9iyh-1">
                                        معلوماتك آمنة
                                    </h3>
                                </div>
                                <p
                                    className="text-sm text-green-700 text-right leading-relaxed"
                                    data-oid="tmwcw:i"
                                >
                                    جميع معلومات الدفع محمية بتشفير عالي المستوى ولا يتم حفظ بيانات
                                    البطاقة على خوادمنا. نحن نستخدم أحدث معايير الأمان لحماية
                                    معلوماتك المالية.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Add Card Modal */}
                    {showAddCard && (
                        <div
                            className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
                            data-oid="i.i7-rn"
                        >
                            <div
                                className="bg-white rounded-xl p-6 w-full max-w-sm max-h-[90%] overflow-y-auto"
                                data-oid="vevjke3"
                            >
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid="d5f91y7"
                                >
                                    <button
                                        onClick={() => setShowAddCard(false)}
                                        className="text-gray-500 hover:text-gray-700"
                                        data-oid="m8l:vif"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="_6o1-vy"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M6 18L18 6M6 6l12 12"
                                                data-oid="px0outp"
                                            />
                                        </svg>
                                    </button>
                                    <h2 className="text-lg font-bold" data-oid="e_and6r">
                                        إضافة طريقة دفع جديدة
                                    </h2>
                                </div>

                                {/* Payment Type Selection */}
                                <div className="mb-4" data-oid="vbrlln7">
                                    <label
                                        className="block text-sm font-medium text-gray-700 mb-3 text-right"
                                        data-oid="1-ef6ml"
                                    >
                                        نوع طريقة الدفع
                                    </label>
                                    <div className="grid grid-cols-2 gap-2" data-oid="fpup8dz">
                                        {[
                                            { type: 'visa', name: 'فيزا', icon: '💳' },
                                            { type: 'mastercard', name: 'ماستركارد', icon: '💳' },
                                            { type: 'mada', name: 'مدى', icon: '🏦' },
                                            { type: 'stcpay', name: 'STC Pay', icon: '📱' },
                                        ].map((option) => (
                                            <button
                                                key={option.type}
                                                onClick={() =>
                                                    setNewCard({
                                                        ...newCard,
                                                        type: option.type as any,
                                                    })
                                                }
                                                className={`p-3 rounded-lg border-2 text-center transition-all ${
                                                    newCard.type === option.type
                                                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                                                        : 'border-gray-200 hover:border-gray-300'
                                                }`}
                                                data-oid=":osvh24"
                                            >
                                                <div className="text-lg mb-1" data-oid="4b2bnd.">
                                                    {option.icon}
                                                </div>
                                                <div
                                                    className="text-xs font-medium"
                                                    data-oid="isgclp:"
                                                >
                                                    {option.name}
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4" data-oid="jc80.mi">
                                    {(newCard.type === 'visa' ||
                                        newCard.type === 'mastercard' ||
                                        newCard.type === 'mada') && (
                                        <>
                                            <div data-oid="kn-48v2">
                                                <label
                                                    className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                    data-oid="ci_b:e2"
                                                >
                                                    رقم البطاقة
                                                </label>
                                                <input
                                                    type="text"
                                                    value={newCard.number}
                                                    onChange={(e) =>
                                                        setNewCard({
                                                            ...newCard,
                                                            number: e.target.value,
                                                        })
                                                    }
                                                    placeholder="1234 5678 9012 3456"
                                                    className="w-full p-3 border border-gray-300 rounded-xl text-center font-mono"
                                                    maxLength={19}
                                                    data-oid="mmqrs--"
                                                />
                                            </div>

                                            <div
                                                className="grid grid-cols-2 gap-3"
                                                data-oid="raoaezm"
                                            >
                                                <div data-oid="5kt_r:j">
                                                    <label
                                                        className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                        data-oid="-ls4ls_"
                                                    >
                                                        CVV
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={newCard.cvv}
                                                        onChange={(e) =>
                                                            setNewCard({
                                                                ...newCard,
                                                                cvv: e.target.value,
                                                            })
                                                        }
                                                        placeholder="123"
                                                        className="w-full p-3 border border-gray-300 rounded-xl text-center"
                                                        maxLength={4}
                                                        data-oid="4ky648o"
                                                    />
                                                </div>
                                                <div data-oid="wmpfqnk">
                                                    <label
                                                        className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                        data-oid="w1jqe7d"
                                                    >
                                                        تاريخ الانتهاء
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={newCard.expiryDate}
                                                        onChange={(e) =>
                                                            setNewCard({
                                                                ...newCard,
                                                                expiryDate: e.target.value,
                                                            })
                                                        }
                                                        placeholder="MM/YY"
                                                        className="w-full p-3 border border-gray-300 rounded-xl text-center"
                                                        maxLength={5}
                                                        data-oid="659kiuq"
                                                    />
                                                </div>
                                            </div>

                                            <div data-oid="-uxmn.p">
                                                <label
                                                    className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                    data-oid="dvyqqbz"
                                                >
                                                    اسم حامل البطاقة
                                                </label>
                                                <input
                                                    type="text"
                                                    value={newCard.holderName}
                                                    onChange={(e) =>
                                                        setNewCard({
                                                            ...newCard,
                                                            holderName: e.target.value,
                                                        })
                                                    }
                                                    placeholder="الاسم كما يظهر على البطاقة"
                                                    className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                                    data-oid="kfj4p8."
                                                />
                                            </div>
                                        </>
                                    )}

                                    {newCard.type === 'stcpay' && (
                                        <div data-oid="u3w6l38">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="f1lxr2s"
                                            >
                                                رقم الجوال
                                            </label>
                                            <input
                                                type="tel"
                                                placeholder="05xxxxxxxx"
                                                className="w-full p-3 border border-gray-300 rounded-xl text-center"
                                                data-oid="n9_avwz"
                                            />
                                        </div>
                                    )}

                                    <div className="flex gap-3 pt-4" data-oid="0.uztvf">
                                        <button
                                            onClick={() => setShowAddCard(false)}
                                            className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-300 transition-colors"
                                            data-oid="l0yn7c-"
                                        >
                                            إلغاء
                                        </button>
                                        <button
                                            onClick={handleAddCard}
                                            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all"
                                            data-oid="5le3rot"
                                        >
                                            إضافة طريقة الدفع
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
