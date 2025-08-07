'use client';

export default function Page() {
    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="gesek-k"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="6l7bge6"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="79eqe1w"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="thi1i2a"
                    >
                        <span data-oid="-4smix3">9:41</span>
                        <div className="flex gap-1" data-oid="9xq44:t">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="t8t33m7"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="uitplnx"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="y2s0049"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="8la:7nf"
                    >
                        <div className="text-center" data-oid="1xnz2s4">
                            <h1 className="text-2xl font-bold mb-2" data-oid="9tgaib5">
                                منصة الاستشارات
                            </h1>
                            <p className="text-blue-100 text-sm" data-oid="e91hs3h">
                                اختر نوع التطبيق المناسب لك
                            </p>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 flex items-center justify-center p-6" data-oid="bbb54s.">
                        <div className="w-full space-y-6" data-oid="4osrach">
                            {/* Client App Option */}
                            <div
                                onClick={() => (window.location.href = '/client-app')}
                                className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white cursor-pointer hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg"
                                data-oid="fsi4-_m"
                            >
                                <div className="text-center" data-oid="9mc7q.e">
                                    <div className="text-4xl mb-4" data-oid="ajsg3o5">
                                        👤
                                    </div>
                                    <h2 className="text-xl font-bold mb-2" data-oid="r1jua3-">
                                        تطبيق العملاء
                                    </h2>
                                    <p className="text-blue-100 text-sm mb-4" data-oid=":1eewye">
                                        للعملاء الذين يريدون الحصول على استشارات من الخبراء
                                    </p>
                                    <div
                                        className="flex items-center justify-center gap-4 text-sm"
                                        data-oid="b15cy62"
                                    >
                                        <span data-oid="x61c9et">• حجز المواعيد</span>
                                        <span data-oid="pc8l8t:">• المحادثات</span>
                                        <span data-oid="vvr_mtl">• التقييمات</span>
                                    </div>
                                </div>
                            </div>

                            {/* Consultant App Option */}
                            <div
                                onClick={() => (window.location.href = '/consultant')}
                                className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white cursor-pointer hover:from-green-600 hover:to-green-700 transition-all transform hover:scale-105 shadow-lg"
                                data-oid="b8m.130"
                            >
                                <div className="text-center" data-oid="d3l9m7t">
                                    <div className="text-4xl mb-4" data-oid="6zwt.4j">
                                        👨‍💼
                                    </div>
                                    <h2 className="text-xl font-bold mb-2" data-oid="k2jbjwm">
                                        تطبيق المستشارين
                                    </h2>
                                    <p className="text-green-100 text-sm mb-4" data-oid="urhoitr">
                                        للمستشارين والخبراء لإدارة عملائهم واستشاراتهم
                                    </p>
                                    <div
                                        className="flex items-center justify-center gap-4 text-sm"
                                        data-oid="1t9t822"
                                    >
                                        <span data-oid="6t3-ay0">• إدارة العملاء</span>
                                        <span data-oid="ekw8m17">• المواعيد</span>
                                        <span data-oid="1n.q3gr">• الأرباح</span>
                                    </div>
                                </div>
                            </div>

                            {/* Admin Dashboard Option */}
                            <div
                                onClick={() => (window.location.href = '/admin')}
                                className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-6 text-white cursor-pointer hover:from-red-600 hover:to-red-700 transition-all transform hover:scale-105 shadow-lg"
                                data-oid="admin-option"
                            >
                                <div className="text-center" data-oid="admin-content">
                                    <div className="text-4xl mb-4" data-oid="admin-icon">
                                        👑
                                    </div>
                                    <h2 className="text-xl font-bold mb-2" data-oid="admin-title">
                                        لوحة الإدارة
                                    </h2>
                                    <p
                                        className="text-red-100 text-sm mb-4"
                                        data-oid="admin-description"
                                    >
                                        للمدراء والمالكين لإدارة والتحكم في كافة تفاصيل المنصة
                                    </p>
                                    <div
                                        className="flex items-center justify-center gap-4 text-sm"
                                        data-oid="admin-features"
                                    >
                                        <span data-oid="admin-users">• إدارة المستخدمين</span>
                                        <span data-oid="admin-reports">• التقارير</span>
                                        <span data-oid="admin-settings">• الإعدادات</span>
                                    </div>
                                </div>
                            </div>

                            {/* Features Comparison */}
                            <div
                                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                                data-oid="-jzrzh0"
                            >
                                <h3
                                    className="text-lg font-bold text-center mb-4 text-gray-800"
                                    data-oid="70au56i"
                                >
                                    مقارنة المميزات
                                </h3>
                                <div className="grid grid-cols-3 gap-3 text-sm" data-oid="bi_oa2o">
                                    <div className="text-center" data-oid="u3:4weq">
                                        <h4
                                            className="font-bold text-blue-600 mb-2"
                                            data-oid="fqwwtar"
                                        >
                                            العملاء
                                        </h4>
                                        <ul className="space-y-1 text-gray-600" data-oid="a.034z3">
                                            <li data-oid=".0.7hor">• البحث عن مستشارين</li>
                                            <li data-oid="y-r8gem">• حجز المواعيد</li>
                                            <li data-oid="m41fi2q">• المحادثات المباشرة</li>
                                            <li data-oid="4ch55at">• تقييم الخدمة</li>
                                            <li data-oid="vd9my5w">• سجل الاستشارات</li>
                                        </ul>
                                    </div>
                                    <div className="text-center" data-oid="wz9n.tp">
                                        <h4
                                            className="font-bold text-green-600 mb-2"
                                            data-oid="agv:q3c"
                                        >
                                            المستشارين
                                        </h4>
                                        <ul className="space-y-1 text-gray-600" data-oid="e:rj_5u">
                                            <li data-oid="p7xkz8a">• لوحة تحكم شاملة</li>
                                            <li data-oid="z5jkqvb">• إدارة المواعيد</li>
                                            <li data-oid="xyjag:i">• متابعة العملاء</li>
                                            <li data-oid="moey-pw">• تقارير الأرباح</li>
                                            <li data-oid="480:xp6">• إعداد الأوقات</li>
                                        </ul>
                                    </div>
                                    <div className="text-center" data-oid="admin-features-section">
                                        <h4
                                            className="font-bold text-red-600 mb-2"
                                            data-oid="admin-features-title"
                                        >
                                            الإدارة
                                        </h4>
                                        <ul
                                            className="space-y-1 text-gray-600"
                                            data-oid="admin-features-list"
                                        >
                                            <li data-oid="admin-feature-1">• إدارة المستخدمين</li>
                                            <li data-oid="admin-feature-2">• إدارة المستشارين</li>
                                            <li data-oid="admin-feature-3">• التقارير المالية</li>
                                            <li data-oid="admin-feature-4">• إعدادات النظام</li>
                                            <li data-oid="admin-feature-5">• مراقبة الأنشطة</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-4 text-center" data-oid="_rh8pec">
                        <p className="text-xs text-gray-500" data-oid="9g0brwr">
                            منصة شاملة لربط العملاء بالمستشارين المتخصصين
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
