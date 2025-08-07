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
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="6skmsjt"
        >
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="uq4v3vb"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="..csnka"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="x40m585"
                    >
                        <span data-oid="4i.i:o.">9:41</span>
                        <div className="flex gap-1" data-oid="_5k7a8s">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="h3gtvsv"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="kh8_b_q"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="oyy9x79"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white"
                        data-oid="o0cuipx"
                    >
                        <div className="flex items-center justify-between mb-2" data-oid="quu7vgi">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="5mwi2c1"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="o0erkui"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="8zwfqc4"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="q8sw0ct">
                                إدارة الأوقات المتاحة
                            </h1>
                            <button className="text-white" data-oid="jnkdupi">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="0-ax7fl"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                        data-oid="id1_.i8"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-green-100 text-sm" data-oid=".6so22t">
                            حدد أوقاتك المتاحة للاستشارات
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto p-6" data-oid="a66cxgg">
                        {/* Calendar */}
                        <div className="mb-6" data-oid="stqd.29">
                            <div
                                className="flex items-center justify-between mb-4"
                                data-oid="-wxuge1"
                            >
                                <button
                                    onClick={() => {
                                        const newDate = new Date(selectedDate);
                                        newDate.setMonth(newDate.getMonth() + 1);
                                        setSelectedDate(newDate);
                                    }}
                                    className="p-2 hover:bg-gray-100 rounded-lg"
                                    data-oid="fkoeksz"
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        data-oid=".:jsi::"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M15 19l-7-7 7-7"
                                            data-oid="jb3knx1"
                                        />
                                    </svg>
                                </button>
                                <h2 className="text-lg font-bold" data-oid="h_l79ax">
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
                                    data-oid=":6isq4n"
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        data-oid="j-uxct."
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 5l7 7-7 7"
                                            data-oid="8tlb8dj"
                                        />
                                    </svg>
                                </button>
                            </div>

                            {/* Days of week header */}
                            <div className="grid grid-cols-7 gap-1 mb-2" data-oid="bop3lta">
                                {['أح', 'إث', 'ث', 'أر', 'خ', 'ج', 'س'].map((day, index) => (
                                    <div
                                        key={index}
                                        className="text-center text-xs font-medium text-gray-500 p-2"
                                        data-oid=".-e6w3u"
                                    >
                                        {day}
                                    </div>
                                ))}
                            </div>

                            {/* Calendar grid */}
                            <div className="grid grid-cols-7 gap-1" data-oid="sfq:jgf">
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
                                        data-oid="p-opkev"
                                    >
                                        {day?.getDate()}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Selected Date */}
                        <div className="mb-4" data-oid="m73wdd7">
                            <h3 className="text-lg font-bold text-right mb-2" data-oid="jh:skq7">
                                {formatDate(selectedDate)}
                            </h3>
                        </div>

                        {/* Time Slots */}
                        <div className="mb-6" data-oid="y..aenb">
                            <div
                                className="flex items-center justify-between mb-3"
                                data-oid="ynzwmky"
                            >
                                <button
                                    className="text-blue-600 text-sm font-medium"
                                    data-oid="4i-fsih"
                                >
                                    تطبيق على الأسبوع
                                </button>
                                <h3 className="font-bold text-gray-800" data-oid="avzdwf-">
                                    الأوقات المتاحة
                                </h3>
                            </div>

                            <div className="grid grid-cols-2 gap-3" data-oid="7bgl1pa">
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
                                        data-oid="tcj-nz3"
                                    >
                                        <div
                                            className="flex items-center justify-center gap-2"
                                            data-oid="1.wz4gl"
                                        >
                                            <span data-oid="qse-v89">{slot.time}</span>
                                            {slot.booked && <span data-oid="h4icp8w">🔒</span>}
                                            {!slot.booked && slot.available && (
                                                <span data-oid="n-sl4qe">✅</span>
                                            )}
                                            {!slot.booked && !slot.available && (
                                                <span data-oid="uzggyvg">❌</span>
                                            )}
                                        </div>
                                        <div className="text-xs mt-1" data-oid="i00ijr.">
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
                        <div className="space-y-3" data-oid="5msbuna">
                            <button
                                className="w-full bg-green-600 text-white py-3 rounded-xl font-medium"
                                data-oid="swa20l9"
                            >
                                تطبيق الأوقات على كل الأسبوع
                            </button>
                            <button
                                className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium"
                                data-oid="gw_1jz."
                            >
                                نسخ من يوم آخر
                            </button>
                            <button
                                className="w-full bg-gray-100 text-gray-600 py-3 rounded-xl font-medium"
                                data-oid="66mkdr0"
                            >
                                مسح جميع الأوقات
                            </button>
                        </div>

                        {/* Legend */}
                        <div className="mt-6 bg-gray-50 rounded-xl p-4" data-oid="469s5_w">
                            <h4
                                className="font-bold text-gray-800 mb-3 text-right"
                                data-oid=":h-risp"
                            >
                                دليل الألوان
                            </h4>
                            <div className="space-y-2 text-sm" data-oid=".jyw7d1">
                                <div
                                    className="flex items-center justify-between"
                                    data-oid="t7wr.hk"
                                >
                                    <div className="flex items-center gap-2" data-oid="xz-ldnz">
                                        <div
                                            className="w-4 h-4 bg-green-100 border-2 border-green-200 rounded"
                                            data-oid="e.gex7_"
                                        ></div>
                                        <span data-oid="_a3yqkp">متاح للحجز</span>
                                    </div>
                                    <span data-oid="76xe:wc">✅</span>
                                </div>
                                <div
                                    className="flex items-center justify-between"
                                    data-oid="8psn:p2"
                                >
                                    <div className="flex items-center gap-2" data-oid="t7ia-wj">
                                        <div
                                            className="w-4 h-4 bg-red-100 rounded"
                                            data-oid="x:0ncuz"
                                        ></div>
                                        <span data-oid="12t88:x">محجوز بالفعل</span>
                                    </div>
                                    <span data-oid="kqptssf">🔒</span>
                                </div>
                                <div
                                    className="flex items-center justify-between"
                                    data-oid="ejq2j.z"
                                >
                                    <div className="flex items-center gap-2" data-oid="vuftsr-">
                                        <div
                                            className="w-4 h-4 bg-gray-100 border-2 border-gray-200 rounded"
                                            data-oid="zuka68f"
                                        ></div>
                                        <span data-oid="qkxiusn">غير متاح</span>
                                    </div>
                                    <span data-oid="whi0cr-">❌</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Save Button */}
                    <div className="p-6 border-t border-gray-200" data-oid="w89iu76">
                        <button
                            className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 rounded-xl font-medium"
                            data-oid="x.:e0.0"
                        >
                            حفظ التغييرات
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
