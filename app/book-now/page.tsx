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
            data-oid="nkudonn"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="-u-m_ws"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="0g0y2-0"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="z7j.yn:"
                    >
                        <span data-oid="2lsp__x">9:41</span>
                        <div className="flex gap-1" data-oid="om3vc43">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="xoe_285"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="ntuzt3v"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="rkup-7v"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="zz2.3i-"
                    >
                        <div className="flex items-center justify-between" data-oid="ha2v5xe">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="lpy313h"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="719rgcq"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="4hqn636"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="9v12iz_">
                                احجز الآن
                            </h1>
                            <div className="w-6" data-oid="khvf0r1"></div>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="jd.8lg5">
                            اختر المستشار المناسب لك
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto p-6" data-oid="5hayk_6">
                        {!showBookingForm ? (
                            <>
                                {/* Consultants List */}
                                <div className="space-y-4 mb-6" data-oid="cclk2cr">
                                    {consultants.map((consultant) => (
                                        <div
                                            key={consultant.id}
                                            className={`bg-white rounded-xl p-4 shadow-sm border-2 cursor-pointer transition-all ${
                                                selectedConsultant?.id === consultant.id
                                                    ? 'border-blue-500 bg-blue-50'
                                                    : 'border-gray-100 hover:border-gray-200'
                                            }`}
                                            onClick={() => setSelectedConsultant(consultant)}
                                            data-oid="_luhqq."
                                        >
                                            <div
                                                className="flex items-center justify-between mb-3"
                                                data-oid="98wrj:5"
                                            >
                                                <div
                                                    className="flex items-center gap-3"
                                                    data-oid="6nlu0e_"
                                                >
                                                    <div
                                                        className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                                        data-oid="z24ka6n"
                                                    >
                                                        {consultant.avatar}
                                                    </div>
                                                    <div className="text-right" data-oid="b32m3yq">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid="oyxarvi"
                                                        >
                                                            {consultant.name}
                                                        </h3>
                                                        <p
                                                            className="text-sm text-blue-600 font-medium"
                                                            data-oid=":uj87pe"
                                                        >
                                                            {consultant.specialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block mb-1"
                                                            data-oid="xy3th5."
                                                        >
                                                            {consultant.subspecialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-400"
                                                            data-oid="sa1d01e"
                                                        >
                                                            {consultant.experience}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right" data-oid="7iv2vxk">
                                                    <div
                                                        className="flex items-center gap-1 mb-2"
                                                        data-oid="6n3_-ek"
                                                    >
                                                        <span
                                                            className="text-yellow-500"
                                                            data-oid="at.de:p"
                                                        >
                                                            ⭐
                                                        </span>
                                                        <span
                                                            className="text-sm text-gray-600"
                                                            data-oid="5dghqir"
                                                        >
                                                            {consultant.rating}
                                                        </span>
                                                    </div>
                                                    <div
                                                        className="text-right space-y-1"
                                                        data-oid="ut38n71"
                                                    >
                                                        <div
                                                            className="text-sm text-gray-600"
                                                            data-oid="x_hoe:s"
                                                        >
                                                            <span
                                                                className="font-medium text-blue-600"
                                                                data-oid="-a1ko1-"
                                                            >
                                                                {consultant.writtenPrice} ريال
                                                            </span>
                                                            <span
                                                                className="text-xs"
                                                                data-oid="z74o:do"
                                                            >
                                                                {' '}
                                                                كتابية
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="text-sm text-gray-600"
                                                            data-oid="wnfk1ui"
                                                        >
                                                            <span
                                                                className="font-medium text-blue-600"
                                                                data-oid="fzv3a6m"
                                                            >
                                                                {consultant.voicePrice} ريال
                                                            </span>
                                                            <span
                                                                className="text-xs"
                                                                data-oid="jzhw19t"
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
                                                data-oid="5r7mq25"
                                            >
                                                {consultant.description}
                                            </p>
                                            {selectedConsultant?.id === consultant.id && (
                                                <div className="border-t pt-3" data-oid="yv24hcz">
                                                    <p
                                                        className="text-sm font-medium text-gray-700 mb-2 text-right"
                                                        data-oid="yz0rq8c"
                                                    >
                                                        الأوقات المتاحة اليوم:
                                                    </p>
                                                    <div
                                                        className="flex flex-wrap gap-2 justify-end"
                                                        data-oid="7ezc9wt"
                                                    >
                                                        {consultant.availableSlots.map(
                                                            (slot, index) => (
                                                                <span
                                                                    key={index}
                                                                    className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
                                                                    data-oid="q1u8d8k"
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
                                    <div className="mb-6" data-oid=":e0wi4n">
                                        <h3
                                            className="text-lg font-bold mb-3 text-right"
                                            data-oid="sdp.or2"
                                        >
                                            اختر التاريخ
                                        </h3>
                                        <div className="space-y-2" data-oid="xg44om:">
                                            {generateDates().map((date) => (
                                                <label
                                                    key={date.value}
                                                    className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${
                                                        selectedDate === date.value
                                                            ? 'border-blue-500 bg-blue-50'
                                                            : 'border-gray-200 hover:border-gray-300'
                                                    }`}
                                                    data-oid="6m672v7"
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
                                                        data-oid="43.913-"
                                                    />

                                                    <span
                                                        className="font-medium text-right"
                                                        data-oid="hbe3mq:"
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
                                    <div className="mb-6" data-oid="yx-gmx3">
                                        <h3
                                            className="text-lg font-bold mb-3 text-right"
                                            data-oid="8p4xay:"
                                        >
                                            اختر الوقت
                                        </h3>
                                        <div className="grid grid-cols-2 gap-3" data-oid=":u.vbkw">
                                            {selectedConsultant.availableSlots.map((slot) => (
                                                <button
                                                    key={slot}
                                                    onClick={() => setSelectedTime(slot)}
                                                    className={`p-3 rounded-xl border-2 font-medium transition-all ${
                                                        selectedTime === slot
                                                            ? 'border-blue-500 bg-blue-500 text-white'
                                                            : 'border-gray-200 hover:border-blue-300'
                                                    }`}
                                                    data-oid="fzmeu:j"
                                                >
                                                    {slot}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Consultation Type */}
                                {selectedConsultant && selectedDate && selectedTime && (
                                    <div className="mb-6" data-oid="rbqyuzr">
                                        <h3
                                            className="text-lg font-bold mb-3 text-right"
                                            data-oid="66be-3s"
                                        >
                                            نوع الاستشارة
                                        </h3>
                                        <div className="space-y-3" data-oid="lmdsv-.">
                                            <label
                                                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                                    consultationType === 'written'
                                                        ? 'border-blue-500 bg-blue-50'
                                                        : 'border-gray-200 hover:border-gray-300'
                                                }`}
                                                data-oid="oiposm7"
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
                                                    data-oid="vuvjz2p"
                                                />

                                                <div className="text-right" data-oid="xxbq8fd">
                                                    <div
                                                        className="flex items-center gap-2 mb-1"
                                                        data-oid="f_i:1w5"
                                                    >
                                                        <span
                                                            className="text-lg"
                                                            data-oid="x6cln-3"
                                                        >
                                                            📝
                                                        </span>
                                                        <div
                                                            className="font-medium text-lg"
                                                            data-oid="70jara4"
                                                        >
                                                            استشارة كتابية
                                                        </div>
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="6:q9g77"
                                                    >
                                                        احصل على استشارة مكتوبة مفصلة من المستشار
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 mt-1 font-medium"
                                                        data-oid="5xhe-:1"
                                                    >
                                                        • رد خلال 24 ساعة
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 font-medium"
                                                        data-oid="ze5ygzh"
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
                                                data-oid="nczkhc-"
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
                                                    data-oid="m-7:b9f"
                                                />

                                                <div className="text-right" data-oid="-5c6r0_">
                                                    <div
                                                        className="flex items-center gap-2 mb-1"
                                                        data-oid="t8q07xv"
                                                    >
                                                        <span
                                                            className="text-lg"
                                                            data-oid="i-qe47u"
                                                        >
                                                            📞
                                                        </span>
                                                        <div
                                                            className="font-medium text-lg"
                                                            data-oid="v6cc85_"
                                                        >
                                                            مكالمة صوتية
                                                        </div>
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="swt69lc"
                                                    >
                                                        تحدث مباشرة مع المستشار عبر مكالمة صوتية
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 mt-1 font-medium"
                                                        data-oid="gr84mm-"
                                                    >
                                                        • مكالمة مباشرة في الوقت المحدد
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 font-medium"
                                                        data-oid="k0gvq3n"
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
                                    <div className="mb-6" data-oid="zmp7zdl">
                                        <div
                                            className="bg-blue-50 rounded-xl p-4 border border-blue-200"
                                            data-oid="wrdlp4l"
                                        >
                                            <h3
                                                className="font-bold text-blue-800 mb-3 text-right"
                                                data-oid="im82mkj"
                                            >
                                                ملخص الحجز
                                            </h3>
                                            <div
                                                className="space-y-2 text-sm text-blue-700 text-right"
                                                data-oid="3gm5q.-"
                                            >
                                                <div
                                                    className="flex justify-between"
                                                    data-oid=":zbn242"
                                                >
                                                    <span data-oid="z_2f1xe">
                                                        {selectedConsultant.name}
                                                    </span>
                                                    <span data-oid="_zjzvxb">المستشار:</span>
                                                </div>
                                                <div
                                                    className="flex justify-between"
                                                    data-oid="rk1da.b"
                                                >
                                                    <span data-oid="jl7wr7o">
                                                        {
                                                            generateDates().find(
                                                                (d) => d.value === selectedDate,
                                                            )?.label
                                                        }
                                                    </span>
                                                    <span data-oid="_h2wskk">التاريخ:</span>
                                                </div>
                                                <div
                                                    className="flex justify-between"
                                                    data-oid=":64pfil"
                                                >
                                                    <span data-oid="p:ou-l8">{selectedTime}</span>
                                                    <span data-oid="1pwj-oj">الوقت:</span>
                                                </div>
                                                <div
                                                    className="flex justify-between"
                                                    data-oid="-nqej-i"
                                                >
                                                    <span data-oid="b5-yche">
                                                        {consultationType === 'written'
                                                            ? 'استشارة كتابية'
                                                            : 'مكالمة صوتية'}
                                                    </span>
                                                    <span data-oid="wycy40n">النوع:</span>
                                                </div>
                                                <div
                                                    className="flex justify-between font-bold border-t border-blue-300 pt-2"
                                                    data-oid="2_qa0kd"
                                                >
                                                    <span data-oid="ors.j-f">
                                                        {consultationType === 'written'
                                                            ? selectedConsultant.writtenPrice
                                                            : selectedConsultant.voicePrice}{' '}
                                                        ريال
                                                    </span>
                                                    <span data-oid="zijgfm2">المجموع:</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Book Button */}
                                {selectedConsultant && selectedDate && selectedTime && (
                                    <div className="space-y-3" data-oid="8u9y_-:">
                                        <button
                                            onClick={handleBooking}
                                            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-semibold text-base shadow-md hover:shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-[1.02]"
                                            data-oid="m8t4nqw"
                                        >
                                            تأكيد الحجز -{' '}
                                            {consultationType === 'written'
                                                ? selectedConsultant.writtenPrice
                                                : selectedConsultant.voicePrice}{' '}
                                            ريال
                                        </button>
                                        <div className="flex gap-3" data-oid=":9j1o38">
                                            <button
                                                onClick={() =>
                                                    (window.location.href = '/consultant-profile')
                                                }
                                                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium"
                                                data-oid="tk8uaza"
                                            >
                                                الملف الشخصي
                                            </button>
                                            <button
                                                onClick={() => (window.location.href = '/chat')}
                                                className="flex-1 bg-green-100 text-green-700 py-3 rounded-xl font-medium"
                                                data-oid="fm.qi:8"
                                            >
                                                تواصل أولاً
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            /* Booking Form */
                            <div className="space-y-6" data-oid="_j:2lh0">
                                <div
                                    className="bg-blue-50 rounded-xl p-4 border border-blue-200"
                                    data-oid="b.ibk12"
                                >
                                    <h3
                                        className="font-bold text-blue-800 mb-2 text-right"
                                        data-oid="8b8s4hc"
                                    >
                                        ملخص الحجز
                                    </h3>
                                    <div
                                        className="text-sm text-blue-700 text-right space-y-1"
                                        data-oid="2ozq781"
                                    >
                                        <p data-oid="766hy0i">
                                            <strong data-oid="phsg5pe">المستشار:</strong>{' '}
                                            {selectedConsultant?.name}
                                        </p>
                                        <p data-oid="6x40eve">
                                            <strong data-oid="vms3obr">التاريخ:</strong>{' '}
                                            {
                                                generateDates().find(
                                                    (d) => d.value === selectedDate,
                                                )?.label
                                            }
                                        </p>
                                        <p data-oid="kk87zkr">
                                            <strong data-oid="8-a9cu5">الوقت:</strong>{' '}
                                            {selectedTime}
                                        </p>
                                        <p data-oid="ozvsof5">
                                            <strong data-oid="fd5-lna">نوع الاستشارة:</strong>{' '}
                                            {consultationType === 'written'
                                                ? 'استشارة كتابية'
                                                : 'مكالمة صوتية'}
                                        </p>
                                        <p data-oid="mmi-snn">
                                            <strong data-oid="ltzmr_f">التكلفة:</strong>{' '}
                                            {consultationType === 'written'
                                                ? selectedConsultant?.writtenPrice
                                                : selectedConsultant?.voicePrice}{' '}
                                            ريال
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4" data-oid="y0vsm-p">
                                    <div data-oid="gazidfb">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="h2xtcu9"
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
                                            data-oid="uxg52s:"
                                        />
                                    </div>

                                    <div data-oid="3vvrnlm">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="bif_v73"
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
                                            data-oid="l--n3xs"
                                        />
                                    </div>

                                    <div data-oid="soaizrs">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="xcpwb:_"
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
                                            data-oid="-o.x-kd"
                                        />
                                    </div>

                                    <div data-oid="_dsn_qz">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="9u-lj6k"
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
                                            data-oid="9t-fucc"
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-3" data-oid="nq.rg3u">
                                    <button
                                        onClick={() => setShowBookingForm(false)}
                                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                        data-oid="g-u.a3:"
                                    >
                                        رجوع
                                    </button>
                                    <button
                                        onClick={confirmBooking}
                                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2.5 rounded-lg font-semibold text-sm hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
                                        data-oid="mn77xln"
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
