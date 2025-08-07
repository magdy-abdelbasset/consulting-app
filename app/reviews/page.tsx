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
            <div className="flex gap-1" data-oid="sezuneh">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        onClick={() => interactive && onRatingChange && onRatingChange(star)}
                        className={`text-lg ${
                            star <= rating ? 'text-yellow-500' : 'text-gray-300'
                        } ${interactive ? 'hover:text-yellow-400 cursor-pointer' : ''}`}
                        disabled={!interactive}
                        data-oid="5uebagn"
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
            data-oid="zpztfmg"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="-6frlfy"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="yma.6oh"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="41_ldnd"
                    >
                        <span data-oid="tjvd3-:">9:41</span>
                        <div className="flex gap-1" data-oid="q8s-6kn">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="wm5z8zc"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="lc:1pyf"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="x7z5-gl"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="-.6_sih"
                    >
                        <div className="flex items-center justify-between" data-oid="2:e-cmc">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="a402fl."
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid=".soja4."
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid=".oowd7s"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="hkrq50t">
                                التقييمات والمراجعات
                            </h1>
                            <button
                                onClick={() => setShowWriteReview(true)}
                                className="text-white"
                                data-oid="gazx7r_"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="rdykxi_"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                        data-oid="2sve-kq"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-blue-100 text-sm mt-1" data-oid="ha7tn.4">
                            {reviewList.length} تقييم • متوسط {averageRating.toFixed(1)} نجوم
                        </p>
                    </div>

                    {/* Rating Summary */}
                    <div className="p-6 bg-white border-b border-gray-200" data-oid="uk25y7m">
                        <div className="text-center mb-4" data-oid="ff5xuvx">
                            <div
                                className="text-3xl font-bold text-gray-800 mb-2"
                                data-oid="0krhviq"
                            >
                                {averageRating.toFixed(1)}
                            </div>
                            {renderStars(Math.round(averageRating))}
                            <p className="text-sm text-gray-500 mt-2" data-oid="a9udnef">
                                بناءً على {reviewList.length} تقييم
                            </p>
                        </div>

                        {/* Rating Distribution */}
                        <div className="space-y-2" data-oid="-6yhr1a">
                            {[5, 4, 3, 2, 1].map((rating) => {
                                const count = reviewList.filter((r) => r.rating === rating).length;
                                const percentage = (count / reviewList.length) * 100;
                                return (
                                    <div
                                        key={rating}
                                        className="flex items-center gap-3"
                                        data-oid="s97gktj"
                                    >
                                        <span
                                            className="text-sm text-gray-600 w-8"
                                            data-oid=".3yu44k"
                                        >
                                            {rating} ⭐
                                        </span>
                                        <div
                                            className="flex-1 bg-gray-200 rounded-full h-2"
                                            data-oid="0cioa:2"
                                        >
                                            <div
                                                className="bg-yellow-500 h-2 rounded-full"
                                                style={{ width: `${percentage}%` }}
                                                data-oid=".ncxlf5"
                                            ></div>
                                        </div>
                                        <span
                                            className="text-sm text-gray-500 w-8"
                                            data-oid="ksl9z6l"
                                        >
                                            {count}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Reviews List */}
                    <div className="flex-1 overflow-y-auto" data-oid="b-dn0e4">
                        <div className="divide-y divide-gray-100" data-oid="f.1yko7">
                            {reviewList.map((review) => (
                                <div key={review.id} className="p-6" data-oid="nha0lmk">
                                    {/* Review Header */}
                                    <div
                                        className="flex items-center gap-3 mb-3"
                                        data-oid="a5znzes"
                                    >
                                        <div
                                            className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm"
                                            data-oid="web-1jc"
                                        >
                                            {review.consultantAvatar}
                                        </div>
                                        <div className="flex-1 text-right" data-oid=":8:s2oh">
                                            <h3
                                                className="font-bold text-gray-800"
                                                data-oid="5r4b9:x"
                                            >
                                                {review.consultantName}
                                            </h3>
                                            <p className="text-sm text-blue-600" data-oid="f5_vhvt">
                                                {review.consultantSpecialty}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Rating and Date */}
                                    <div
                                        className="flex items-center justify-between mb-3"
                                        data-oid="sixf41g"
                                    >
                                        <div className="flex items-center gap-2" data-oid="b.k5k1j">
                                            <span
                                                className="text-xs text-gray-500"
                                                data-oid="7wib0ev"
                                            >
                                                {formatDate(review.date)}
                                            </span>
                                            <span
                                                className={`text-xs px-2 py-1 rounded-full ${
                                                    review.consultationType === 'voice'
                                                        ? 'bg-green-100 text-green-700'
                                                        : 'bg-blue-100 text-blue-700'
                                                }`}
                                                data-oid="wj5pcb_"
                                            >
                                                {review.consultationType === 'voice'
                                                    ? 'مكالمة صوتية'
                                                    : 'استشارة كتابية'}
                                            </span>
                                            {review.isAnonymous && (
                                                <span
                                                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                                                    data-oid="v:7lchr"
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
                                        data-oid="1aw5_5y"
                                    >
                                        {review.reviewText}
                                    </p>

                                    {/* Consultant Response */}
                                    {review.response && (
                                        <div
                                            className="bg-blue-50 rounded-lg p-3 mb-4 border-r-4 border-blue-500"
                                            data-oid="a6bcyeg"
                                        >
                                            <div
                                                className="flex items-center gap-2 mb-2"
                                                data-oid="hbzzdmv"
                                            >
                                                <span
                                                    className="text-xs text-blue-600"
                                                    data-oid=".ut6tep"
                                                >
                                                    {formatDate(review.response.date)}
                                                </span>
                                                <span
                                                    className="text-sm font-medium text-blue-800"
                                                    data-oid="pex3:9i"
                                                >
                                                    رد المستشار:
                                                </span>
                                            </div>
                                            <p
                                                className="text-sm text-blue-700 text-right"
                                                data-oid="9p8xy-c"
                                            >
                                                {review.response.text}
                                            </p>
                                        </div>
                                    )}

                                    {/* Review Actions */}
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="tyzmfqe"
                                    >
                                        <div className="flex items-center gap-4" data-oid="al98s.h">
                                            <button
                                                className="text-gray-400 hover:text-gray-600 text-sm"
                                                data-oid="cb7xcj5"
                                            >
                                                إبلاغ
                                            </button>
                                            <button
                                                className="text-gray-400 hover:text-gray-600 text-sm"
                                                data-oid="2n:-p1w"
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
                                            data-oid="znmdo8u"
                                        >
                                            <span data-oid="zeyp_68">{review.helpfulCount}</span>
                                            <span data-oid="gx.xrsg">مفيد</span>
                                            <svg
                                                className="w-4 h-4"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="ub1968f"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                                                    data-oid="-bihjee"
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
                            data-oid=":64m9o4"
                        >
                            <div
                                className="bg-white rounded-xl p-6 w-full max-w-sm max-h-[80%] overflow-y-auto"
                                data-oid="l3gjjd3"
                            >
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid="-gmxf1z"
                                >
                                    <button
                                        onClick={() => setShowWriteReview(false)}
                                        className="text-gray-500"
                                        data-oid="pt.-v03"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="03_wf0v"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M6 18L18 6M6 6l12 12"
                                                data-oid="0jd-v:k"
                                            />
                                        </svg>
                                    </button>
                                    <h2 className="text-lg font-bold" data-oid="qs37j-_">
                                        كتابة تقييم
                                    </h2>
                                </div>

                                <div className="space-y-4" data-oid="-yrx-0:">
                                    {/* Rating */}
                                    <div className="text-center" data-oid="n1ipp0u">
                                        <p
                                            className="text-sm text-gray-600 mb-2"
                                            data-oid="b.1.c0n"
                                        >
                                            تقييمك للاستشارة
                                        </p>
                                        {renderStars(newReview.rating, true, (rating) =>
                                            setNewReview({ ...newReview, rating }),
                                        )}
                                    </div>

                                    {/* Review Text */}
                                    <div data-oid="ut0dtra">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-2 text-right"
                                            data-oid="x.7:z-3"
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
                                            data-oid="xuy7xav"
                                        />

                                        <p
                                            className="text-xs text-gray-500 mt-1 text-right"
                                            data-oid="meui_cm"
                                        >
                                            {newReview.reviewText.length}/500
                                        </p>
                                    </div>

                                    {/* Anonymous Option */}
                                    <label
                                        className="flex items-center justify-end gap-2 text-sm"
                                        data-oid="rjdz1xl"
                                    >
                                        <span data-oid="446c92m">نشر التقييم بشكل مجهول</span>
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
                                            data-oid="fxfow_g"
                                        />
                                    </label>

                                    <div className="flex gap-3 pt-4" data-oid="98nmgsv">
                                        <button
                                            onClick={() => setShowWriteReview(false)}
                                            className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium"
                                            data-oid="as-_30z"
                                        >
                                            إلغاء
                                        </button>
                                        <button
                                            onClick={submitReview}
                                            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold"
                                            data-oid="u4ys32q"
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
