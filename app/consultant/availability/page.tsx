'use client';

import { useState } from 'react';

export default function ConsultantAvailability() {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [timeSlots, setTimeSlots] = useState([
        { time: '09:00', available: true, booked: false },
        { time: '10:00', available: true, booked: true },
        { time: '11:00', available: true, booked: false },
        { time: '12:00', available: false, booked: false },
        { time: '13:00', available: false, booked: false },
        { time: '14:00', available: true, booked: false },
        { time: '15:00', available: true, booked: true },
        { time: '16:00', available: true, booked: false },
        { time: '17:00', available: true, booked: false },
        { time: '18:00', available: false, booked: false },
    ]);

    const toggleTimeSlot = (index) => {
        const newTimeSlots = [...timeSlots];
        if (!newTimeSlots[index].booked) {
            newTimeSlots[index].available = !newTimeSlots[index].available;
            setTimeSlots(newTimeSlots);
        }
    };

    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const days = [];

        // Add empty cells for days before the first day of the month
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }

        // Add all days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            days.push(new Date(year, month, day));
        }

        return days;
    };

    const formatDate = (date) => {
        return date.toLocaleDateString('ar-SA', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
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
                            <h1 className="text-xl font-bold">إدارة الأوقات المتاحة</h1>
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
                            حدد أوقاتك المتاحة للاستشارات
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto p-6">
                        {/* Calendar */}
                        <div className="mb-6">
                            <div className="flex items-center justify-between mb-4">
                                <button
                                    onClick={() => {
                                        const newDate = new Date(selectedDate);
                                        newDate.setMonth(newDate.getMonth() + 1);
                                        setSelectedDate(newDate);
                                    }}
                                    className="p-2 hover:bg-gray-100 rounded-lg"
                                >
                                    <svg
                                        className="w-5 h-5"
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
                                <h2 className="text-lg font-bold">
                                    {selectedDate.toLocaleDateString('ar-SA', {
                                        year: 'numeric',
                                        month: 'long',
                                    })}
                                </h2>
                                <button
                                    onClick={() => {
                                        const newDate = new Date(selectedDate);
                                        newDate.setMonth(newDate.getMonth() - 1);
                                        setSelectedDate(newDate);
                                    }}
                                    className="p-2 hover:bg-gray-100 rounded-lg"
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 5l7 7-7 7"
                                        />
                                    </svg>
                                </button>
                            </div>

                            {/* Days of week header */}
                            <div className="grid grid-cols-7 gap-1 mb-2">
                                {['أح', 'إث', 'ث', 'أر', 'خ', 'ج', 'س'].map((day, index) => (
                                    <div
                                        key={index}
                                        className="text-center text-xs font-medium text-gray-500 p-2"
                                    >
                                        {day}
                                    </div>
                                ))}
                            </div>

                            {/* Calendar grid */}
                            <div className="grid grid-cols-7 gap-1">
                                {getDaysInMonth(selectedDate).map((day, index) => (
                                    <button
                                        key={index}
                                        onClick={() => day && setSelectedDate(day)}
                                        className={`p-2 text-sm rounded-lg ${
                                            !day
                                                ? 'invisible'
                                                : day.toDateString() === selectedDate.toDateString()
                                                  ? 'bg-blue-600 text-white'
                                                  : day.toDateString() === new Date().toDateString()
                                                    ? 'bg-blue-100 text-blue-600'
                                                    : 'hover:bg-gray-100'
                                        }`}
                                    >
                                        {day?.getDate()}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Selected Date */}
                        <div className="mb-4">
                            <h3 className="text-lg font-bold text-right mb-2">
                                {formatDate(selectedDate)}
                            </h3>
                        </div>

                        {/* Time Slots */}
                        <div className="mb-6">
                            <div className="flex items-center justify-between mb-3">
                                <button className="text-blue-600 text-sm font-medium">
                                    تطبيق على الأسبوع
                                </button>
                                <h3 className="font-bold text-gray-800">الأوقات المتاحة</h3>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                {timeSlots.map((slot, index) => (
                                    <button
                                        key={index}
                                        onClick={() => toggleTimeSlot(index)}
                                        disabled={slot.booked}
                                        className={`p-3 rounded-xl text-sm font-medium transition-colors ${
                                            slot.booked
                                                ? 'bg-red-100 text-red-600 cursor-not-allowed'
                                                : slot.available
                                                  ? 'bg-green-100 text-green-600 border-2 border-green-200'
                                                  : 'bg-gray-100 text-gray-500 border-2 border-gray-200'
                                        }`}
                                    >
                                        <div className="flex items-center justify-center gap-2">
                                            <span>{slot.time}</span>
                                            {slot.booked && <span>🔒</span>}
                                            {!slot.booked && slot.available && <span>✅</span>}
                                            {!slot.booked && !slot.available && <span>❌</span>}
                                        </div>
                                        <div className="text-xs mt-1">
                                            {slot.booked
                                                ? 'محجوز'
                                                : slot.available
                                                  ? 'متاح'
                                                  : 'غير متاح'}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="space-y-3">
                            <button className="w-full bg-green-600 text-white py-3 rounded-xl font-medium">
                                تطبيق الأوقات على كل الأسبوع
                            </button>
                            <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium">
                                نسخ من يوم آخر
                            </button>
                            <button className="w-full bg-gray-100 text-gray-600 py-3 rounded-xl font-medium">
                                مسح جميع الأوقات
                            </button>
                        </div>

                        {/* Legend */}
                        <div className="mt-6 bg-gray-50 rounded-xl p-4">
                            <h4 className="font-bold text-gray-800 mb-3 text-right">
                                دليل الألوان
                            </h4>
                            <div className="space-y-2 text-sm">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 bg-green-100 border-2 border-green-200 rounded"></div>
                                        <span>متاح للحجز</span>
                                    </div>
                                    <span>✅</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 bg-red-100 rounded"></div>
                                        <span>محجوز بالفعل</span>
                                    </div>
                                    <span>🔒</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 bg-gray-100 border-2 border-gray-200 rounded"></div>
                                        <span>غير متاح</span>
                                    </div>
                                    <span>❌</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Save Button */}
                    <div className="p-6 border-t border-gray-200">
                        <button className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 rounded-xl font-medium">
                            حفظ التغييرات
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
