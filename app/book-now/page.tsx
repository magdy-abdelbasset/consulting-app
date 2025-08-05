'use client';

import { useState } from 'react';

interface Consultant {
    id: number;
    name: string;
    specialty: string;
    subspecialty: string;
    rating: string;
    writtenPrice: string;
    voicePrice: string;
    avatar: string;
    experience: string;
    description: string;
    availableSlots: string[];
}

const consultants: Consultant[] = [
    {
        id: 1,
        name: 'د. أحمد محمد',
        specialty: 'استشاري قانوني',
        subspecialty: 'القانون التجاري',
        rating: '4.9',
        writtenPrice: '100',
        voicePrice: '200',
        avatar: 'أ',
        experience: '15 سنة خبرة',
        description: 'متخصص في القانون التجاري والمدني مع خبرة واسعة في حل النزاعات',
        availableSlots: ['10:00 ص', '2:00 م', '4:00 م', '6:00 م'],
    },
    {
        id: 2,
        name: 'د. فاطمة علي',
        specialty: 'استشارية طبية',
        subspecialty: 'الطب الباطني',
        rating: '4.8',
        writtenPrice: '120',
        voicePrice: '250',
        avatar: 'ف',
        experience: '12 سنة خبرة',
        description: 'طبيبة باطنية متخصصة في الأمراض المزمنة والتشخيص المبكر',
        availableSlots: ['9:00 ص', '11:00 ص', '3:00 م', '5:00 م'],
    },
    {
        id: 3,
        name: 'م. سارة أحمد',
        specialty: 'استشارية تقنية',
        subspecialty: 'تطوير التطبيقات',
        rating: '4.7',
        writtenPrice: '80',
        voicePrice: '160',
        avatar: 'س',
        experience: '8 سنوات خبرة',
        description: 'مهندسة برمجيات متخصصة في تطوير التطبيقات والحلول التقنية',
        availableSlots: ['1:00 م', '3:00 م', '7:00 م', '9:00 م'],
    },
    {
        id: 4,
        name: 'د. محمد حسن',
        specialty: 'استشاري مالي',
        subspecialty: 'الاستثمار والأسواق المالية',
        rating: '4.9',
        writtenPrice: '110',
        voicePrice: '220',
        avatar: 'م',
        experience: '20 سنة خبرة',
        description: 'خبير في الاستثمار والتخطيط المالي وإدارة المحافظ الاستثمارية',
        availableSlots: ['8:00 ص', '12:00 م', '4:00 م', '8:00 م'],
    },
];

