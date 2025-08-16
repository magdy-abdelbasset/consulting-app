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

interface PaymentTransaction {
    id: string;
    amount: number;
    currency: string;
    consultantName: string;
    consultationType: 'written' | 'voice';
    status: 'completed' | 'pending' | 'failed' | 'refunded';
    date: string;
    transactionId: string;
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
];

const transactions: PaymentTransaction[] = [
    {
        id: '1',
        amount: 200,
        currency: 'SAR',
        consultantName: 'د. أحمد محمد',
        consultationType: 'voice',
        status: 'completed',
        date: '2024-01-20T14:30:00',
        transactionId: 'TXN-2024-001',
    },
    {
        id: '2',
        amount: 120,
        currency: 'SAR',
        consultantName: 'د. فاطمة علي',
        consultationType: 'written',
        status: 'completed',
        date: '2024-01-18T10:15:00',
        transactionId: 'TXN-2024-002',
    },
    {
        id: '3',
        amount: 160,
        currency: 'SAR',
        consultantName: 'م. سارة أحمد',
        consultationType: 'voice',
        status: 'pending',
        date: '2024-01-17T16:45:00',
        transactionId: 'TXN-2024-003',
    },
    {
        id: '4',
        amount: 100,
        currency: 'SAR',
        consultantName: 'د. محمد حسن',
        consultationType: 'written',
        status: 'refunded',
        date: '2024-01-15T09:20:00',
        transactionId: 'TXN-2024-004',
    },
];

