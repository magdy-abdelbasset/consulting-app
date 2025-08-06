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
            data-oid="727nzkp"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="d60mkiu"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="mofg1-."
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="v08.q54"
                    >
                        <span data-oid="w3n0c9j">9:41</span>
                        <div className="flex gap-1" data-oid="kj23f73">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="bqd.cqx"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="qvek5_1"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="ir8alh4"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-yellow-600 to-orange-600 text-white"
                        data-oid="4-kkym1"
                    >
                        <div className="flex items-center justify-between" data-oid="4e2pp96">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="e0ndgib"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="irr:jjw"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="3d.xsws"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="knew8wx">
                                إعادة جدولة الحجز
                            </h1>
                            <div className="w-6" data-oid="82pc2fg"></div>
                        </div>
                        <p className="text-center text-orange-100 text-sm mt-1" data-oid="o3lgl7-">
                            اختر موعداً جديداً مناسباً لك
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto p-6" data-oid="i_i82ks">
                        {/* Current Reservation Info */}
                        <div
                            className="bg-red-50 rounded-xl p-4 border border-red-200 mb-6"
                            data-oid="99p3:wq"
                        >
                            <h3
                                className="font-bold text-red-800 mb-3 text-right"
                                data-oid="2i81mq2"
                            >
                                الموعد الحالي
                            </h3>
                            <div className="flex items-center gap-3 mb-3" data-oid="r4iq:ac">
                                <div
                                    className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                    data-oid="rcl:79s"
                                >
                                    {reservation.consultantAvatar}
                                </div>
                                <div className="text-right" data-oid="whw_l-:">
                                    <h4 className="font-bold text-gray-800" data-oid="g8ro14:">
                                        {reservation.consultantName}
                                    </h4>
                                    <p className="text-sm text-blue-600" data-oid="w6:04r6">
                                        {reservation.specialty}
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-2 text-sm text-red-700" data-oid="y.oc1tf">
                                <div className="flex justify-between" data-oid="5eja7o5">
                                    <span data-oid="ev3duc0">
                                        {new Date(reservation.originalDate).toLocaleDateString(
                                            'ar-SA',
                                        )}
                                    </span>
                                    <span data-oid=".sa1-gj">التاريخ:</span>
                                </div>
                                <div className="flex justify-between" data-oid="69uf:xt">
                                    <span data-oid="p4.jm1b">{reservation.originalTime}</span>
                                    <span data-oid="pypk4rl">الوقت:</span>
                                </div>
                                <div className="flex justify-between" data-oid="bic57g1">
                                    <span data-oid="y4qp5sp">
                                        {reservation.type === 'written'
                                            ? 'استشارة كتابية'
                                            : 'مكالمة صوتية'}
                                    </span>
                                    <span data-oid="k2kg1eb">النوع:</span>
                                </div>
                            </div>
                        </div>

                        {/* New Date Selection */}
                        <div className="mb-6" data-oid="45hzwq6">
                            <h3 className="text-lg font-bold mb-3 text-right" data-oid="ldslzr3">
                                اختر التاريخ الجديد
                            </h3>
                            <div className="space-y-2" data-oid="v0p2rm6">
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
                                            data-oid="fthdz2r"
                                        >
                                            <input
                                                type="radio"
                                                name="date"
                                                value={date.value}
                                                checked={selectedDate === date.value}
                                                onChange={(e) => setSelectedDate(e.target.value)}
                                                className="text-yellow-600"
                                                data-oid="m7.o-nl"
                                            />

                                            <span
                                                className="font-medium text-right"
                                                data-oid="l._-rwh"
                                            >
                                                {date.label}
                                            </span>
                                        </label>
                                    ))}
                            </div>
                        </div>

                        {/* New Time Selection */}
                        {selectedDate && (
                            <div className="mb-6" data-oid="zrskp5l">
                                <h3
                                    className="text-lg font-bold mb-3 text-right"
                                    data-oid="ebw8r8a"
                                >
                                    اختر الوقت الجديد
                                </h3>
                                <div className="grid grid-cols-2 gap-3" data-oid=":4r20cp">
                                    {availableSlots.map((slot) => (
                                        <button
                                            key={slot}
                                            onClick={() => setSelectedTime(slot)}
                                            className={`p-3 rounded-xl border-2 font-medium transition-all ${
                                                selectedTime === slot
                                                    ? 'border-yellow-500 bg-yellow-500 text-white'
                                                    : 'border-gray-200 hover:border-yellow-300'
                                            }`}
                                            data-oid="4c9x1ss"
                                        >
                                            {slot}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Reason for Reschedule */}
                        <div className="mb-6" data-oid="fvuox70">
                            <h3 className="text-lg font-bold mb-3 text-right" data-oid="x0ffeiv">
                                سبب التغيير (اختياري)
                            </h3>
                            <textarea
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-xl text-right h-20 resize-none"
                                placeholder="اكتب سبب تغيير الموعد..."
                                data-oid="riq:pgw"
                            />
                        </div>

                        {/* Reschedule Summary */}
                        {selectedDate && selectedTime && (
                            <div
                                className="bg-green-50 rounded-xl p-4 border border-green-200 mb-6"
                                data-oid="_:93g2r"
                            >
                                <h3
                                    className="font-bold text-green-800 mb-3 text-right"
                                    data-oid="g3y2h1n"
                                >
                                    الموعد الجديد
                                </h3>
                                <div
                                    className="space-y-2 text-sm text-green-700 text-right"
                                    data-oid="72q-r0e"
                                >
                                    <div className="flex justify-between" data-oid="-b4t43t">
                                        <span data-oid="k9xgbms">
                                            {
                                                generateDates().find(
                                                    (d) => d.value === selectedDate,
                                                )?.label
                                            }
                                        </span>
                                        <span data-oid="2kavup0">التاريخ:</span>
                                    </div>
                                    <div className="flex justify-between" data-oid="f:4lm.h">
                                        <span data-oid="2pqqaqs">{selectedTime}</span>
                                        <span data-oid="a-1_joh">الوقت:</span>
                                    </div>
                                    <div
                                        className="flex justify-between font-bold border-t border-green-300 pt-2"
                                        data-oid="9nu_myg"
                                    >
                                        <span data-oid="pke03-z">مجاناً</span>
                                        <span data-oid="4baqopr">رسوم التغيير:</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="space-y-3" data-oid="f3gkhcq">
                            {selectedDate && selectedTime && (
                                <button
                                    onClick={handleReschedule}
                                    className="w-full bg-gradient-to-r from-yellow-600 to-orange-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
                                    data-oid="tx:5e:x"
                                >
                                    تأكيد التغيير
                                </button>
                            )}
                            <button
                                onClick={() => window.history.back()}
                                className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                data-oid="wa2ppfm"
                            >
                                إلغاء
                            </button>
                        </div>

                        {/* Important Notes */}
                        <div
                            className="mt-6 bg-blue-50 rounded-xl p-4 border border-blue-200"
                            data-oid="pthsx2l"
                        >
                            <h3
                                className="font-bold text-blue-800 mb-2 text-right"
                                data-oid="fl0gkp:"
                            >
                                ملاحظات مهمة
                            </h3>
                            <ul
                                className="text-sm text-blue-700 space-y-1 text-right"
                                data-oid="_zbcxm4"
                            >
                                <li data-oid="77wgtkr">
                                    • يمكن تغيير الموعد مجاناً حتى 24 ساعة قبل الموعد
                                </li>
                                <li data-oid="ppgejyx">• سيتم إشعار المستشار بالموعد الجديد</li>
                                <li data-oid="4a2_o4p">
                                    • في حالة عدم توفر المستشار، سيتم اقتراح بدائل
                                </li>
                                <li data-oid="q0u.j-_">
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
