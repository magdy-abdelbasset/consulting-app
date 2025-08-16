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
        <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4">
            {/* Mobile Phone Frame */}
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
                    <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                        <div className="flex items-center justify-between">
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
                            <h1 className="text-xl font-bold">احجز الآن</h1>
                            <div className="w-6"></div>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1">
                            اختر المستشار المناسب لك
                        </p>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-y-auto p-6">
                        {!showBookingForm ? (
                            <>
                                {/* Consultants List */}
                                <div className="space-y-4 mb-6">
                                    {consultants.map((consultant) => (
                                        <div
                                            key={consultant.id}
                                            className={`bg-white rounded-xl p-4 shadow-sm border-2 cursor-pointer transition-all ${
                                                selectedConsultant?.id === consultant.id
                                                    ? 'border-blue-500 bg-blue-50'
                                                    : 'border-gray-100 hover:border-gray-200'
                                            }`}
                                            onClick={() => setSelectedConsultant(consultant)}
                                        >
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                                                        {consultant.avatar}
                                                    </div>
                                                    <div className="text-right">
                                                        <h3 className="font-bold text-gray-800">
                                                            {consultant.name}
                                                        </h3>
                                                        <p className="text-sm text-blue-600 font-medium">
                                                            {consultant.specialty}
                                                        </p>
                                                        <p className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block mb-1">
                                                            {consultant.subspecialty}
                                                        </p>
                                                        <p className="text-xs text-gray-400">
                                                            {consultant.experience}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="flex items-center gap-1 mb-2">
                                                        <span className="text-yellow-500">⭐</span>
                                                        <span className="text-sm text-gray-600">
                                                            {consultant.rating}
                                                        </span>
                                                    </div>
                                                    <div className="text-right space-y-1">
                                                        <div className="text-sm text-gray-600">
                                                            <span className="font-medium text-blue-600">
                                                                {consultant.writtenPrice} ريال
                                                            </span>
                                                            <span className="text-xs"> كتابية</span>
                                                        </div>
                                                        <div className="text-sm text-gray-600">
                                                            <span className="font-medium text-blue-600">
                                                                {consultant.voicePrice} ريال
                                                            </span>
                                                            <span className="text-xs"> صوتية</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <p className="text-sm text-gray-600 text-right mb-3">
                                                {consultant.description}
                                            </p>
                                            {selectedConsultant?.id === consultant.id && (
                                                <div className="border-t pt-3">
                                                    <p className="text-sm font-medium text-gray-700 mb-2 text-right">
                                                        الأوقات المتاحة اليوم:
                                                    </p>
                                                    <div className="flex flex-wrap gap-2 justify-end">
                                                        {consultant.availableSlots.map(
                                                            (slot, index) => (
                                                                <span
                                                                    key={index}
                                                                    className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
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
                                    <div className="mb-6">
                                        <h3 className="text-lg font-bold mb-3 text-right">
                                            اختر التاريخ
                                        </h3>
                                        <div className="space-y-2">
                                            {generateDates().map((date) => (
                                                <label
                                                    key={date.value}
                                                    className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${
                                                        selectedDate === date.value
                                                            ? 'border-blue-500 bg-blue-50'
                                                            : 'border-gray-200 hover:border-gray-300'
                                                    }`}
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
                                                    />

                                                    <span className="font-medium text-right">
                                                        {date.label}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Time Selection */}
                                {selectedConsultant && selectedDate && (
                                    <div className="mb-6">
                                        <h3 className="text-lg font-bold mb-3 text-right">
                                            اختر الوقت
                                        </h3>
                                        <div className="grid grid-cols-2 gap-3">
                                            {selectedConsultant.availableSlots.map((slot) => (
                                                <button
                                                    key={slot}
                                                    onClick={() => setSelectedTime(slot)}
                                                    className={`p-3 rounded-xl border-2 font-medium transition-all ${
                                                        selectedTime === slot
                                                            ? 'border-blue-500 bg-blue-500 text-white'
                                                            : 'border-gray-200 hover:border-blue-300'
                                                    }`}
                                                >
                                                    {slot}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Consultation Type */}
                                {selectedConsultant && selectedDate && selectedTime && (
                                    <div className="mb-6">
                                        <h3 className="text-lg font-bold mb-3 text-right">
                                            نوع الاستشارة
                                        </h3>
                                        <div className="space-y-3">
                                            <label
                                                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                                    consultationType === 'written'
                                                        ? 'border-blue-500 bg-blue-50'
                                                        : 'border-gray-200 hover:border-gray-300'
                                                }`}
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
                                                />

                                                <div className="text-right">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="text-lg">📝</span>
                                                        <div className="font-medium text-lg">
                                                            استشارة كتابية
                                                        </div>
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        احصل على استشارة مكتوبة مفصلة من المستشار
                                                    </div>
                                                    <div className="text-xs text-blue-600 mt-1 font-medium">
                                                        • رد خلال 24 ساعة
                                                    </div>
                                                    <div className="text-xs text-blue-600 font-medium">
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
                                                />

                                                <div className="text-right">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="text-lg">📞</span>
                                                        <div className="font-medium text-lg">
                                                            مكالمة صوتية
                                                        </div>
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        تحدث مباشرة مع المستشار عبر مكالمة صوتية
                                                    </div>
                                                    <div className="text-xs text-blue-600 mt-1 font-medium">
                                                        • مكالمة مباشرة في الوقت المحدد
                                                    </div>
                                                    <div className="text-xs text-blue-600 font-medium">
                                                        • مدة المكالمة: 30 دقيقة
                                                    </div>
                                                </div>
                                            </label>
                                        </div>
                                    </div>
                                )}

                                {/* Booking Summary */}
                                {selectedConsultant && selectedDate && selectedTime && (
                                    <div className="mb-6">
                                        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                                            <h3 className="font-bold text-blue-800 mb-3 text-right">
                                                ملخص الحجز
                                            </h3>
                                            <div className="space-y-2 text-sm text-blue-700 text-right">
                                                <div className="flex justify-between">
                                                    <span>{selectedConsultant.name}</span>
                                                    <span>المستشار:</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>
                                                        {
                                                            generateDates().find(
                                                                (d) => d.value === selectedDate,
                                                            )?.label
                                                        }
                                                    </span>
                                                    <span>التاريخ:</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>{selectedTime}</span>
                                                    <span>الوقت:</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>
                                                        {consultationType === 'written'
                                                            ? 'استشارة كتابية'
                                                            : 'مكالمة صوتية'}
                                                    </span>
                                                    <span>النوع:</span>
                                                </div>
                                                <div className="flex justify-between font-bold border-t border-blue-300 pt-2">
                                                    <span>
                                                        {consultationType === 'written'
                                                            ? selectedConsultant.writtenPrice
                                                            : selectedConsultant.voicePrice}{' '}
                                                        ريال
                                                    </span>
                                                    <span>المجموع:</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Book Button */}
                                {selectedConsultant && selectedDate && selectedTime && (
                                    <div className="space-y-3">
                                        <button
                                            onClick={handleBooking}
                                            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-semibold text-base shadow-md hover:shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-[1.02]"
                                        >
                                            تأكيد الحجز -{' '}
                                            {consultationType === 'written'
                                                ? selectedConsultant.writtenPrice
                                                : selectedConsultant.voicePrice}{' '}
                                            ريال
                                        </button>
                                        <div className="flex gap-3">
                                            <button
                                                onClick={() =>
                                                    (window.location.href = '/consultant-profile')
                                                }
                                                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium"
                                            >
                                                الملف الشخصي
                                            </button>
                                            <button
                                                onClick={() => (window.location.href = '/chat')}
                                                className="flex-1 bg-green-100 text-green-700 py-3 rounded-xl font-medium"
                                            >
                                                تواصل أولاً
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            /* Booking Form */
                            <div className="space-y-6">
                                <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                                    <h3 className="font-bold text-blue-800 mb-2 text-right">
                                        ملخص الحجز
                                    </h3>
                                    <div className="text-sm text-blue-700 text-right space-y-1">
                                        <p>
                                            <strong>المستشار:</strong> {selectedConsultant?.name}
                                        </p>
                                        <p>
                                            <strong>التاريخ:</strong>{' '}
                                            {
                                                generateDates().find(
                                                    (d) => d.value === selectedDate,
                                                )?.label
                                            }
                                        </p>
                                        <p>
                                            <strong>الوقت:</strong> {selectedTime}
                                        </p>
                                        <p>
                                            <strong>نوع الاستشارة:</strong>{' '}
                                            {consultationType === 'written'
                                                ? 'استشارة كتابية'
                                                : 'مكالمة صوتية'}
                                        </p>
                                        <p>
                                            <strong>التكلفة:</strong>{' '}
                                            {consultationType === 'written'
                                                ? selectedConsultant?.writtenPrice
                                                : selectedConsultant?.voicePrice}{' '}
                                            ريال
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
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
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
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
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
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
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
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
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setShowBookingForm(false)}
                                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                    >
                                        رجوع
                                    </button>
                                    <button
                                        onClick={confirmBooking}
                                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2.5 rounded-lg font-semibold text-sm hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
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