export default function PaymentPage() {
    const [activeTab, setActiveTab] = useState<'methods' | 'transactions' | 'add'>('methods');
    const [showAddCard, setShowAddCard] = useState(false);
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

    const getStatusColor = (status: PaymentTransaction['status']) => {
        switch (status) {
            case 'completed':
                return 'bg-green-100 text-green-700';
            case 'pending':
                return 'bg-yellow-100 text-yellow-700';
            case 'failed':
                return 'bg-red-100 text-red-700';
            case 'refunded':
                return 'bg-blue-100 text-blue-700';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    };

    const getStatusText = (status: PaymentTransaction['status']) => {
        switch (status) {
            case 'completed':
                return 'مكتمل';
            case 'pending':
                return 'معلق';
            case 'failed':
                return 'فشل';
            case 'refunded':
                return 'مسترد';
            default:
                return status;
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('ar-SA', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const handleAddCard = () => {
        // In a real app, this would integrate with a payment processor
        alert('تم إضافة البطاقة بنجاح');
        setShowAddCard(false);
        setNewCard({
            number: '',
            expiryDate: '',
            cvv: '',
            holderName: '',
            type: 'visa',
        });
    };

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4">
            {/* Mobile Phone Frame */}
            <div className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl">
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col">
                    {/* Status Bar */}
                    <div className="flex justify-between items-center px-6 py-2 text-sm font-medium">
                        <span>9:41</span>
                        <div className="flex gap-1">
                            <div className="w-4 h-2 bg-green-500 rounded-sm"></div>
                            <div className="w-4 h-2 bg-gray-300 rounded-sm"></div>
                            <div className="w-4 h-2 bg-gray-300 rounded-sm"></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                        <div className="flex items-center justify-between">
                            <button onClick={() => window.history.back()} className="text-white">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold">المدفوعات</h1>
                            <button onClick={() => setShowAddCard(true)} className="text-white">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1">
                            إدارة طرق الدفع والمعاملات
                        </p>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 bg-white">
                        {[
                            { id: 'methods', label: 'طرق الدفع' },
                            { id: 'transactions', label: 'المعاملات' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as any)}
                                className={`flex-1 py-3 px-4 text-sm font-medium ${
                                    activeTab === tab.id
                                        ? 'text-blue-600 border-b-2 border-blue-600'
                                        : 'text-gray-500'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto">
                        {activeTab === 'methods' && (
                            <div className="p-6 space-y-4">
                                {/* Payment Methods */}
                                {paymentMethods.map((method) => (
                                    <div
                                        key={method.id}
                                        className={`bg-gradient-to-r ${getCardColor(method.type)} rounded-xl p-4 text-white shadow-lg`}
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="text-2xl">
                                                {getCardIcon(method.type)}
                                            </div>
                                            <div className="text-right">
                                                <div className="text-lg font-bold uppercase">
                                                    {method.type}
                                                </div>
                                                {method.isDefault && (
                                                    <div className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded-full">
                                                        افتراضي
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="text-xl font-mono tracking-wider">
                                                •••• •••• •••• {method.last4}
                                            </div>
                                            <div className="flex justify-between items-center text-sm">
                                                <div>{method.expiryDate}</div>
                                                <div>{method.holderName}</div>
                                            </div>
                                        </div>

                                        <div className="flex gap-2 mt-4">
                                            <button className="flex-1 bg-white bg-opacity-20 py-2 rounded-lg text-sm font-medium">
                                                تعديل
                                            </button>
                                            <button className="flex-1 bg-white bg-opacity-20 py-2 rounded-lg text-sm font-medium">
                                                حذف
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                {/* Add New Card Button */}
                                <button
                                    onClick={() => setShowAddCard(true)}
                                    className="w-full border-2 border-dashed border-gray-300 rounded-xl p-6 text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-colors"
                                >
                                    <div className="text-3xl mb-2">+</div>
                                    <div className="font-medium">إضافة بطاقة جديدة</div>
                                </button>
                            </div>
                        )}

                        {activeTab === 'transactions' && (
                            <div className="p-6 space-y-4">
                                {transactions.map((transaction) => (
                                    <div
                                        key={transaction.id}
                                        className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}
                                            >
                                                {getStatusText(transaction.status)}
                                            </span>
                                            <div className="text-right">
                                                <div className="font-bold text-gray-800">
                                                    {transaction.consultantName}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {transaction.consultationType === 'written'
                                                        ? 'استشارة كتابية'
                                                        : 'مكالمة صوتية'}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-lg font-bold text-green-600">
                                                    {transaction.amount} {transaction.currency}
                                                </span>
                                                <span className="text-gray-500">المبلغ:</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">
                                                    {formatDate(transaction.date)}
                                                </span>
                                                <span className="text-gray-500">التاريخ:</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600 font-mono text-xs">
                                                    {transaction.transactionId}
                                                </span>
                                                <span className="text-gray-500">رقم المعاملة:</span>
                                            </div>
                                        </div>

                                        {transaction.status === 'completed' && (
                                            <div className="flex gap-2 mt-4">
                                                <button className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg text-sm font-medium">
                                                    تحميل الفاتورة
                                                </button>
                                                <button className="flex-1 bg-gray-50 text-gray-600 py-2 rounded-lg text-sm font-medium">
                                                    طلب استرداد
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Add Card Modal */}
                    {showAddCard && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                            <div className="bg-white rounded-xl p-6 w-full max-w-sm">
                                <div className="flex items-center justify-between mb-4">
                                    <button
                                        onClick={() => setShowAddCard(false)}
                                        className="text-gray-500"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M6 18L18 6M6 6l12 12"
                                            />
                                        </svg>
                                    </button>
                                    <h2 className="text-lg font-bold">إضافة بطاقة جديدة</h2>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                                            رقم البطاقة
                                        </label>
                                        <input
                                            type="text"
                                            value={newCard.number}
                                            onChange={(e) =>
                                                setNewCard({ ...newCard, number: e.target.value })
                                            }
                                            placeholder="1234 5678 9012 3456"
                                            className="w-full p-3 border border-gray-300 rounded-xl text-center font-mono"
                                            maxLength={19}
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                                                CVV
                                            </label>
                                            <input
                                                type="text"
                                                value={newCard.cvv}
                                                onChange={(e) =>
                                                    setNewCard({ ...newCard, cvv: e.target.value })
                                                }
                                                placeholder="123"
                                                className="w-full p-3 border border-gray-300 rounded-xl text-center"
                                                maxLength={4}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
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
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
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
                                        />
                                    </div>

                                    <div className="flex gap-3 pt-4">
                                        <button
                                            onClick={() => setShowAddCard(false)}
                                            className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                        >
                                            إلغاء
                                        </button>
                                        <button
                                            onClick={handleAddCard}
                                            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold"
                                        >
                                            إضافة البطاقة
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
