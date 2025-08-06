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
            data-oid="vp5p46y"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid=":balxnv"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="jpmxn-c"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="qkz9opm"
                    >
                        <span data-oid="b0:rsr3">9:41</span>
                        <div className="flex gap-1" data-oid="6ee6c-o">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="da_3u57"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="s.5h2oz"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="4uq9d:6"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="lbl0ekq"
                    >
                        <div className="flex items-center justify-between" data-oid="eo:juzs">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="uchfpow"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="hk62kb0"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="h6632c6"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="2fo1pv:">
                                طرق الدفع
                            </h1>
                            <button
                                onClick={() => setShowAddCard(true)}
                                className="text-white"
                                data-oid="1lec4yi"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="h6inhvf"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                        data-oid="d1saxk0"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="-8bvs1v">
                            إدارة وتنظيم طرق الدفع الخاصة بك
                        </p>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="mpj10ib">
                        <div className="p-6 space-y-6" data-oid="x-z3e8i">
                            {/* Default Payment Method */}
                            <div className="space-y-3" data-oid="1.t1nxb">
                                <h2
                                    className="text-lg font-bold text-right text-gray-800"
                                    data-oid="6:_a2a3"
                                >
                                    طريقة الدفع الافتراضية
                                </h2>
                                {paymentMethods
                                    .filter((method) => method.isDefault)
                                    .map((method) => (
                                        <div
                                            key={method.id}
                                            className={`bg-gradient-to-r ${getCardColor(method.type)} rounded-xl p-4 text-white shadow-lg border-2 border-yellow-400`}
                                            data-oid="36s_c.u"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-4"
                                                data-oid="7dqkotf"
                                            >
                                                <div className="text-2xl" data-oid="0zw76m3">
                                                    {getCardIcon(method.type)}
                                                </div>
                                                <div className="text-right" data-oid="somaz-q">
                                                    <div
                                                        className="text-lg font-bold"
                                                        data-oid="uusklnw"
                                                    >
                                                        {getCardName(method.type)}
                                                    </div>
                                                    <div
                                                        className="text-xs bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full font-bold"
                                                        data-oid="yfasr-p"
                                                    >
                                                        ⭐ افتراضي
                                                    </div>
                                                </div>
                                            </div>

                                            {method.last4 && (
                                                <div className="space-y-2" data-oid="dnim7fq">
                                                    <div
                                                        className="text-xl font-mono tracking-wider"
                                                        data-oid="tggm5pj"
                                                    >
                                                        •••• •••• •••• {method.last4}
                                                    </div>
                                                    <div
                                                        className="flex justify-between items-center text-sm"
                                                        data-oid="h-8.0f:"
                                                    >
                                                        <div data-oid="u-iwkh7">
                                                            {method.expiryDate}
                                                        </div>
                                                        <div data-oid="waue4mo">
                                                            {method.holderName}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                            </div>

                            {/* Other Payment Methods */}
                            <div className="space-y-3" data-oid="2juyh6x">
                                <h2
                                    className="text-lg font-bold text-right text-gray-800"
                                    data-oid=".7h:6pw"
                                >
                                    طرق الدفع الأخرى
                                </h2>
                                {paymentMethods
                                    .filter((method) => !method.isDefault)
                                    .map((method) => (
                                        <div
                                            key={method.id}
                                            className={`bg-gradient-to-r ${getCardColor(method.type)} rounded-xl p-4 text-white shadow-lg`}
                                            data-oid="xyx-jhd"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-4"
                                                data-oid="nbc40re"
                                            >
                                                <div className="text-2xl" data-oid="prp2g.t">
                                                    {getCardIcon(method.type)}
                                                </div>
                                                <div className="text-right" data-oid="192z2gv">
                                                    <div
                                                        className="text-lg font-bold"
                                                        data-oid="-g9zg2n"
                                                    >
                                                        {getCardName(method.type)}
                                                    </div>
                                                    {method.isActive && (
                                                        <div
                                                            className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded-full"
                                                            data-oid="re4fg30"
                                                        >
                                                            نشط
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {method.last4 && (
                                                <div className="space-y-2 mb-4" data-oid="r3mg-qm">
                                                    <div
                                                        className="text-xl font-mono tracking-wider"
                                                        data-oid="e2rz2x_"
                                                    >
                                                        •••• •••• •••• {method.last4}
                                                    </div>
                                                    {method.expiryDate && (
                                                        <div
                                                            className="flex justify-between items-center text-sm"
                                                            data-oid="gcfkru9"
                                                        >
                                                            <div data-oid="jh1l0e1">
                                                                {method.expiryDate}
                                                            </div>
                                                            <div data-oid="2jll:h-">
                                                                {method.holderName}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            )}

                                            <div className="flex gap-2" data-oid="r0:yvks">
                                                <button
                                                    onClick={() => handleSetDefault(method.id)}
                                                    className="flex-1 bg-white bg-opacity-20 py-2 rounded-lg text-sm font-medium hover:bg-opacity-30 transition-all"
                                                    data-oid=":gobkze"
                                                >
                                                    تعيين كافتراضي
                                                </button>
                                                <button
                                                    className="flex-1 bg-white bg-opacity-20 py-2 rounded-lg text-sm font-medium hover:bg-opacity-30 transition-all"
                                                    data-oid="lx-i7ve"
                                                >
                                                    تعديل
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteMethod(method.id)}
                                                    className="flex-1 bg-red-500 bg-opacity-80 py-2 rounded-lg text-sm font-medium hover:bg-opacity-100 transition-all"
                                                    data-oid="b83q_xm"
                                                >
                                                    حذف
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                            </div>

                            {/* Add New Payment Method */}
                            <div className="space-y-3" data-oid="v-3b6-f">
                                <h2
                                    className="text-lg font-bold text-right text-gray-800"
                                    data-oid="69fpwvt"
                                >
                                    إضافة طريقة دفع جديدة
                                </h2>

                                {/* Quick Add Options */}
                                <div className="grid grid-cols-2 gap-3" data-oid="m6-bgc3">
                                    <button
                                        onClick={() => setShowAddCard(true)}
                                        className="bg-white border-2 border-blue-200 rounded-xl p-4 text-center hover:border-blue-400 hover:bg-blue-50 transition-all"
                                        data-oid="4pkaa6l"
                                    >
                                        <div className="text-2xl mb-2" data-oid="cihadu-">
                                            💳
                                        </div>
                                        <div
                                            className="text-sm font-medium text-gray-700"
                                            data-oid="aq5ahlc"
                                        >
                                            إضافة بطاقة
                                        </div>
                                    </button>
                                    <button
                                        className="bg-white border-2 border-gray-200 rounded-xl p-4 text-center hover:border-purple-400 hover:bg-purple-50 transition-all"
                                        data-oid="s3d.0jv"
                                    >
                                        <div className="text-2xl mb-2" data-oid="05e.m.t">
                                            📱
                                        </div>
                                        <div
                                            className="text-sm font-medium text-gray-700"
                                            data-oid="mi7lt_l"
                                        >
                                            محفظة رقمية
                                        </div>
                                    </button>
                                </div>

                                {/* Full Add Button */}
                                <button
                                    onClick={() => setShowAddCard(true)}
                                    className="w-full border-2 border-dashed border-gray-300 rounded-xl p-6 text-gray-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all"
                                    data-oid="71y.w_8"
                                >
                                    <div className="text-3xl mb-2" data-oid="zbx08xg">
                                        +
                                    </div>
                                    <div className="font-medium" data-oid="sngh:xa">
                                        إضافة طريقة دفع جديدة
                                    </div>
                                    <div className="text-sm text-gray-400 mt-1" data-oid="3u4w4e3">
                                        بطاقة ائتمان، مدى، أو محفظة رقمية
                                    </div>
                                </button>
                            </div>

                            {/* Security Info */}
                            <div
                                className="bg-green-50 border border-green-200 rounded-xl p-4"
                                data-oid="1447m8d"
                            >
                                <div className="flex items-center gap-3 mb-2" data-oid="alrve0:">
                                    <div className="text-green-600 text-xl" data-oid="czy5aa6">
                                        🔒
                                    </div>
                                    <h3 className="font-bold text-green-800" data-oid="wlqknev">
                                        معلوماتك آمنة
                                    </h3>
                                </div>
                                <p
                                    className="text-sm text-green-700 text-right leading-relaxed"
                                    data-oid="_jehl9-"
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
                            data-oid="0bd-q5t"
                        >
                            <div
                                className="bg-white rounded-xl p-6 w-full max-w-sm max-h-[90%] overflow-y-auto"
                                data-oid="-erye9b"
                            >
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid="c.ov_6w"
                                >
                                    <button
                                        onClick={() => setShowAddCard(false)}
                                        className="text-gray-500 hover:text-gray-700"
                                        data-oid="i50c15v"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="6j.k8nn"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M6 18L18 6M6 6l12 12"
                                                data-oid="7:qzs62"
                                            />
                                        </svg>
                                    </button>
                                    <h2 className="text-lg font-bold" data-oid="0b5.jcs">
                                        إضافة طريقة دفع جديدة
                                    </h2>
                                </div>

                                {/* Payment Type Selection */}
                                <div className="mb-4" data-oid="3y7o-lw">
                                    <label
                                        className="block text-sm font-medium text-gray-700 mb-3 text-right"
                                        data-oid="dbpru0q"
                                    >
                                        نوع طريقة الدفع
                                    </label>
                                    <div className="grid grid-cols-2 gap-2" data-oid="0:w_bf2">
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
                                                data-oid="18fn-.f"
                                            >
                                                <div className="text-lg mb-1" data-oid="7prpa:5">
                                                    {option.icon}
                                                </div>
                                                <div
                                                    className="text-xs font-medium"
                                                    data-oid="22tpead"
                                                >
                                                    {option.name}
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4" data-oid="zuf0_4y">
                                    {(newCard.type === 'visa' ||
                                        newCard.type === 'mastercard' ||
                                        newCard.type === 'mada') && (
                                        <>
                                            <div data-oid="nnw-cmw">
                                                <label
                                                    className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                    data-oid="j23wbse"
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
                                                    data-oid="a_61jj8"
                                                />
                                            </div>

                                            <div
                                                className="grid grid-cols-2 gap-3"
                                                data-oid="p677j.e"
                                            >
                                                <div data-oid="4_1._yn">
                                                    <label
                                                        className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                        data-oid="laqng3_"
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
                                                        data-oid="u5ab.sh"
                                                    />
                                                </div>
                                                <div data-oid=".fy9:ct">
                                                    <label
                                                        className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                        data-oid="u006681"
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
                                                        data-oid="w:.qn16"
                                                    />
                                                </div>
                                            </div>

                                            <div data-oid="6nzfn:5">
                                                <label
                                                    className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                    data-oid="cqmms._"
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
                                                    data-oid="9w6irrk"
                                                />
                                            </div>
                                        </>
                                    )}

                                    {newCard.type === 'stcpay' && (
                                        <div data-oid="xjreisy">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="o9-ub3h"
                                            >
                                                رقم الجوال
                                            </label>
                                            <input
                                                type="tel"
                                                placeholder="05xxxxxxxx"
                                                className="w-full p-3 border border-gray-300 rounded-xl text-center"
                                                data-oid="gpabbfz"
                                            />
                                        </div>
                                    )}

                                    <div className="flex gap-3 pt-4" data-oid="8893zkp">
                                        <button
                                            onClick={() => setShowAddCard(false)}
                                            className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-300 transition-colors"
                                            data-oid=":y6ycg7"
                                        >
                                            إلغاء
                                        </button>
                                        <button
                                            onClick={handleAddCard}
                                            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all"
                                            data-oid="i9x2j6x"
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
