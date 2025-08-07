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
            data-oid="23aga82"
        >
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="the.e5-"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="gd:d2fs"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="8jzw-nv"
                    >
                        <span data-oid="-5j5h7c">9:41</span>
                        <div className="flex gap-1" data-oid="mbhuqx7">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="86q_am0"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="ilpjjdv"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="z0bbsv1"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white"
                        data-oid="kgz6-:g"
                    >
                        <div className="flex items-center justify-between mb-2" data-oid="i6nro8u">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="-9cju-q"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="aaammma"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="z8n9b1-"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="wqqcw85">
                                إدارة الأوقات المتاحة
                            </h1>
                            <button className="text-white" data-oid="3w:tnmd">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="cjtjb3j"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                        data-oid=":yi.e1t"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-green-100 text-sm" data-oid="erdjo:-">
                            حدد أوقاتك المتاحة للاستشارات
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto p-6" data-oid="8n6cnpp">
                        {/* Calendar */}
                        <div className="mb-6" data-oid="uvh:p5h">
                            <div
                                className="flex items-center justify-between mb-4"
                                data-oid="dk6ack8"
                            >
                                <button
                                    onClick={() => {
                                        const newDate = new Date(selectedDate);
                                        newDate.setMonth(newDate.getMonth() + 1);
                                        setSelectedDate(newDate);
                                    }}
                                    className="p-2 hover:bg-gray-100 rounded-lg"
                                    data-oid="fre.gg-"
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        data-oid="f2bzyev"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M15 19l-7-7 7-7"
                                            data-oid="k37hd0r"
                                        />
                                    </svg>
                                </button>
                                <h2 className="text-lg font-bold" data-oid="w_usp8t">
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
                                    data-oid="p5ta7u."
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        data-oid="jrrttj."
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 5l7 7-7 7"
                                            data-oid="_g1dn_m"
                                        />
                                    </svg>
                                </button>
                            </div>

                            {/* Days of week header */}
                            <div className="grid grid-cols-7 gap-1 mb-2" data-oid="lzh:o.-">
                                {['أح', 'إث', 'ث', 'أر', 'خ', 'ج', 'س'].map((day, index) => (
                                    <div
                                        key={index}
                                        className="text-center text-xs font-medium text-gray-500 p-2"
                                        data-oid="0qk4swc"
                                    >
                                        {day}
                                    </div>
                                ))}
                            </div>

                            {/* Calendar grid */}
                            <div className="grid grid-cols-7 gap-1" data-oid="syndw4e">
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
                                        data-oid="zyyss9g"
                                    >
                                        {day?.getDate()}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Selected Date */}
                        <div className="mb-4" data-oid="b8l5s7k">
                            <h3 className="text-lg font-bold text-right mb-2" data-oid="l0:o490">
                                {formatDate(selectedDate)}
                            </h3>
                        </div>

                        {/* Time Slots */}
                        <div className="mb-6" data-oid=":.h2oyb">
                            <div
                                className="flex items-center justify-between mb-3"
                                data-oid="ti33eb2"
                            >
                                <button
                                    className="text-blue-600 text-sm font-medium"
                                    data-oid=".q8u6kw"
                                >
                                    تطبيق على الأسبوع
                                </button>
                                <h3 className="font-bold text-gray-800" data-oid="_568z-w">
                                    الأوقات المتاحة
                                </h3>
                            </div>

                            <div className="grid grid-cols-2 gap-3" data-oid="xux:giz">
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
                                        data-oid="j-zsf19"
                                    >
                                        <div
                                            className="flex items-center justify-center gap-2"
                                            data-oid="a8cskt2"
                                        >
                                            <span data-oid="vzhp:pw">{slot.time}</span>
                                            {slot.booked && <span data-oid="n3_bsj9">🔒</span>}
                                            {!slot.booked && slot.available && (
                                                <span data-oid="mfcuzmv">✅</span>
                                            )}
                                            {!slot.booked && !slot.available && (
                                                <span data-oid=".6fkdmu">❌</span>
                                            )}
                                        </div>
                                        <div className="text-xs mt-1" data-oid="020f2d1">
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
                        <div className="space-y-3" data-oid="--f9-c9">
                            <button
                                className="w-full bg-green-600 text-white py-3 rounded-xl font-medium"
                                data-oid="gt8ccoh"
                            >
                                تطبيق الأوقات على كل الأسبوع
                            </button>
                            <button
                                className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium"
                                data-oid="rn:h1ho"
                            >
                                نسخ من يوم آخر
                            </button>
                            <button
                                className="w-full bg-gray-100 text-gray-600 py-3 rounded-xl font-medium"
                                data-oid="co6j.gl"
                            >
                                مسح جميع الأوقات
                            </button>
                        </div>

                        {/* Legend */}
                        <div className="mt-6 bg-gray-50 rounded-xl p-4" data-oid="qpk62nn">
                            <h4
                                className="font-bold text-gray-800 mb-3 text-right"
                                data-oid="cpq8mfx"
                            >
                                دليل الألوان
                            </h4>
                            <div className="space-y-2 text-sm" data-oid="5f:cw_s">
                                <div
                                    className="flex items-center justify-between"
                                    data-oid="u4t8xur"
                                >
                                    <div className="flex items-center gap-2" data-oid="cevwh1a">
                                        <div
                                            className="w-4 h-4 bg-green-100 border-2 border-green-200 rounded"
                                            data-oid="0zk227f"
                                        ></div>
                                        <span data-oid="ff3y9ez">متاح للحجز</span>
                                    </div>
                                    <span data-oid=".dugyap">✅</span>
                                </div>
                                <div
                                    className="flex items-center justify-between"
                                    data-oid="q:jqtq1"
                                >
                                    <div className="flex items-center gap-2" data-oid="bez7i0c">
                                        <div
                                            className="w-4 h-4 bg-red-100 rounded"
                                            data-oid="dp2v9x6"
                                        ></div>
                                        <span data-oid="7_.kfh9">محجوز بالفعل</span>
                                    </div>
                                    <span data-oid="pbeqk2q">🔒</span>
                                </div>
                                <div
                                    className="flex items-center justify-between"
                                    data-oid="entc.l_"
                                >
                                    <div className="flex items-center gap-2" data-oid="72j-vcl">
                                        <div
                                            className="w-4 h-4 bg-gray-100 border-2 border-gray-200 rounded"
                                            data-oid="._nvdic"
                                        ></div>
                                        <span data-oid="hhthen6">غير متاح</span>
                                    </div>
                                    <span data-oid="ztj6uc4">❌</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Save Button */}
                    <div className="p-6 border-t border-gray-200" data-oid="hl3mun8">
                        <button
                            className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 rounded-xl font-medium"
                            data-oid="x80avm8"
                        >
                            حفظ التغييرات
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
