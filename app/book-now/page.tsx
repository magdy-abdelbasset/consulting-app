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
            data-oid="osotlk6"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="6qnu7-f"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="p:lf:z8"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="ssthal:"
                    >
                        <span data-oid="6hfmoeu">9:41</span>
                        <div className="flex gap-1" data-oid="yl:48l3">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="kev.6:l"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="zypwlhk"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="mrgdl_a"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="6qlq_o2"
                    >
                        <div className="flex items-center justify-between" data-oid="hsv8poh">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="rbm.l5d"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="602mkj6"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="s2f8pmz"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="g7dh11w">
                                احجز الآن
                            </h1>
                            <div className="w-6" data-oid="y9_bv_7"></div>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="h45g06r">
                            اختر المستشار المناسب لك
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto p-6" data-oid="c.xqdhb">
                        {!showBookingForm ? (
                            <>
                                {/* Consultants List */}
                                <div className="space-y-4 mb-6" data-oid="bi-..6d">
                                    {consultants.map((consultant) => (
                                        <div
                                            key={consultant.id}
                                            className={`bg-white rounded-xl p-4 shadow-sm border-2 cursor-pointer transition-all ${
                                                selectedConsultant?.id === consultant.id
                                                    ? 'border-blue-500 bg-blue-50'
                                                    : 'border-gray-100 hover:border-gray-200'
                                            }`}
                                            onClick={() => setSelectedConsultant(consultant)}
                                            data-oid="cjuho1c"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-3"
                                                data-oid="thrw.wq"
                                            >
                                                <div
                                                    className="flex items-center gap-3"
                                                    data-oid="2v7j-.s"
                                                >
                                                    <div
                                                        className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                                        data-oid="::ybmlv"
                                                    >
                                                        {consultant.avatar}
                                                    </div>
                                                    <div className="text-right" data-oid="4sr7_s6">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid="hy8su0m"
                                                        >
                                                            {consultant.name}
                                                        </h3>
                                                        <p
                                                            className="text-sm text-blue-600 font-medium"
                                                            data-oid="v3_zy1l"
                                                        >
                                                            {consultant.specialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block mb-1"
                                                            data-oid="xv1zfn1"
                                                        >
                                                            {consultant.subspecialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-400"
                                                            data-oid="nifv6f6"
                                                        >
                                                            {consultant.experience}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right" data-oid="rm98eyk">
                                                    <div
                                                        className="flex items-center gap-1 mb-2"
                                                        data-oid="f42rl1y"
                                                    >
                                                        <span
                                                            className="text-yellow-500"
                                                            data-oid="n8e11:-"
                                                        >
                                                            ⭐
                                                        </span>
                                                        <span
                                                            className="text-sm text-gray-600"
                                                            data-oid="5t10vq:"
                                                        >
                                                            {consultant.rating}
                                                        </span>
                                                    </div>
                                                    <div
                                                        className="text-right space-y-1"
                                                        data-oid="mf_q6sw"
                                                    >
                                                        <div
                                                            className="text-sm text-gray-600"
                                                            data-oid="d81kjkq"
                                                        >
                                                            <span
                                                                className="font-medium text-blue-600"
                                                                data-oid="jeduc2:"
                                                            >
                                                                {consultant.writtenPrice} ريال
                                                            </span>
                                                            <span
                                                                className="text-xs"
                                                                data-oid="s13-psx"
                                                            >
                                                                {' '}
                                                                كتابية
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="text-sm text-gray-600"
                                                            data-oid="hl4.iai"
                                                        >
                                                            <span
                                                                className="font-medium text-blue-600"
                                                                data-oid="du78ov3"
                                                            >
                                                                {consultant.voicePrice} ريال
                                                            </span>
                                                            <span
                                                                className="text-xs"
                                                                data-oid="mbw3onk"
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
                                                data-oid="ul9kgbo"
                                            >
                                                {consultant.description}
                                            </p>
                                            {selectedConsultant?.id === consultant.id && (
                                                <div className="border-t pt-3" data-oid=".oas:_d">
                                                    <p
                                                        className="text-sm font-medium text-gray-700 mb-2 text-right"
                                                        data-oid=".ejtm71"
                                                    >
                                                        الأوقات المتاحة اليوم:
                                                    </p>
                                                    <div
                                                        className="flex flex-wrap gap-2 justify-end"
                                                        data-oid="v:_zkb2"
                                                    >
                                                        {consultant.availableSlots.map(
                                                            (slot, index) => (
                                                                <span
                                                                    key={index}
                                                                    className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
                                                                    data-oid="5sf6kr:"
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
                                    <div className="mb-6" data-oid="03:a6au">
                                        <h3
                                            className="text-lg font-bold mb-3 text-right"
                                            data-oid="cjm76pw"
                                        >
                                            اختر التاريخ
                                        </h3>
                                        <div className="space-y-2" data-oid="90283yr">
                                            {generateDates().map((date) => (
                                                <label
                                                    key={date.value}
                                                    className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${
                                                        selectedDate === date.value
                                                            ? 'border-blue-500 bg-blue-50'
                                                            : 'border-gray-200 hover:border-gray-300'
                                                    }`}
                                                    data-oid="8qmdgii"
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
                                                        data-oid="rak_2oi"
                                                    />

                                                    <span
                                                        className="font-medium text-right"
                                                        data-oid="331e5y6"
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
                                    <div className="mb-6" data-oid="pxh5vnz">
                                        <h3
                                            className="text-lg font-bold mb-3 text-right"
                                            data-oid="ek4gofx"
                                        >
                                            اختر الوقت
                                        </h3>
                                        <div className="grid grid-cols-2 gap-3" data-oid="2g:un12">
                                            {selectedConsultant.availableSlots.map((slot) => (
                                                <button
                                                    key={slot}
                                                    onClick={() => setSelectedTime(slot)}
                                                    className={`p-3 rounded-xl border-2 font-medium transition-all ${
                                                        selectedTime === slot
                                                            ? 'border-blue-500 bg-blue-500 text-white'
                                                            : 'border-gray-200 hover:border-blue-300'
                                                    }`}
                                                    data-oid="_7gjqeq"
                                                >
                                                    {slot}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Consultation Type */}
                                {selectedConsultant && selectedDate && selectedTime && (
                                    <div className="mb-6" data-oid="619lmpf">
                                        <h3
                                            className="text-lg font-bold mb-3 text-right"
                                            data-oid="z7i_ra8"
                                        >
                                            نوع الاستشارة
                                        </h3>
                                        <div className="space-y-3" data-oid="fqliu02">
                                            <label
                                                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                                    consultationType === 'written'
                                                        ? 'border-blue-500 bg-blue-50'
                                                        : 'border-gray-200 hover:border-gray-300'
                                                }`}
                                                data-oid="7xu_xzt"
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
                                                    data-oid="7dlst2l"
                                                />

                                                <div className="text-right" data-oid="i6xocz0">
                                                    <div
                                                        className="flex items-center gap-2 mb-1"
                                                        data-oid="xqzpopb"
                                                    >
                                                        <span
                                                            className="text-lg"
                                                            data-oid="dtl3sg4"
                                                        >
                                                            📝
                                                        </span>
                                                        <div
                                                            className="font-medium text-lg"
                                                            data-oid="gt9zp23"
                                                        >
                                                            استشارة كتابية
                                                        </div>
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="eabj8-b"
                                                    >
                                                        احصل على استشارة مكتوبة مفصلة من المستشار
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 mt-1 font-medium"
                                                        data-oid="ugkka4v"
                                                    >
                                                        • رد خلال 24 ساعة
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 font-medium"
                                                        data-oid="cz0-u10"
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
                                                data-oid="gqle438"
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
                                                    data-oid="j4hf4wl"
                                                />

                                                <div className="text-right" data-oid="qj-73hb">
                                                    <div
                                                        className="flex items-center gap-2 mb-1"
                                                        data-oid="a.q4::_"
                                                    >
                                                        <span
                                                            className="text-lg"
                                                            data-oid="409yjho"
                                                        >
                                                            📞
                                                        </span>
                                                        <div
                                                            className="font-medium text-lg"
                                                            data-oid=".1e6qpd"
                                                        >
                                                            مكالمة صوتية
                                                        </div>
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="xc4:84y"
                                                    >
                                                        تحدث مباشرة مع المستشار عبر مكالمة صوتية
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 mt-1 font-medium"
                                                        data-oid="z0y64:l"
                                                    >
                                                        • مكالمة مباشرة في الوقت المحدد
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 font-medium"
                                                        data-oid="l9yv.qj"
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
                                    <div className="mb-6" data-oid="_w3etj9">
                                        <div
                                            className="bg-blue-50 rounded-xl p-4 border border-blue-200"
                                            data-oid="l7wcgbw"
                                        >
                                            <h3
                                                className="font-bold text-blue-800 mb-3 text-right"
                                                data-oid="d7aelke"
                                            >
                                                ملخص الحجز
                                            </h3>
                                            <div
                                                className="space-y-2 text-sm text-blue-700 text-right"
                                                data-oid="jn53wsv"
                                            >
                                                <div
                                                    className="flex justify-between"
                                                    data-oid="89imamo"
                                                >
                                                    <span data-oid="-7pic5b">
                                                        {selectedConsultant.name}
                                                    </span>
                                                    <span data-oid="nr-z6yb">المستشار:</span>
                                                </div>
                                                <div
                                                    className="flex justify-between"
                                                    data-oid="o4t4fep"
                                                >
                                                    <span data-oid="ftk:v8n">
                                                        {
                                                            generateDates().find(
                                                                (d) => d.value === selectedDate,
                                                            )?.label
                                                        }
                                                    </span>
                                                    <span data-oid="1o0.-bd">التاريخ:</span>
                                                </div>
                                                <div
                                                    className="flex justify-between"
                                                    data-oid="80wlz6:"
                                                >
                                                    <span data-oid="gufy.b_">{selectedTime}</span>
                                                    <span data-oid="yo7:gh8">الوقت:</span>
                                                </div>
                                                <div
                                                    className="flex justify-between"
                                                    data-oid="6zs9ll."
                                                >
                                                    <span data-oid="a6w8776">
                                                        {consultationType === 'written'
                                                            ? 'استشارة كتابية'
                                                            : 'مكالمة صوتية'}
                                                    </span>
                                                    <span data-oid="e3zpalw">النوع:</span>
                                                </div>
                                                <div
                                                    className="flex justify-between font-bold border-t border-blue-300 pt-2"
                                                    data-oid="z8gqgu-"
                                                >
                                                    <span data-oid="uf0pepe">
                                                        {consultationType === 'written'
                                                            ? selectedConsultant.writtenPrice
                                                            : selectedConsultant.voicePrice}{' '}
                                                        ريال
                                                    </span>
                                                    <span data-oid="-8ecka1">المجموع:</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Book Button */}
                                {selectedConsultant && selectedDate && selectedTime && (
                                    <div className="space-y-3" data-oid="q--f1fj">
                                        <button
                                            onClick={handleBooking}
                                            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-semibold text-base shadow-md hover:shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-[1.02]"
                                            data-oid="rn:wkt3"
                                        >
                                            تأكيد الحجز -{' '}
                                            {consultationType === 'written'
                                                ? selectedConsultant.writtenPrice
                                                : selectedConsultant.voicePrice}{' '}
                                            ريال
                                        </button>
                                        <div className="flex gap-3" data-oid="a4ai40i">
                                            <button
                                                onClick={() =>
                                                    (window.location.href = '/consultant-profile')
                                                }
                                                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium"
                                                data-oid="iwor-1y"
                                            >
                                                الملف الشخصي
                                            </button>
                                            <button
                                                onClick={() => (window.location.href = '/chat')}
                                                className="flex-1 bg-green-100 text-green-700 py-3 rounded-xl font-medium"
                                                data-oid="pw2v:ht"
                                            >
                                                تواصل أولاً
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            /* Booking Form */
                            <div className="space-y-6" data-oid="g036mqh">
                                <div
                                    className="bg-blue-50 rounded-xl p-4 border border-blue-200"
                                    data-oid="cli1wz9"
                                >
                                    <h3
                                        className="font-bold text-blue-800 mb-2 text-right"
                                        data-oid="ju0k43o"
                                    >
                                        ملخص الحجز
                                    </h3>
                                    <div
                                        className="text-sm text-blue-700 text-right space-y-1"
                                        data-oid="q1xsk0o"
                                    >
                                        <p data-oid="ih0y:x.">
                                            <strong data-oid="c9oiz-r">المستشار:</strong>{' '}
                                            {selectedConsultant?.name}
                                        </p>
                                        <p data-oid="5y6x-ve">
                                            <strong data-oid="hbv4hur">التاريخ:</strong>{' '}
                                            {
                                                generateDates().find(
                                                    (d) => d.value === selectedDate,
                                                )?.label
                                            }
                                        </p>
                                        <p data-oid=".ce23zo">
                                            <strong data-oid="e3bnqhu">الوقت:</strong>{' '}
                                            {selectedTime}
                                        </p>
                                        <p data-oid="vp1vv.x">
                                            <strong data-oid="978c4w4">نوع الاستشارة:</strong>{' '}
                                            {consultationType === 'written'
                                                ? 'استشارة كتابية'
                                                : 'مكالمة صوتية'}
                                        </p>
                                        <p data-oid="mukl-ij">
                                            <strong data-oid="w2mg-oy">التكلفة:</strong>{' '}
                                            {consultationType === 'written'
                                                ? selectedConsultant?.writtenPrice
                                                : selectedConsultant?.voicePrice}{' '}
                                            ريال
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4" data-oid="0nbplea">
                                    <div data-oid="l-ep7h3">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="jtrh:5b"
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
                                            data-oid="otx_-jt"
                                        />
                                    </div>

                                    <div data-oid="9kftont">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="iyb.6xv"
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
                                            data-oid="ggg7v4n"
                                        />
                                    </div>

                                    <div data-oid="fo.veeq">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="0f0br9f"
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
                                            data-oid="q1m1cei"
                                        />
                                    </div>

                                    <div data-oid="ypcg3ac">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="tsappkr"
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
                                            data-oid="m7h0_74"
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-3" data-oid="71p6trj">
                                    <button
                                        onClick={() => setShowBookingForm(false)}
                                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                        data-oid="u5_16pe"
                                    >
                                        رجوع
                                    </button>
                                    <button
                                        onClick={confirmBooking}
                                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2.5 rounded-lg font-semibold text-sm hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
                                        data-oid="8as9m8s"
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
