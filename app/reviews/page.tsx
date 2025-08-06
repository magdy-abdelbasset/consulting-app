'use client';

import { useState } from 'react';

interface Review {
    id: number;
    consultantId: number;
    consultantName: string;
    consultantAvatar: string;
    consultantSpecialty: string;
    rating: number;
    reviewText: string;
    date: string;
    consultationType: 'written' | 'voice';
    isAnonymous: boolean;
    helpfulCount: number;
    isHelpful: boolean;
    response?: {
        text: string;
        date: string;
    };
}

const reviews: Review[] = [
    {
        id: 1,
        consultantId: 1,
        consultantName: 'د. أحمد محمد',
        consultantAvatar: 'أ',
        consultantSpecialty: 'استشاري قانوني',
        rating: 5,
        reviewText:
            'استشارة ممتازة ومفيدة جداً. الدكتور أحمد كان واضحاً في شرحه وقدم نصائح قيمة حول موضوع العقد. أنصح بشدة بالتعامل معه.',
        date: '2024-01-15T14:30:00',
        consultationType: 'voice',
        isAnonymous: false,
        helpfulCount: 12,
        isHelpful: false,
        response: {
            text: 'شكراً لك على التقييم الإيجابي. سعيد بأن الاستشارة كانت مفيدة لك.',
            date: '2024-01-16T09:00:00',
        },
    },
    {
        id: 2,
        consultantId: 2,
        consultantName: 'د. فاطمة علي',
        consultantAvatar: 'ف',
        consultantSpecialty: 'استشارية طبية',
        rating: 4,
        reviewText:
            'دكتورة متمكنة ومتفهمة. قدمت لي نصائح طبية مفيدة وكانت صبورة في الإجابة على جميع أسئلتي.',
        date: '2024-01-12T10:15:00',
        consultationType: 'written',
        isAnonymous: true,
        helpfulCount: 8,
        isHelpful: true,
    },
    {
        id: 3,
        consultantId: 3,
        consultantName: 'م. سارة أحمد',
        consultantAvatar: 'س',
        consultantSpecialty: 'استشارية تقنية',
        rating: 5,
        reviewText:
            'خبرة تقنية عالية وقدرة على التوضيح بطريقة مبسطة. ساعدتني كثيراً في مشروع التطبيق الخاص بي.',
        date: '2024-01-10T16:45:00',
        consultationType: 'voice',
        isAnonymous: false,
        helpfulCount: 15,
        isHelpful: false,
    },
];

