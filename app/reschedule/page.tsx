'use client';

import { useState } from 'react';

interface Reservation {
    id: number;
    consultantName: string;
    consultantAvatar: string;
    specialty: string;
    originalDate: string;
    originalTime: string;
    type: 'written' | 'voice';
    price: string;
    description?: string;
}

// Sample reservation data - in a real app this would come from URL params or API
const reservation: Reservation = {
    id: 2,
    consultantName: 'د. فاطمة علي',
    consultantAvatar: 'ف',
    specialty: 'استشارية طبية',
    originalDate: '2024-01-22',
    originalTime: '10:00 ص',
    type: 'written',
    price: '120',
    description: 'استشارة حول أعراض مرضية',
};

const availableSlots = ['9:00 ص', '11:00 ص', '1:00 م', '3:00 م', '5:00 م'];

export default function ReschedulePage() {
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');
    const [reason, setReason] = useState('');

    const generateDates = () => {
        const dates = [];
        const today = new Date();
        for (let i = 1; i <= 14; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            dates.push({
                value: date.toISOString().split('T')[0],
                label: date.toLocaleDateString('ar-SA', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                }),
            });
        }
        return dates;
    };

    const handleReschedule = () => {
        if (!selectedDate || !selectedTime) {
            alert('يرجى اختيار التاريخ والوقت الجديد');
            return;
        }

        const newDateLabel = generateDates().find((d) => d.value === selectedDate)?.label;

        alert(`✅ تم تغيير موعد الحجز بنجاح!

📋 تفاصيل الموعد الجديد:
• المستشار: ${reservation.consultantName}
• التاريخ الجديد: ${newDateLabel}
• الوقت الجديد: ${selectedTime}
• نوع الاستشارة: ${reservation.type === 'written' ? 'استشارة كتابية' : 'مكالمة صوتية'}

📧 سيتم إرسال تأكيد التغيير عبر البريد الإلكتروني
📱 وسيتم إشعار المستشار بالموعد الجديد`);

        setTimeout(() => {
            window.location.href = '/my-reservations';
        }, 2000);
    };

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid=".q9x_j7"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="yl-t48f"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="rs:lzuo"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="cys4v4v"
                    >
                        <span data-oid="i7gl_n.">9:41</span>
                        <div className="flex gap-1" data-oid="r-cxyol">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="i3_hgdc"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="3a8-btm"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="erqxypi"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-yellow-600 to-orange-600 text-white"
                        data-oid="_4:iwmv"
                    >
                        <div className="flex items-center justify-between" data-oid="sqxamy4">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="qoo9:c0"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="dkm4z3c"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="h6k.my1"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="9h_1-yg">
                                إعادة جدولة الحجز
                            </h1>
                            <div className="w-6" data-oid="k5q_e.k"></div>
                        </div>
                        <p className="text-center text-orange-100 text-sm mt-1" data-oid="e-zze1h">
                            اختر موعداً جديداً مناسباً لك
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto p-6" data-oid="mi4_-9:">
                        {/* Current Reservation Info */}
                        <div
                            className="bg-red-50 rounded-xl p-4 border border-red-200 mb-6"
                            data-oid="_kxupza"
                        >
                            <h3
                                className="font-bold text-red-800 mb-3 text-right"
                                data-oid="b9.by3z"
                            >
                                الموعد الحالي
                            </h3>
                            <div className="flex items-center gap-3 mb-3" data-oid="kqemil4">
                                <div
                                    className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                    data-oid="zv64rwo"
                                >
                                    {reservation.consultantAvatar}
                                </div>
                                <div className="text-right" data-oid="y58_0bc">
                                    <h4 className="font-bold text-gray-800" data-oid="r2xnuaf">
                                        {reservation.consultantName}
                                    </h4>
                                    <p className="text-sm text-blue-600" data-oid=":gh4gdf">
                                        {reservation.specialty}
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-2 text-sm text-red-700" data-oid="8kh5p7-">
                                <div className="flex justify-between" data-oid="-tglby4">
                                    <span data-oid="gcq8gyy">
                                        {new Date(reservation.originalDate).toLocaleDateString(
                                            'ar-SA',
                                        )}
                                    </span>
                                    <span data-oid="jrl.psq">التاريخ:</span>
                                </div>
                                <div className="flex justify-between" data-oid=".fw1la9">
                                    <span data-oid="6l3ou_2">{reservation.originalTime}</span>
                                    <span data-oid="i3.peqa">الوقت:</span>
                                </div>
                                <div className="flex justify-between" data-oid="k6bobz6">
                                    <span data-oid="sypl2dn">
                                        {reservation.type === 'written'
                                            ? 'استشارة كتابية'
                                            : 'مكالمة صوتية'}
                                    </span>
                                    <span data-oid="78fecgn">النوع:</span>
                                </div>
                            </div>
                        </div>

                        {/* New Date Selection */}
                        <div className="mb-6" data-oid="wh52hox">
                            <h3 className="text-lg font-bold mb-3 text-right" data-oid="n2tjj2-">
                                اختر التاريخ الجديد
                            </h3>
                            <div className="space-y-2" data-oid="aphv-wf">
                                {generateDates()
                                    .slice(0, 7)
                                    .map((date) => (
                                        <label
                                            key={date.value}
                                            className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${
                                                selectedDate === date.value
                                                    ? 'border-yellow-500 bg-yellow-50'
                                                    : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                            data-oid=":iaix08"
                                        >
                                            <input
                                                type="radio"
                                                name="date"
                                                value={date.value}
                                                checked={selectedDate === date.value}
                                                onChange={(e) => setSelectedDate(e.target.value)}
                                                className="text-yellow-600"
                                                data-oid="40-xx:k"
                                            />

                                            <span
                                                className="font-medium text-right"
                                                data-oid="_.tz-:d"
                                            >
                                                {date.label}
                                            </span>
                                        </label>
                                    ))}
                            </div>
                        </div>

                        {/* New Time Selection */}
                        {selectedDate && (
                            <div className="mb-6" data-oid="6ic_9of">
                                <h3
                                    className="text-lg font-bold mb-3 text-right"
                                    data-oid="j9_wx1s"
                                >
                                    اختر الوقت الجديد
                                </h3>
                                <div className="grid grid-cols-2 gap-3" data-oid="f71pzgp">
                                    {availableSlots.map((slot) => (
                                        <button
                                            key={slot}
                                            onClick={() => setSelectedTime(slot)}
                                            className={`p-3 rounded-xl border-2 font-medium transition-all ${
                                                selectedTime === slot
                                                    ? 'border-yellow-500 bg-yellow-500 text-white'
                                                    : 'border-gray-200 hover:border-yellow-300'
                                            }`}
                                            data-oid="q8uos:c"
                                        >
                                            {slot}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Reason for Reschedule */}
                        <div className="mb-6" data-oid="1xn-kwg">
                            <h3 className="text-lg font-bold mb-3 text-right" data-oid="tq76_:k">
                                سبب التغيير (اختياري)
                            </h3>
                            <textarea
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-xl text-right h-20 resize-none"
                                placeholder="اكتب سبب تغيير الموعد..."
                                data-oid="cehvmk6"
                            />
                        </div>

                        {/* Reschedule Summary */}
                        {selectedDate && selectedTime && (
                            <div
                                className="bg-green-50 rounded-xl p-4 border border-green-200 mb-6"
                                data-oid="ld8q0:n"
                            >
                                <h3
                                    className="font-bold text-green-800 mb-3 text-right"
                                    data-oid="6w_w6gm"
                                >
                                    الموعد الجديد
                                </h3>
                                <div
                                    className="space-y-2 text-sm text-green-700 text-right"
                                    data-oid="9v0fs0p"
                                >
                                    <div className="flex justify-between" data-oid="yyn5n9-">
                                        <span data-oid="cw3mp:d">
                                            {
                                                generateDates().find(
                                                    (d) => d.value === selectedDate,
                                                )?.label
                                            }
                                        </span>
                                        <span data-oid="_40z07v">التاريخ:</span>
                                    </div>
                                    <div className="flex justify-between" data-oid="pbj:tiy">
                                        <span data-oid="otj835h">{selectedTime}</span>
                                        <span data-oid="qf_5611">الوقت:</span>
                                    </div>
                                    <div
                                        className="flex justify-between font-bold border-t border-green-300 pt-2"
                                        data-oid="fyibk_f"
                                    >
                                        <span data-oid="_cnypev">مجاناً</span>
                                        <span data-oid="zkawuya">رسوم التغيير:</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="space-y-3" data-oid="wwc2gpt">
                            {selectedDate && selectedTime && (
                                <button
                                    onClick={handleReschedule}
                                    className="w-full bg-gradient-to-r from-yellow-600 to-orange-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
                                    data-oid="eyq4m47"
                                >
                                    تأكيد التغيير
                                </button>
                            )}
                            <button
                                onClick={() => window.history.back()}
                                className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                data-oid="pr3cg:m"
                            >
                                إلغاء
                            </button>
                        </div>

                        {/* Important Notes */}
                        <div
                            className="mt-6 bg-blue-50 rounded-xl p-4 border border-blue-200"
                            data-oid="ujti:gi"
                        >
                            <h3
                                className="font-bold text-blue-800 mb-2 text-right"
                                data-oid="k10aw0-"
                            >
                                ملاحظات مهمة
                            </h3>
                            <ul
                                className="text-sm text-blue-700 space-y-1 text-right"
                                data-oid="migluai"
                            >
                                <li data-oid="gv76h78">
                                    • يمكن تغيير الموعد مجاناً حتى 24 ساعة قبل الموعد
                                </li>
                                <li data-oid="yv848vn">• سيتم إشعار المستشار بالموعد الجديد</li>
                                <li data-oid="n.k1uvu">
                                    • في حالة عدم توفر المستشار، سيتم اقتراح بدائل
                                </li>
                                <li data-oid=".vx-xgb">
                                    • يمكن إلغاء الحجز نهائياً إذا لم تجد موعداً مناسباً
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
