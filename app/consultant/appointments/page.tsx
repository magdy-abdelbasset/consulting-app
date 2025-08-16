'use client';

import { useState } from 'react';

export default function ConsultantAppointments() {
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedDate, setSelectedDate] = useState(new Date());

    const appointments = [
        {
            id: 1,
            date: '2024-01-15',
            time: '10:00',
            client: 'أحمد محمد علي',
            type: 'استشارة قانونية',
            price: 150,
            status: 'confirmed',
            duration: 60,
            notes: 'استشارة حول عقد العمل',
            clientPhone: '+966501234567',
        },
        {
            id: 2,
            date: '2024-01-15',
            time: '14:00',
            client: 'فاطمة سالم',
            type: 'استشارة طبية',
            price: 200,
            status: 'pending',
            duration: 45,
            notes: 'متابعة حالة مرضية',
            clientPhone: '+966507654321',
        },
        {
            id: 3,
            date: '2024-01-16',
            time: '11:00',
            client: 'محمد الأحمد',
            type: 'استشارة مالية',
            price: 180,
            status: 'confirmed',
            duration: 60,
            notes: 'تخطيط مالي للتقاعد',
            clientPhone: '+966509876543',
        },
        {
            id: 4,
            date: '2024-01-16',
            time: '15:00',
            client: 'سارة أحمد',
            type: 'استشارة تقنية',
            price: 220,
            status: 'pending',
            duration: 90,
            notes: 'تطوير موقع إلكتروني',
            clientPhone: '+966502468135',
        },
        {
            id: 5,
            date: '2024-01-17',
            time: '09:00',
            client: 'علي محمد',
            type: 'استشارة قانونية',
            price: 150,
            status: 'cancelled',
            duration: 60,
            notes: 'تم الإلغاء من قبل العميل',
            clientPhone: '+966505555555',
        },
    ];

    const filteredAppointments = appointments.filter((appointment) => {
        if (activeFilter === 'all') return true;
        if (activeFilter === 'today') {
            const today = new Date().toISOString().split('T')[0];
            return appointment.date === today;
        }
        if (activeFilter === 'week') {
            const weekFromNow = new Date();
            weekFromNow.setDate(weekFromNow.getDate() + 7);
            const appointmentDate = new Date(appointment.date);
            return appointmentDate <= weekFromNow && appointmentDate >= new Date();
        }
        return appointment.status === activeFilter;
    });

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed':
                return 'bg-green-100 text-green-600';
            case 'pending':
                return 'bg-yellow-100 text-yellow-600';
            case 'cancelled':
                return 'bg-red-100 text-red-600';
            case 'completed':
                return 'bg-blue-100 text-blue-600';
            default:
                return 'bg-gray-100 text-gray-600';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'confirmed':
                return 'مؤكد';
            case 'pending':
                return 'في الانتظار';
            case 'cancelled':
                return 'ملغي';
            case 'completed':
                return 'مكتمل';
            default:
                return 'غير محدد';
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.toDateString() === today.toDateString()) {
            return 'اليوم';
        } else if (date.toDateString() === tomorrow.toDateString()) {
            return 'غداً';
        } else {
            return date.toLocaleDateString('ar-SA', { month: 'short', day: 'numeric' });
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4">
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
                    <div className="px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white">
                        <div className="flex items-center justify-between mb-2">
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
                            <h1 className="text-xl font-bold">إدارة المواعيد</h1>
                            <button className="text-white">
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
                        <p className="text-center text-green-100 text-sm">
                            تابع وأدر مواعيدك بسهولة
                        </p>
                    </div>

                    {/* Filter Tabs */}
                    <div className="p-4">
                        <div className="flex gap-2 overflow-x-auto">
                            {[
                                { id: 'all', label: 'الكل', count: appointments.length },
                                {
                                    id: 'today',
                                    label: 'اليوم',
                                    count: appointments.filter(
                                        (a) => a.date === new Date().toISOString().split('T')[0],
                                    ).length,
                                },
                                {
                                    id: 'week',
                                    label: 'هذا الأسبوع',
                                    count: appointments.filter((a) => {
                                        const weekFromNow = new Date();
                                        weekFromNow.setDate(weekFromNow.getDate() + 7);
                                        const appointmentDate = new Date(a.date);
                                        return (
                                            appointmentDate <= weekFromNow &&
                                            appointmentDate >= new Date()
                                        );
                                    }).length,
                                },
                                {
                                    id: 'confirmed',
                                    label: 'مؤكد',
                                    count: appointments.filter((a) => a.status === 'confirmed')
                                        .length,
                                },
                                {
                                    id: 'pending',
                                    label: 'في الانتظار',
                                    count: appointments.filter((a) => a.status === 'pending')
                                        .length,
                                },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveFilter(tab.id)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                                        activeFilter === tab.id
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-100 text-gray-600'
                                    }`}
                                >
                                    {tab.label} ({tab.count})
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Add New Appointment Button */}
                    <div className="px-4 mb-4">
                        <button className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 rounded-xl font-medium">
                            + إضافة موعد جديد
                        </button>
                    </div>

                    {/* Appointments List */}
                    <div className="flex-1 overflow-y-auto px-4">
                        <div className="space-y-3">
                            {filteredAppointments.map((appointment) => (
                                <div
                                    key={appointment.id}
                                    className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-2">
                                            <span
                                                className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}
                                            >
                                                {getStatusText(appointment.status)}
                                            </span>
                                            <span className="text-sm text-gray-500">
                                                {formatDate(appointment.date)} - {appointment.time}
                                            </span>
                                        </div>
                                        <div className="text-right">
                                            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
                                                {appointment.client.charAt(0)}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="text-right mb-3">
                                        <h3 className="font-bold text-gray-800 text-sm">
                                            {appointment.client}
                                        </h3>
                                        <p className="text-xs text-gray-500">{appointment.type}</p>
                                        <p className="text-xs text-gray-500">
                                            {appointment.clientPhone}
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-3 gap-2 mb-3 text-center">
                                        <div className="bg-green-50 rounded-lg p-2">
                                            <div className="text-sm font-bold text-green-600">
                                                {appointment.price}
                                            </div>
                                            <div className="text-xs text-green-500">ريال</div>
                                        </div>
                                        <div className="bg-blue-50 rounded-lg p-2">
                                            <div className="text-sm font-bold text-blue-600">
                                                {appointment.duration}
                                            </div>
                                            <div className="text-xs text-blue-500">دقيقة</div>
                                        </div>
                                        <div className="bg-purple-50 rounded-lg p-2">
                                            <div className="text-sm font-bold text-purple-600">
                                                {appointment.time}
                                            </div>
                                            <div className="text-xs text-purple-500">الوقت</div>
                                        </div>
                                    </div>

                                    {appointment.notes && (
                                        <div className="bg-gray-50 rounded-lg p-2 mb-3">
                                            <p className="text-xs text-gray-600 text-right">
                                                {appointment.notes}
                                            </p>
                                        </div>
                                    )}

                                    <div className="flex gap-2">
                                        {appointment.status === 'pending' && (
                                            <button className="flex-1 bg-green-600 text-white py-2 rounded-lg text-xs font-medium">
                                                ✅ تأكيد
                                            </button>
                                        )}
                                        <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-xs font-medium">
                                            💬 محادثة
                                        </button>
                                        <button className="flex-1 bg-gray-100 text-gray-600 py-2 rounded-lg text-xs font-medium">
                                            ✏️ تعديل
                                        </button>
                                        {appointment.status !== 'cancelled' && (
                                            <button className="flex-1 bg-red-100 text-red-600 py-2 rounded-lg text-xs font-medium">
                                                ❌ إلغاء
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {filteredAppointments.length === 0 && (
                            <div className="text-center py-8">
                                <div className="text-4xl mb-4">📅</div>
                                <h3 className="text-lg font-bold text-gray-800 mb-2">
                                    لا توجد مواعيد
                                </h3>
                                <p className="text-sm text-gray-500">
                                    لم يتم العثور على مواعيد مطابقة للفلتر المحدد
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Bottom Stats */}
                    <div className="p-4 border-t border-gray-200 bg-white">
                        <div className="grid grid-cols-4 gap-2 text-center">
                            <div>
                                <div className="text-sm font-bold text-blue-600">
                                    {appointments.length}
                                </div>
                                <div className="text-xs text-gray-500">إجمالي</div>
                            </div>
                            <div>
                                <div className="text-sm font-bold text-green-600">
                                    {appointments.filter((a) => a.status === 'confirmed').length}
                                </div>
                                <div className="text-xs text-gray-500">مؤكد</div>
                            </div>
                            <div>
                                <div className="text-sm font-bold text-yellow-600">
                                    {appointments.filter((a) => a.status === 'pending').length}
                                </div>
                                <div className="text-xs text-gray-500">انتظار</div>
                            </div>
                            <div>
                                <div className="text-sm font-bold text-purple-600">
                                    {appointments.reduce((sum, a) => sum + a.price, 0)}
                                </div>
                                <div className="text-xs text-gray-500">ريال</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
