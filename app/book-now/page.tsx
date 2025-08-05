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

        alert('تم تأكيد الحجز بنجاح! سيتم التواصل معك قريباً');
        // Reset form
        setSelectedConsultant(null);
        setSelectedDate('');
        setSelectedTime('');
        setShowBookingForm(false);
        setBookingDetails({ name: '', phone: '', email: '', description: '' });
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
            data-oid="l5:42_o"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="088fw61"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="34nlyfj"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="0387wq_"
                    >
                        <span data-oid="-drt_cr">9:41</span>
                        <div className="flex gap-1" data-oid="3bwu04q">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="dvjy-j3"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="26zwsgl"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="dalie_6"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="-5bu2bi"
                    >
                        <div className="flex items-center justify-between" data-oid="owp9s5d">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="bol7-7d"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="q9ce._:"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="fo:b-2j"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="z0.:ku:">
                                احجز الآن
                            </h1>
                            <div className="w-6" data-oid="50vx5fs"></div>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid=".kaokc9">
                            اختر المستشار المناسب لك
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto p-6" data-oid="-te03to">
                        {!showBookingForm ? (
                            <>
                                {/* Consultants List */}
                                <div className="space-y-4 mb-6" data-oid="lz-wu3-">
                                    {consultants.map((consultant) => (
                                        <div
                                            key={consultant.id}
                                            className={`bg-white rounded-xl p-4 shadow-sm border-2 cursor-pointer transition-all ${
                                                selectedConsultant?.id === consultant.id
                                                    ? 'border-blue-500 bg-blue-50'
                                                    : 'border-gray-100 hover:border-gray-200'
                                            }`}
                                            onClick={() => setSelectedConsultant(consultant)}
                                            data-oid="x:8ms.0"
                                        >
                                            <div
                                                className="flex items-center justify-between mb-3"
                                                data-oid="2dmb.xs"
                                            >
                                                <div
                                                    className="flex items-center gap-3"
                                                    data-oid="xtwamoz"
                                                >
                                                    <div
                                                        className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                                        data-oid="k9.vnwx"
                                                    >
                                                        {consultant.avatar}
                                                    </div>
                                                    <div className="text-right" data-oid="fald-x.">
                                                        <h3
                                                            className="font-bold text-gray-800"
                                                            data-oid="8rne9u6"
                                                        >
                                                            {consultant.name}
                                                        </h3>
                                                        <p
                                                            className="text-sm text-blue-600 font-medium"
                                                            data-oid="5ire.xf"
                                                        >
                                                            {consultant.specialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block mb-1"
                                                            data-oid="subspecialty-booking"
                                                        >
                                                            {consultant.subspecialty}
                                                        </p>
                                                        <p
                                                            className="text-xs text-gray-400"
                                                            data-oid="3dqmxpi"
                                                        >
                                                            {consultant.experience}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right" data-oid="qy_x9jv">
                                                    <div
                                                        className="flex items-center gap-1 mb-2"
                                                        data-oid="t:scukz"
                                                    >
                                                        <span
                                                            className="text-yellow-500"
                                                            data-oid="id2qpzv"
                                                        >
                                                            ⭐
                                                        </span>
                                                        <span
                                                            className="text-sm text-gray-600"
                                                            data-oid="uubg:4f"
                                                        >
                                                            {consultant.rating}
                                                        </span>
                                                    </div>
                                                    <div
                                                        className="text-right space-y-1"
                                                        data-oid="oztnhru"
                                                    >
                                                        <div
                                                            className="text-sm text-gray-600"
                                                            data-oid="rg96jxh"
                                                        >
                                                            <span
                                                                className="font-medium text-blue-600"
                                                                data-oid="32jkuas"
                                                            >
                                                                {consultant.writtenPrice} ريال
                                                            </span>
                                                            <span
                                                                className="text-xs"
                                                                data-oid="j8euo3u"
                                                            >
                                                                {' '}
                                                                كتابية
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="text-sm text-gray-600"
                                                            data-oid="11w5u:1"
                                                        >
                                                            <span
                                                                className="font-medium text-blue-600"
                                                                data-oid="wgtys.k"
                                                            >
                                                                {consultant.voicePrice} ريال
                                                            </span>
                                                            <span
                                                                className="text-xs"
                                                                data-oid="e_-:2z."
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
                                                data-oid="crwt72t"
                                            >
                                                {consultant.description}
                                            </p>
                                            {selectedConsultant?.id === consultant.id && (
                                                <div className="border-t pt-3" data-oid="uh1h:fw">
                                                    <p
                                                        className="text-sm font-medium text-gray-700 mb-2 text-right"
                                                        data-oid="cm3j4rs"
                                                    >
                                                        الأوقات المتاحة اليوم:
                                                    </p>
                                                    <div
                                                        className="flex flex-wrap gap-2 justify-end"
                                                        data-oid=".7hq1lx"
                                                    >
                                                        {consultant.availableSlots.map(
                                                            (slot, index) => (
                                                                <span
                                                                    key={index}
                                                                    className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
                                                                    data-oid="ytirnag"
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
                                    <div className="mb-6" data-oid=".i04qc5">
                                        <h3
                                            className="text-lg font-bold mb-3 text-right"
                                            data-oid="_sx5def"
                                        >
                                            اختر التاريخ
                                        </h3>
                                        <div className="space-y-2" data-oid="8pc-_wy">
                                            {generateDates().map((date) => (
                                                <label
                                                    key={date.value}
                                                    className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${
                                                        selectedDate === date.value
                                                            ? 'border-blue-500 bg-blue-50'
                                                            : 'border-gray-200 hover:border-gray-300'
                                                    }`}
                                                    data-oid="gh-bzg3"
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
                                                        data-oid="_eeyzfh"
                                                    />

                                                    <span
                                                        className="font-medium text-right"
                                                        data-oid="ii_v:8e"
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
                                    <div className="mb-6" data-oid="bm418.e">
                                        <h3
                                            className="text-lg font-bold mb-3 text-right"
                                            data-oid="sfyy1sb"
                                        >
                                            اختر الوقت
                                        </h3>
                                        <div className="grid grid-cols-2 gap-3" data-oid="5-oy0.m">
                                            {selectedConsultant.availableSlots.map((slot) => (
                                                <button
                                                    key={slot}
                                                    onClick={() => setSelectedTime(slot)}
                                                    className={`p-3 rounded-xl border-2 font-medium transition-all ${
                                                        selectedTime === slot
                                                            ? 'border-blue-500 bg-blue-500 text-white'
                                                            : 'border-gray-200 hover:border-blue-300'
                                                    }`}
                                                    data-oid="s4fdae2"
                                                >
                                                    {slot}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Consultation Type */}
                                {selectedConsultant && selectedDate && selectedTime && (
                                    <div className="mb-6" data-oid="jz9dnnk">
                                        <h3
                                            className="text-lg font-bold mb-3 text-right"
                                            data-oid="1cuhluy"
                                        >
                                            نوع الاستشارة
                                        </h3>
                                        <div className="space-y-3" data-oid="ij17vsu">
                                            <label
                                                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                                    consultationType === 'written'
                                                        ? 'border-blue-500 bg-blue-50'
                                                        : 'border-gray-200 hover:border-gray-300'
                                                }`}
                                                data-oid="ni.02h1"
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
                                                    data-oid="5.pkk-e"
                                                />

                                                <div className="text-right" data-oid="g79zfw2">
                                                    <div
                                                        className="flex items-center gap-2 mb-1"
                                                        data-oid="ataoz0h"
                                                    >
                                                        <span
                                                            className="text-lg"
                                                            data-oid="lsjjykt"
                                                        >
                                                            📝
                                                        </span>
                                                        <div
                                                            className="font-medium text-lg"
                                                            data-oid="4c9_rga"
                                                        >
                                                            استشارة كتابية
                                                        </div>
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid=".581afl"
                                                    >
                                                        احصل على استشارة مكتوبة مفصلة من المستشار
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 mt-1 font-medium"
                                                        data-oid="9bws.nw"
                                                    >
                                                        • رد خلال 24 ساعة
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 font-medium"
                                                        data-oid="-ciwxn5"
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
                                                data-oid="rpdmoix"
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
                                                    data-oid="wx3d7lf"
                                                />

                                                <div className="text-right" data-oid="qhti0y-">
                                                    <div
                                                        className="flex items-center gap-2 mb-1"
                                                        data-oid="rv51vo:"
                                                    >
                                                        <span
                                                            className="text-lg"
                                                            data-oid="iakz5.2"
                                                        >
                                                            📞
                                                        </span>
                                                        <div
                                                            className="font-medium text-lg"
                                                            data-oid=":s0j4my"
                                                        >
                                                            مكالمة صوتية
                                                        </div>
                                                    </div>
                                                    <div
                                                        className="text-sm text-gray-500"
                                                        data-oid="vzo1.o4"
                                                    >
                                                        تحدث مباشرة مع المستشار عبر مكالمة صوتية
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 mt-1 font-medium"
                                                        data-oid="2cyt6kx"
                                                    >
                                                        • مكالمة مباشرة في الوقت المحدد
                                                    </div>
                                                    <div
                                                        className="text-xs text-blue-600 font-medium"
                                                        data-oid="zcs0_zl"
                                                    >
                                                        • مدة المكالمة: 30 دقيقة
                                                    </div>
                                                </div>
                                            </label>
                                        </div>
                                    </div>
                                )}

                                {/* Book Button */}
                                {selectedConsultant && selectedDate && selectedTime && (
                                    <button
                                        onClick={handleBooking}
                                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
                                        data-oid="j7yoq:c"
                                    >
                                        متابعة الحجز -{' '}
                                        {consultationType === 'written'
                                            ? selectedConsultant.writtenPrice
                                            : selectedConsultant.voicePrice}{' '}
                                        ريال
                                    </button>
                                )}
                            </>
                        ) : (
                            /* Booking Form */
                            <div className="space-y-6" data-oid="5pu62w_">
                                <div
                                    className="bg-blue-50 rounded-xl p-4 border border-blue-200"
                                    data-oid="t.urjkn"
                                >
                                    <h3
                                        className="font-bold text-blue-800 mb-2 text-right"
                                        data-oid="2f5homn"
                                    >
                                        ملخص الحجز
                                    </h3>
                                    <div
                                        className="text-sm text-blue-700 text-right space-y-1"
                                        data-oid="805:fq:"
                                    >
                                        <p data-oid="nscro._">
                                            <strong data-oid="60i-rn4">المستشار:</strong>{' '}
                                            {selectedConsultant?.name}
                                        </p>
                                        <p data-oid="cjzodrn">
                                            <strong data-oid="rdgorjh">التاريخ:</strong>{' '}
                                            {
                                                generateDates().find(
                                                    (d) => d.value === selectedDate,
                                                )?.label
                                            }
                                        </p>
                                        <p data-oid="ljhk1j:">
                                            <strong data-oid="91y_fns">الوقت:</strong>{' '}
                                            {selectedTime}
                                        </p>
                                        <p data-oid="b:5j31.">
                                            <strong data-oid="3guo5do">نوع الاستشارة:</strong>{' '}
                                            {consultationType === 'written'
                                                ? 'استشارة كتابية'
                                                : 'مكالمة صوتية'}
                                        </p>
                                        <p data-oid="ruof1gl">
                                            <strong data-oid="72.wj_1">التكلفة:</strong>{' '}
                                            {consultationType === 'written'
                                                ? selectedConsultant?.writtenPrice
                                                : selectedConsultant?.voicePrice}{' '}
                                            ريال
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4" data-oid="1_oedx.">
                                    <div data-oid="g27s07d">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="ptwgyho"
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
                                            data-oid="s5bu.hq"
                                        />
                                    </div>

                                    <div data-oid="3fxaavr">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="cl_5xl."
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
                                            data-oid="2.lal4d"
                                        />
                                    </div>

                                    <div data-oid="b3:j6za">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="7ngb.k9"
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
                                            data-oid="8g7na8o"
                                        />
                                    </div>

                                    <div data-oid="n7g9m8a">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="qz68pns"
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
                                            data-oid="670ws-:"
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-3" data-oid="yf7ddob">
                                    <button
                                        onClick={() => setShowBookingForm(false)}
                                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                        data-oid="3e2oh85"
                                    >
                                        رجوع
                                    </button>
                                    <button
                                        onClick={confirmBooking}
                                        className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold"
                                        data-oid="sjbqrtq"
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