export default function ReviewsPage() {
    const [reviewList, setReviewList] = useState(reviews);
    const [showWriteReview, setShowWriteReview] = useState(false);
    const [newReview, setNewReview] = useState({
        consultantId: 1,
        rating: 5,
        reviewText: '',
        isAnonymous: false,
    });

    const renderStars = (
        rating: number,
        interactive = false,
        onRatingChange?: (rating: number) => void,
    ) => {
        return (
            <div className="flex gap-1" data-oid="sxqpl.r">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        onClick={() => interactive && onRatingChange && onRatingChange(star)}
                        className={`text-lg ${
                            star <= rating ? 'text-yellow-500' : 'text-gray-300'
                        } ${interactive ? 'hover:text-yellow-400 cursor-pointer' : ''}`}
                        disabled={!interactive}
                        data-oid="al9iv78"
                    >
                        ⭐
                    </button>
                ))}
            </div>
        );
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('ar-SA', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const toggleHelpful = (reviewId: number) => {
        setReviewList((prev) =>
            prev.map((review) =>
                review.id === reviewId
                    ? {
                          ...review,
                          isHelpful: !review.isHelpful,
                          helpfulCount: review.isHelpful
                              ? review.helpfulCount - 1
                              : review.helpfulCount + 1,
                      }
                    : review,
            ),
        );
    };

    const submitReview = () => {
        if (!newReview.reviewText.trim()) {
            alert('يرجى كتابة تقييمك');
            return;
        }

        // In a real app, this would submit to an API
        alert('تم إرسال تقييمك بنجاح');
        setShowWriteReview(false);
        setNewReview({
            consultantId: 1,
            rating: 5,
            reviewText: '',
            isAnonymous: false,
        });
    };

    const averageRating =
        reviewList.reduce((sum, review) => sum + review.rating, 0) / reviewList.length;

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="0xjv-di"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="q:1tafu"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="mhzdda6"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="da4f06n"
                    >
                        <span data-oid="dqw5e2u">9:41</span>
                        <div className="flex gap-1" data-oid="521:tne">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="i-ft0ee"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="jix3j7p"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="4uum12y"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="_4nyhxk"
                    >
                        <div className="flex items-center justify-between" data-oid="5m:qtfq">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="b1sop69"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="a:mpi5v"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid=":t24j1c"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="jmepti3">
                                التقييمات والمراجعات
                            </h1>
                            <button
                                onClick={() => setShowWriteReview(true)}
                                className="text-white"
                                data-oid="3og__s9"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="f.06fwo"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                        data-oid="ykqh16b"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="le512-7">
                            {reviewList.length} تقييم • متوسط {averageRating.toFixed(1)} نجوم
                        </p>
                    </div>

                    {/* Rating Summary */}
                    <div className="p-6 bg-white border-b border-gray-200" data-oid="ut6cncu">
                        <div className="text-center mb-4" data-oid="h7mpx.p">
                            <div
                                className="text-3xl font-bold text-gray-800 mb-2"
                                data-oid="h:p:p2a"
                            >
                                {averageRating.toFixed(1)}
                            </div>
                            {renderStars(Math.round(averageRating))}
                            <p className="text-sm text-gray-500 mt-2" data-oid="lbhxqqb">
                                بناءً على {reviewList.length} تقييم
                            </p>
                        </div>

                        {/* Rating Distribution */}
                        <div className="space-y-2" data-oid="e265_bi">
                            {[5, 4, 3, 2, 1].map((rating) => {
                                const count = reviewList.filter((r) => r.rating === rating).length;
                                const percentage = (count / reviewList.length) * 100;
                                return (
                                    <div
                                        key={rating}
                                        className="flex items-center gap-3"
                                        data-oid="9pz08rk"
                                    >
                                        <span
                                            className="text-sm text-gray-600 w-8"
                                            data-oid="tgeqmr9"
                                        >
                                            {rating} ⭐
                                        </span>
                                        <div
                                            className="flex-1 bg-gray-200 rounded-full h-2"
                                            data-oid="ko-musr"
                                        >
                                            <div
                                                className="bg-yellow-500 h-2 rounded-full"
                                                style={{ width: `${percentage}%` }}
                                                data-oid="6cwjula"
                                            ></div>
                                        </div>
                                        <span
                                            className="text-sm text-gray-500 w-8"
                                            data-oid="ehmxgah"
                                        >
                                            {count}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Reviews List */}
                    <div className="flex-1 overflow-y-auto" data-oid="0c_kzcv">
                        <div className="divide-y divide-gray-100" data-oid="eg5d6jj">
                            {reviewList.map((review) => (
                                <div key={review.id} className="p-6" data-oid="9l_d0f.">
                                    {/* Review Header */}
                                    <div
                                        className="flex items-center gap-3 mb-3"
                                        data-oid="qean5aa"
                                    >
                                        <div
                                            className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm"
                                            data-oid="7uqnljh"
                                        >
                                            {review.consultantAvatar}
                                        </div>
                                        <div className="flex-1 text-right" data-oid="td4vyhv">
                                            <h3
                                                className="font-bold text-gray-800"
                                                data-oid="f9-eypr"
                                            >
                                                {review.consultantName}
                                            </h3>
                                            <p className="text-sm text-blue-600" data-oid="nos.zq_">
                                                {review.consultantSpecialty}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Rating and Date */}
                                    <div
                                        className="flex items-center justify-between mb-3"
                                        data-oid="zbd_d6y"
                                    >
                                        <div className="flex items-center gap-2" data-oid="t7qs029">
                                            <span
                                                className="text-xs text-gray-500"
                                                data-oid="8dfvyqx"
                                            >
                                                {formatDate(review.date)}
                                            </span>
                                            <span
                                                className={`text-xs px-2 py-1 rounded-full ${
                                                    review.consultationType === 'voice'
                                                        ? 'bg-green-100 text-green-700'
                                                        : 'bg-blue-100 text-blue-700'
                                                }`}
                                                data-oid="w-rp5_8"
                                            >
                                                {review.consultationType === 'voice'
                                                    ? 'مكالمة صوتية'
                                                    : 'استشارة كتابية'}
                                            </span>
                                            {review.isAnonymous && (
                                                <span
                                                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                                                    data-oid="z5g5dr0"
                                                >
                                                    مجهول
                                                </span>
                                            )}
                                        </div>
                                        {renderStars(review.rating)}
                                    </div>

                                    {/* Review Text */}
                                    <p
                                        className="text-gray-700 text-right leading-relaxed mb-4"
                                        data-oid="v2ibaet"
                                    >
                                        {review.reviewText}
                                    </p>

                                    {/* Consultant Response */}
                                    {review.response && (
                                        <div
                                            className="bg-blue-50 rounded-lg p-3 mb-4 border-r-4 border-blue-500"
                                            data-oid="qj1hqwt"
                                        >
                                            <div
                                                className="flex items-center gap-2 mb-2"
                                                data-oid="d7gc78d"
                                            >
                                                <span
                                                    className="text-xs text-blue-600"
                                                    data-oid="59vkis8"
                                                >
                                                    {formatDate(review.response.date)}
                                                </span>
                                                <span
                                                    className="text-sm font-medium text-blue-800"
                                                    data-oid="09ylkbc"
                                                >
                                                    رد المستشار:
                                                </span>
                                            </div>
                                            <p
                                                className="text-sm text-blue-700 text-right"
                                                data-oid="psxsznv"
                                            >
                                                {review.response.text}
                                            </p>
                                        </div>
                                    )}

                                    {/* Review Actions */}
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="27x2_:8"
                                    >
                                        <div className="flex items-center gap-4" data-oid="b0afb6t">
                                            <button
                                                className="text-gray-400 hover:text-gray-600 text-sm"
                                                data-oid="dilz82."
                                            >
                                                إبلاغ
                                            </button>
                                            <button
                                                className="text-gray-400 hover:text-gray-600 text-sm"
                                                data-oid="otf.:29"
                                            >
                                                مشاركة
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => toggleHelpful(review.id)}
                                            className={`flex items-center gap-2 text-sm ${
                                                review.isHelpful
                                                    ? 'text-blue-600'
                                                    : 'text-gray-500 hover:text-blue-600'
                                            }`}
                                            data-oid="g3_frb7"
                                        >
                                            <span data-oid="_si.mo_">{review.helpfulCount}</span>
                                            <span data-oid="k25ipo1">مفيد</span>
                                            <svg
                                                className="w-4 h-4"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="n.-8mlu"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                                                    data-oid="2wpix_t"
                                                />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Write Review Modal */}
                    {showWriteReview && (
                        <div
                            className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
                            data-oid="fcjq7hr"
                        >
                            <div
                                className="bg-white rounded-xl p-6 w-full max-w-sm max-h-[80%] overflow-y-auto"
                                data-oid="-zt915c"
                            >
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid="i672bet"
                                >
                                    <button
                                        onClick={() => setShowWriteReview(false)}
                                        className="text-gray-500"
                                        data-oid="1ke7pun"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="zj04seu"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M6 18L18 6M6 6l12 12"
                                                data-oid="8:tu8sq"
                                            />
                                        </svg>
                                    </button>
                                    <h2 className="text-lg font-bold" data-oid="36lh3pc">
                                        كتابة تقييم
                                    </h2>
                                </div>

                                <div className="space-y-4" data-oid="jl02j-j">
                                    {/* Rating */}
                                    <div className="text-center" data-oid="63ineyt">
                                        <p
                                            className="text-sm text-gray-600 mb-2"
                                            data-oid="4ix.jka"
                                        >
                                            تقييمك للاستشارة
                                        </p>
                                        {renderStars(newReview.rating, true, (rating) =>
                                            setNewReview({ ...newReview, rating }),
                                        )}
                                    </div>

                                    {/* Review Text */}
                                    <div data-oid="lswtas-">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="btzbl-2"
                                        >
                                            اكتب تقييمك
                                        </label>
                                        <textarea
                                            value={newReview.reviewText}
                                            onChange={(e) =>
                                                setNewReview({
                                                    ...newReview,
                                                    reviewText: e.target.value,
                                                })
                                            }
                                            placeholder="شاركنا تجربتك مع المستشار..."
                                            className="w-full p-3 border border-gray-300 rounded-xl text-right h-32 resize-none"
                                            maxLength={500}
                                            data-oid="fca19we"
                                        />

                                        <p
                                            className="text-xs text-gray-500 mt-1 text-right"
                                            data-oid="sa.-f26"
                                        >
                                            {newReview.reviewText.length}/500
                                        </p>
                                    </div>

                                    {/* Anonymous Option */}
                                    <label
                                        className="flex items-center justify-end gap-2 text-sm"
                                        data-oid="hwk2yjk"
                                    >
                                        <span data-oid="bzml5al">نشر التقييم بشكل مجهول</span>
                                        <input
                                            type="checkbox"
                                            checked={newReview.isAnonymous}
                                            onChange={(e) =>
                                                setNewReview({
                                                    ...newReview,
                                                    isAnonymous: e.target.checked,
                                                })
                                            }
                                            className="text-blue-600"
                                            data-oid=":d9kpmr"
                                        />
                                    </label>

                                    <div className="flex gap-3 pt-4" data-oid="3j6g9rq">
                                        <button
                                            onClick={() => setShowWriteReview(false)}
                                            className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                            data-oid="0e8ya0p"
                                        >
                                            إلغاء
                                        </button>
                                        <button
                                            onClick={submitReview}
                                            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold"
                                            data-oid="vkzjhzq"
                                        >
                                            إرسال التقييم
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
