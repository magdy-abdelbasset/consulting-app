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
            data-oid="payment-methods-container"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="phone-frame"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="phone-content"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="status-bar"
                    >
                        <span data-oid="time">9:41</span>
                        <div className="flex gap-1" data-oid="battery-indicators">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="battery-1"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="battery-2"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="battery-3"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="header"
                    >
                        <div
                            className="flex items-center justify-between"
                            data-oid="header-content"
                        >
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="back-button"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="back-icon"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="back-path"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="page-title">
                                طرق الدفع
                            </h1>
                            <button
                                onClick={() => setShowAddCard(true)}
                                className="text-white"
                                data-oid="add-button"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="add-icon"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                        data-oid="add-path"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p
                            className="text-center text-blue-100 text-sm mt-1"
                            data-oid="header-subtitle"
                        >
                            إدارة وتنظيم طرق الدفع الخاصة بك
                        </p>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto" data-oid="main-content">
                        <div className="p-6 space-y-6" data-oid="content-wrapper">
                            {/* Default Payment Method */}
                            <div className="space-y-3" data-oid="default-section">
                                <h2
                                    className="text-lg font-bold text-right text-gray-800"
                                    data-oid="default-title"
                                >
                                    طريقة الدفع الافتراضية
                                </h2>
                                {paymentMethods
                                    .filter((method) => method.isDefault)
                                    .map((method) => (
                                        <div
                                            key={method.id}
                                            className={`bg-gradient-to-r ${getCardColor(method.type)} rounded-xl p-4 text-white shadow-lg border-2 border-yellow-400`}
                                            data-oid="default-card"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-4"
                                                data-oid="card-header"
                                            >
                                                <div className="text-2xl" data-oid="card-icon">
                                                    {getCardIcon(method.type)}
                                                </div>
                                                <div className="text-right" data-oid="card-info">
                                                    <div
                                                        className="text-lg font-bold"
                                                        data-oid="card-type"
                                                    >
                                                        {getCardName(method.type)}
                                                    </div>
                                                    <div
                                                        className="text-xs bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full font-bold"
                                                        data-oid="default-badge"
                                                    >
                                                        ⭐ افتراضي
                                                    </div>
                                                </div>
                                            </div>

                                            {method.last4 && (
                                                <div className="space-y-2" data-oid="card-details">
                                                    <div
                                                        className="text-xl font-mono tracking-wider"
                                                        data-oid="card-number"
                                                    >
                                                        •••• •••• •••• {method.last4}
                                                    </div>
                                                    <div
                                                        className="flex justify-between items-center text-sm"
                                                        data-oid="card-meta"
                                                    >
                                                        <div data-oid="expiry">
                                                            {method.expiryDate}
                                                        </div>
                                                        <div data-oid="holder-name">
                                                            {method.holderName}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                            </div>

                            {/* Other Payment Methods */}
                            <div className="space-y-3" data-oid="other-methods-section">
                                <h2
                                    className="text-lg font-bold text-right text-gray-800"
                                    data-oid="other-methods-title"
                                >
                                    طرق الدفع الأخرى
                                </h2>
                                {paymentMethods
                                    .filter((method) => !method.isDefault)
                                    .map((method) => (
                                        <div
                                            key={method.id}
                                            className={`bg-gradient-to-r ${getCardColor(method.type)} rounded-xl p-4 text-white shadow-lg`}
                                            data-oid="payment-method-card"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-4"
                                                data-oid="method-header"
                                            >
                                                <div className="text-2xl" data-oid="method-icon">
                                                    {getCardIcon(method.type)}
                                                </div>
                                                <div className="text-right" data-oid="method-info">
                                                    <div
                                                        className="text-lg font-bold"
                                                        data-oid="method-type"
                                                    >
                                                        {getCardName(method.type)}
                                                    </div>
                                                    {method.isActive && (
                                                        <div
                                                            className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded-full"
                                                            data-oid="active-badge"
                                                        >
                                                            نشط
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {method.last4 && (
                                                <div
                                                    className="space-y-2 mb-4"
                                                    data-oid="method-details"
                                                >
                                                    <div
                                                        className="text-xl font-mono tracking-wider"
                                                        data-oid="method-number"
                                                    >
                                                        •••• •••• •••• {method.last4}
                                                    </div>
                                                    {method.expiryDate && (
                                                        <div
                                                            className="flex justify-between items-center text-sm"
                                                            data-oid="method-meta"
                                                        >
                                                            <div data-oid="method-expiry">
                                                                {method.expiryDate}
                                                            </div>
                                                            <div data-oid="method-holder">
                                                                {method.holderName}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            )}

                                            <div className="flex gap-2" data-oid="method-actions">
                                                <button
                                                    onClick={() => handleSetDefault(method.id)}
                                                    className="flex-1 bg-white bg-opacity-20 py-2 rounded-lg text-sm font-medium hover:bg-opacity-30 transition-all"
                                                    data-oid="set-default-btn"
                                                >
                                                    تعيين كافتراضي
                                                </button>
                                                <button
                                                    className="flex-1 bg-white bg-opacity-20 py-2 rounded-lg text-sm font-medium hover:bg-opacity-30 transition-all"
                                                    data-oid="edit-btn"
                                                >
                                                    تعديل
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteMethod(method.id)}
                                                    className="flex-1 bg-red-500 bg-opacity-80 py-2 rounded-lg text-sm font-medium hover:bg-opacity-100 transition-all"
                                                    data-oid="delete-btn"
                                                >
                                                    حذف
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                            </div>

                            {/* Add New Payment Method */}
                            <div className="space-y-3" data-oid="add-method-section">
                                <h2
                                    className="text-lg font-bold text-right text-gray-800"
                                    data-oid="add-method-title"
                                >
                                    إضافة طريقة دفع جديدة
                                </h2>

                                {/* Quick Add Options */}
                                <div
                                    className="grid grid-cols-2 gap-3"
                                    data-oid="quick-add-options"
                                >
                                    <button
                                        onClick={() => setShowAddCard(true)}
                                        className="bg-white border-2 border-blue-200 rounded-xl p-4 text-center hover:border-blue-400 hover:bg-blue-50 transition-all"
                                        data-oid="add-card-btn"
                                    >
                                        <div className="text-2xl mb-2" data-oid="card-emoji">
                                            💳
                                        </div>
                                        <div
                                            className="text-sm font-medium text-gray-700"
                                            data-oid="card-text"
                                        >
                                            إضافة بطاقة
                                        </div>
                                    </button>
                                    <button
                                        className="bg-white border-2 border-gray-200 rounded-xl p-4 text-center hover:border-purple-400 hover:bg-purple-50 transition-all"
                                        data-oid="add-digital-btn"
                                    >
                                        <div className="text-2xl mb-2" data-oid="digital-emoji">
                                            📱
                                        </div>
                                        <div
                                            className="text-sm font-medium text-gray-700"
                                            data-oid="digital-text"
                                        >
                                            محفظة رقمية
                                        </div>
                                    </button>
                                </div>

                                {/* Full Add Button */}
                                <button
                                    onClick={() => setShowAddCard(true)}
                                    className="w-full border-2 border-dashed border-gray-300 rounded-xl p-6 text-gray-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all"
                                    data-oid="full-add-btn"
                                >
                                    <div className="text-3xl mb-2" data-oid="plus-icon">
                                        +
                                    </div>
                                    <div className="font-medium" data-oid="add-text">
                                        إضافة طريقة دفع جديدة
                                    </div>
                                    <div
                                        className="text-sm text-gray-400 mt-1"
                                        data-oid="add-subtitle"
                                    >
                                        بطاقة ائتمان، مدى، أو محفظة رقمية
                                    </div>
                                </button>
                            </div>

                            {/* Security Info */}
                            <div
                                className="bg-green-50 border border-green-200 rounded-xl p-4"
                                data-oid="security-info"
                            >
                                <div
                                    className="flex items-center gap-3 mb-2"
                                    data-oid="security-header"
                                >
                                    <div
                                        className="text-green-600 text-xl"
                                        data-oid="security-icon"
                                    >
                                        🔒
                                    </div>
                                    <h3
                                        className="font-bold text-green-800"
                                        data-oid="security-title"
                                    >
                                        معلوماتك آمنة
                                    </h3>
                                </div>
                                <p
                                    className="text-sm text-green-700 text-right leading-relaxed"
                                    data-oid="security-text"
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
                            data-oid="add-card-modal"
                        >
                            <div
                                className="bg-white rounded-xl p-6 w-full max-w-sm max-h-[90%] overflow-y-auto"
                                data-oid="modal-content"
                            >
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid="modal-header"
                                >
                                    <button
                                        onClick={() => setShowAddCard(false)}
                                        className="text-gray-500 hover:text-gray-700"
                                        data-oid="close-modal-btn"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="close-icon"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M6 18L18 6M6 6l12 12"
                                                data-oid="close-path"
                                            />
                                        </svg>
                                    </button>
                                    <h2 className="text-lg font-bold" data-oid="modal-title">
                                        إضافة طريقة دفع جديدة
                                    </h2>
                                </div>

                                {/* Payment Type Selection */}
                                <div className="mb-4" data-oid="payment-type-section">
                                    <label
                                        className="block text-sm font-medium text-gray-700 mb-3 text-right"
                                        data-oid="type-label"
                                    >
                                        نوع طريقة الدفع
                                    </label>
                                    <div className="grid grid-cols-2 gap-2" data-oid="type-options">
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
                                                data-oid="type-option"
                                            >
                                                <div
                                                    className="text-lg mb-1"
                                                    data-oid="option-icon"
                                                >
                                                    {option.icon}
                                                </div>
                                                <div
                                                    className="text-xs font-medium"
                                                    data-oid="option-name"
                                                >
                                                    {option.name}
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4" data-oid="form-fields">
                                    {(newCard.type === 'visa' ||
                                        newCard.type === 'mastercard' ||
                                        newCard.type === 'mada') && (
                                        <>
                                            <div data-oid="card-number-field">
                                                <label
                                                    className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                    data-oid="number-label"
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
                                                    data-oid="number-input"
                                                />
                                            </div>

                                            <div
                                                className="grid grid-cols-2 gap-3"
                                                data-oid="expiry-cvv-row"
                                            >
                                                <div data-oid="cvv-field">
                                                    <label
                                                        className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                        data-oid="cvv-label"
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
                                                        data-oid="cvv-input"
                                                    />
                                                </div>
                                                <div data-oid="expiry-field">
                                                    <label
                                                        className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                        data-oid="expiry-label"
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
                                                        data-oid="expiry-input"
                                                    />
                                                </div>
                                            </div>

                                            <div data-oid="holder-name-field">
                                                <label
                                                    className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                    data-oid="holder-label"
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
                                                    data-oid="holder-input"
                                                />
                                            </div>
                                        </>
                                    )}

                                    {newCard.type === 'stcpay' && (
                                        <div data-oid="phone-field">
                                            <label
                                                className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                                data-oid="phone-label"
                                            >
                                                رقم الجوال
                                            </label>
                                            <input
                                                type="tel"
                                                placeholder="05xxxxxxxx"
                                                className="w-full p-3 border border-gray-300 rounded-xl text-center"
                                                data-oid="phone-input"
                                            />
                                        </div>
                                    )}

                                    <div className="flex gap-3 pt-4" data-oid="modal-actions">
                                        <button
                                            onClick={() => setShowAddCard(false)}
                                            className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-300 transition-colors"
                                            data-oid="cancel-btn"
                                        >
                                            إلغاء
                                        </button>
                                        <button
                                            onClick={handleAddCard}
                                            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all"
                                            data-oid="add-card-confirm-btn"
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