export default function BookNowPage() {
    const [selectedConsultant, setSelectedConsultant] = useState<Consultant | null>(null);
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');
    const [consultationType, setConsultationType] = useState('written');
    const [showBookingForm, setShowBookingForm] = useState(false);
    const [bookingConfirmed, setBookingConfirmed] = useState(false);
    const [confirmedBookingId, setConfirmedBookingId] = useState('');
    const [bookingDetails, setBookingDetails] = useState({
        name: '',
        phone: '',
        email: '',
        description: '',
    });

    const handleBooking = () => {
        if (!selectedConsultant || !selectedDate || !selectedTime) {
            alert('يرجى اختيار المستشار والتاريخ والوقت');
            return;
        }
        setShowBookingForm(true);
    };

    const confirmBooking = () => {
        if (!bookingDetails.name || !bookingDetails.phone) {
            alert('يرجى ملء البيانات المطلوبة');
            return;
        }

        // Show success message with booking details
        const bookingId = Math.random().toString(36).substr(2, 9).toUpperCase();
        const selectedDateLabel = generateDates().find((d) => d.value === selectedDate)?.label;

        alert(`✅ تم تأكيد حجزك بنجاح!

📋 تفاصيل الحجز:
• رقم الحجز: ${bookingId}
• المستشار: ${selectedConsultant?.name}
• التاريخ: ${selectedDateLabel}
• الوقت: ${selectedTime}
• نوع الاستشارة: ${consultationType === 'written' ? 'استشارة كتابية' : 'مكالمة صوتية'}
• التكلفة: ${consultationType === 'written' ? selectedConsultant?.writtenPrice : selectedConsultant?.voicePrice} ريال

📱 سيتم التواصل معك على رقم: ${bookingDetails.phone}
📧 وإرسال تفاصيل الحجز على: ${bookingDetails.email || 'لم يتم تقديم بريد إلكتروني'}

⏰ يرجى الاحتفاظ برقم الحجز للمراجعة`);

        // Redirect to my reservations page
        setTimeout(() => {
            window.location.href = '/my-reservations';
        }, 2000);
    };

    const generateDates = () => {
        const dates = [];
        const today = new Date();
        for (let i = 1; i <= 7; i++) {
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

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="q662blo"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="2oc1k59"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="_ztm376"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="rjruhom"
                    >
                        <span data-oid="-dn5c0e">9:41</span>
                        <div className="flex gap-1" data-oid="vogks4j">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="xnwb:mq"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid=".trwlv4"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="4cehzap"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="19xxkn9"
                    >
                        <div className="flex items-center justify-between" data-oid="hbw:out">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="eqp5qvd"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="r72_fli"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="e5el9c1"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="nr5a4dk">
                                احجز الآن
                            </h1>
                            <div className="w-6" data-oid="tiijk19"></div>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="z0mi-l.">
                            اختر المستشار المناسب لك
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto p-6" data-oid="vntnsgx">
                        {!showBookingForm ? (
                            <>
                                {/* Consultants List */}
                                <div className="space-y-4 mb-6" data-oid=":6:_tev">
                                    {consultants.map((consultant) => (
                                        <div
                                            key={consultant.id}
                                            className={`bg-white rounded-xl p-4 shadow-sm border-2 cursor-pointer transition-all ${
                                                selectedConsultant?.id === consultant.id
                                                    ? 'border-blue-500 bg-blue-50'
                                                    : 'border-gray-100 hover:border-gray-200'
                                            }`}
                                            onClick={() => setSelectedConsultant(consultant)}
                                            data-oid="2374d1i"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-3"
                                                data-oid="0q8-fju"
                                            >
                                                <div
                                                    className="flex items-center gap-3"
                                                    data-oid="gy9tfgm"
                                                >
                                                    <div
                                                        className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                                        data-oid="01mi5ep"
                                                    >
                                                        {consultant.avatar}
                                                    </div>
                                                    <div className="text-right" data-oid="tx:2z7m">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid="b3:cler"
                                                        >
                                                            {consultant.name}
                                                        </h3>
                                                        <p
                                                            className="text-sm text-blue-600 font-medium"
                                                            data-oid="wregc0e"
                                                        >
                                                            {consultant.specialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block mb-1"
                                                            data-oid="nert6e4"
                                                        >
                                                            {consultant.subspecialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-400"
                                                            data-oid="0x9omfl"
                                                        >
                                                            {consultant.experience}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right" data-oid="q43j_9n">
                                                    <div
                                                        className="flex items-center gap-1 mb-2"
                                                        data-oid="9o-ds_3"
                                                    >
                                                        <span
                                                            className="text-yellow-500"
                                                            data-oid="ptqwf0m"
                                                        >
                                                            ⭐
                                                        </span>
                                                        <span
                                                            className="text-sm text-gray-600"
                                                            data-oid="hnn67kt"
                                                        >
                                                            {consultant.rating}
                                                        </span>
                                                    </div>
                                                    <div
                                                        className="text-right space-y-1"
                                                        data-oid="sh9d61h"
                                                    >
                                                        <div
                                                            className="text-sm text-gray-600"
                                                            data-oid=":akg8w0"
                                                        >
                                                            <span
                                                                className="font-medium text-blue-600"
                                                                data-oid=".4t:.4j"
                                                            >
                                                                {consultant.writtenPrice} ريال
                                                            </span>
                                                            <span
                                                                className="text-xs"
                                                                data-oid="zfit2ul"
                                                            >
                                                                {' '}
                                                                كتابية
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="text-sm text-gray-600"
                                                            data-oid="ez_xa83"
                                                        >
                                                            <span
                                                                className="font-medium text-blue-600"
                                                                data-oid=":e8:tql"
                                                            >
                                                                {consultant.voicePrice} ريال
                                                            </span>
                                                            <span
                                                                className="text-xs"
                                                                data-oid="ug8hyrz"
                                                            >
                                                                {' '}
                                                                صوتية
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <p
                                                className="text-sm text-gray-600 text-right mb-3"
                                                data-oid="s8t2qyg"
                                            >
                                                {consultant.description}
                                            </p>
                                            {selectedConsultant?.id === consultant.id && (
                                                <div className="border-t pt-3" data-oid="q67cb-5">
                                                    <p
                                                        className="text-sm font-medium text-gray-700 mb-2 text-right"
                                                        data-oid="w2g_hvx"
                                                    >
                                                        الأوقات المتاحة اليوم:
                                                    </p>
                                                    <div
                                                        className="flex flex-wrap gap-2 justify-end"
                                                        data-oid="l1ghyg4"
                                                    >
                                                        {consultant.availableSlots.map(
                                                            (slot, index) => (
                                                                <span
                                                                    key={index}
                                                                    className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
                                                                    data-oid="9g08lic"
                                                                >
                                                                    {slot}
                                                                </span>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* Date Selection */}
                                {selectedConsultant && (
                                    <div className="mb-6" data-oid="ssro0d2">
                                        <h3
                                            className="text-lg font-bold mb-3 text-right"
                                            data-oid="sq46grz"
                                        >
                                            اختر التاريخ
                                        </h3>
                                        <div className="space-y-2" data-oid="kqf16ro">
                                            {generateDates().map((date) => (
                                                <label
                                                    key={date.value}
                                                    className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${
                                                        selectedDate === date.value
                                                            ? 'border-blue-500 bg-blue-50'
                                                            : 'border-gray-200 hover:border-gray-300'
                                                    }`}
                                                    data-oid="-11qr-l"
                                                >
                                                    <input
                                                        type="radio"
                                                        name="date"
                                                        value={date.value}
                                                        checked={selectedDate === date.value}
                                                        onChange={(e) =>
                                                            setSelectedDate(e.target.value)
                                                        }
                                                        className="text-blue-600"
                                                        data-oid="cmmbb:2"
                                                    />

                                                    <span
                                                        className="font-medium text-right"
                                                        data-oid="r4iut5j"
                                                    >
                                                        {date.label}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Time Selection */}
                                {selectedConsultant && selectedDate && (
                                    <div className="mb-6" data-oid=".:wppi5">
                                        <h3
                                            className="text-lg font-bold mb-3 text-right"
                                            data-oid="qriv-k4"
                                        >
                                            اختر الوقت
                                        </h3>
                                        <div className="grid grid-cols-2 gap-3" data-oid="2v:fp6t">
                                            {selectedConsultant.availableSlots.map((slot) => (
                                                <button
                                                    key={slot}
                                                    onClick={() => setSelectedTime(slot)}
                                                    className={`p-3 rounded-xl border-2 font-medium transition-all ${
                                                        selectedTime === slot
                                                            ? 'border-blue-500 bg-blue-500 text-white'
                                                            : 'border-gray-200 hover:border-blue-300'
                                                    }`}
                                                    data-oid="87ey:vi"
                                                >
                                                    {slot}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Consultation Type */}
                                {selectedConsultant && selectedDate && selectedTime && (
                                    <div className="mb-6" data-oid="hh.a72r">
                                        <h3
                                            className="text-lg font-bold mb-3 text-right"
                                            data-oid="eq-bb8b"
                                        >
                                            نوع الاستشارة
                                        </h3>
                                        <div className="space-y-3" data-oid="5ixgldf">
                                            <label
                                                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                                    consultationType === 'written'
                                                        ? 'border-blue-500 bg-blue-50'
                                                        : 'border-gray-200 hover:border-gray-300'
                                                }`}
                                                data-oid="r:ayoyn"
                                            >
                                                <input
                                                    type="radio"
                                                    name="consultationType"
                                                    value="written"
                                                    checked={consultationType === 'written'}
                                                    onChange={(e) =>
                                                        setConsultationType(e.target.value)
                                                    }
                                                    className="text-blue-600"
                                                    data-oid="pm2hgpr"
                                                />

                                                <div className="text-right" data-oid="dup19pd">
                                                    <div
                                                        className="flex items-center gap-2 mb-1"
                                                        data-oid="n:ao1tx"
                                                    >
                                                        <span
                                                            className="text-lg"
                                                            data-oid="q9_2ky2"
                                                        >
                                                            📝
                                                        </span>
                                                        <div
                                                            className="font-medium text-lg"
                                                            data-oid="tc6.2z7"
                                                        >
                                                            استشارة كتابية
                                                        </div>
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="w_j0ajo"
                                                    >
                                                        احصل على استشارة مكتوبة مفصلة من المستشار
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 mt-1 font-medium"
                                                        data-oid="2c4tkhs"
                                                    >
                                                        • رد خلال 24 ساعة
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 font-medium"
                                                        data-oid="pwq3dyl"
                                                    >
                                                        • تقرير مفصل ومكتوب
                                                    </div>
                                                </div>
                                            </label>
                                            <label
                                                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                                    consultationType === 'voice'
                                                        ? 'border-blue-500 bg-blue-50'
                                                        : 'border-gray-200 hover:border-gray-300'
                                                }`}
                                                data-oid="ev.g1fr"
                                            >
                                                <input
                                                    type="radio"
                                                    name="consultationType"
                                                    value="voice"
                                                    checked={consultationType === 'voice'}
                                                    onChange={(e) =>
                                                        setConsultationType(e.target.value)
                                                    }
                                                    className="text-blue-600"
                                                    data-oid="s5g.84z"
                                                />

                                                <div className="text-right" data-oid="7b7hlow">
                                                    <div
                                                        className="flex items-center gap-2 mb-1"
                                                        data-oid="tcdmtx8"
                                                    >
                                                        <span
                                                            className="text-lg"
                                                            data-oid="6q8rmid"
                                                        >
                                                            📞
                                                        </span>
                                                        <div
                                                            className="font-medium text-lg"
                                                            data-oid="6iabr:b"
                                                        >
                                                            مكالمة صوتية
                                                        </div>
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="4ix8qmy"
                                                    >
                                                        تحدث مباشرة مع المستشار عبر مكالمة صوتية
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 mt-1 font-medium"
                                                        data-oid="hmbwczd"
                                                    >
                                                        • مكالمة مباشرة في الوقت المحدد
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 font-medium"
                                                        data-oid="19pc5od"
                                                    >
                                                        • مدة المكالمة: 30 دقيقة
                                                    </div>
                                                </div>
                                            </label>
                                        </div>
                                    </div>
                                )}

                                {/* Booking Summary */}
                                {selectedConsultant && selectedDate && selectedTime && (
                                    <div className="mb-6" data-oid="booking-summary">
                                        <div
                                            className="bg-blue-50 rounded-xl p-4 border border-blue-200"
                                            data-oid="1rntqr7"
                                        >
                                            <h3
                                                className="font-bold text-blue-800 mb-3 text-right"
                                                data-oid="9s8ad2e"
                                            >
                                                ملخص الحجز
                                            </h3>
                                            <div
                                                className="space-y-2 text-sm text-blue-700 text-right"
                                                data-oid="eui_:2n"
                                            >
                                                <div
                                                    className="flex justify-between"
                                                    data-oid=":1.d:0-"
                                                >
                                                    <span data-oid="7t.o1ib">
                                                        {selectedConsultant.name}
                                                    </span>
                                                    <span data-oid="kb.jupl">المستشار:</span>
                                                </div>
                                                <div
                                                    className="flex justify-between"
                                                    data-oid="5jqy67r"
                                                >
                                                    <span data-oid="at0s248">
                                                        {
                                                            generateDates().find(
                                                                (d) => d.value === selectedDate,
                                                            )?.label
                                                        }
                                                    </span>
                                                    <span data-oid="5jp.pbe">التاريخ:</span>
                                                </div>
                                                <div
                                                    className="flex justify-between"
                                                    data-oid="be0ju5h"
                                                >
                                                    <span data-oid="z-9ju_k">{selectedTime}</span>
                                                    <span data-oid="hxjkpeq">الوقت:</span>
                                                </div>
                                                <div
                                                    className="flex justify-between"
                                                    data-oid="k10byrh"
                                                >
                                                    <span data-oid="o3kbirm">
                                                        {consultationType === 'written'
                                                            ? 'استشارة كتابية'
                                                            : 'مكالمة صوتية'}
                                                    </span>
                                                    <span data-oid="-vss948">النوع:</span>
                                                </div>
                                                <div
                                                    className="flex justify-between font-bold border-t border-blue-300 pt-2"
                                                    data-oid="zs.-yjx"
                                                >
                                                    <span data-oid="juse4t:">
                                                        {consultationType === 'written'
                                                            ? selectedConsultant.writtenPrice
                                                            : selectedConsultant.voicePrice}{' '}
                                                        ريال
                                                    </span>
                                                    <span data-oid="fpzxc.s">المجموع:</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Book Button */}
                                {selectedConsultant && selectedDate && selectedTime && (
                                    <div className="space-y-3" data-oid="booking-actions">
                                        <button
                                            onClick={handleBooking}
                                            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-semibold text-base shadow-md hover:shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-[1.02]"
                                            data-oid="iq3dpkf"
                                        >
                                            تأكيد الحجز -{' '}
                                            {consultationType === 'written'
                                                ? selectedConsultant.writtenPrice
                                                : selectedConsultant.voicePrice}{' '}
                                            ريال
                                        </button>
                                        <div className="flex gap-3" data-oid="hhlye:d">
                                            <button
                                                onClick={() =>
                                                    (window.location.href = '/consultant-profile')
                                                }
                                                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium"
                                                data-oid="e74_di9"
                                            >
                                                الملف الشخصي
                                            </button>
                                            <button
                                                onClick={() => (window.location.href = '/chat')}
                                                className="flex-1 bg-green-100 text-green-700 py-3 rounded-xl font-medium"
                                                data-oid="ihds0.h"
                                            >
                                                تواصل أولاً
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            /* Booking Form */
                            <div className="space-y-6" data-oid="tut3goj">
                                <div
                                    className="bg-blue-50 rounded-xl p-4 border border-blue-200"
                                    data-oid="ybpeg9z"
                                >
                                    <h3
                                        className="font-bold text-blue-800 mb-2 text-right"
                                        data-oid="2wx7r:w"
                                    >
                                        ملخص الحجز
                                    </h3>
                                    <div
                                        className="text-sm text-blue-700 text-right space-y-1"
                                        data-oid="f451w_."
                                    >
                                        <p data-oid="75gl.lo">
                                            <strong data-oid="6tu.a8h">المستشار:</strong>{' '}
                                            {selectedConsultant?.name}
                                        </p>
                                        <p data-oid="dq2-6nn">
                                            <strong data-oid="k93adsp">التاريخ:</strong>{' '}
                                            {
                                                generateDates().find(
                                                    (d) => d.value === selectedDate,
                                                )?.label
                                            }
                                        </p>
                                        <p data-oid="vax8k7e">
                                            <strong data-oid="u5rnubf">الوقت:</strong>{' '}
                                            {selectedTime}
                                        </p>
                                        <p data-oid="l7gj9v4">
                                            <strong data-oid="85kp3v-">نوع الاستشارة:</strong>{' '}
                                            {consultationType === 'written'
                                                ? 'استشارة كتابية'
                                                : 'مكالمة صوتية'}
                                        </p>
                                        <p data-oid="rli4h--">
                                            <strong data-oid="v0o371n">التكلفة:</strong>{' '}
                                            {consultationType === 'written'
                                                ? selectedConsultant?.writtenPrice
                                                : selectedConsultant?.voicePrice}{' '}
                                            ريال
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4" data-oid="s7d5ll4">
                                    <div data-oid="r02u3b6">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="1id49.9"
                                        >
                                            الاسم الكامل *
                                        </label>
                                        <input
                                            type="text"
                                            value={bookingDetails.name}
                                            onChange={(e) =>
                                                setBookingDetails({
                                                    ...bookingDetails,
                                                    name: e.target.value,
                                                })
                                            }
                                            className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                            placeholder="أدخل اسمك الكامل"
                                            data-oid="4iuqh:g"
                                        />
                                    </div>

                                    <div data-oid="4fpe87s">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="v53f2eg"
                                        >
                                            رقم الهاتف *
                                        </label>
                                        <input
                                            type="tel"
                                            value={bookingDetails.phone}
                                            onChange={(e) =>
                                                setBookingDetails({
                                                    ...bookingDetails,
                                                    phone: e.target.value,
                                                })
                                            }
                                            className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                            placeholder="05xxxxxxxx"
                                            data-oid="8mci0qw"
                                        />
                                    </div>

                                    <div data-oid="5jrab77">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="nxczqkp"
                                        >
                                            البريد الإلكتروني
                                        </label>
                                        <input
                                            type="email"
                                            value={bookingDetails.email}
                                            onChange={(e) =>
                                                setBookingDetails({
                                                    ...bookingDetails,
                                                    email: e.target.value,
                                                })
                                            }
                                            className="w-full p-3 border border-gray-300 rounded-xl text-right"
                                            placeholder="example@email.com"
                                            data-oid="axz1zah"
                                        />
                                    </div>

                                    <div data-oid="t1tcylp">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid=":ulu21b"
                                        >
                                            وصف موجز للاستشارة
                                        </label>
                                        <textarea
                                            value={bookingDetails.description}
                                            onChange={(e) =>
                                                setBookingDetails({
                                                    ...bookingDetails,
                                                    description: e.target.value,
                                                })
                                            }
                                            className="w-full p-3 border border-gray-300 rounded-xl text-right h-24 resize-none"
                                            placeholder="اكتب وصفاً موجزاً عن موضوع الاستشارة..."
                                            data-oid="zi4:bx-"
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-3" data-oid="cwrcfhi">
                                    <button
                                        onClick={() => setShowBookingForm(false)}
                                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                        data-oid="p-uk-te"
                                    >
                                        رجوع
                                    </button>
                                    <button
                                        onClick={confirmBooking}
                                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2.5 rounded-lg font-semibold text-sm hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
                                        data-oid="a6i.v17"
                                    >
                                        تأكيد الحجز
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
