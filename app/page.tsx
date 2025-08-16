'use client';

export default function Page() {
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
                        <div className="text-center">
                            <h1 className="text-2xl font-bold mb-2">منصة الاستشارات</h1>
                            <p className="text-blue-100 text-sm">اختر نوع التطبيق المناسب لك</p>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 flex items-center justify-center p-6">
                        <div className="w-full space-y-6">
                            {/* Client App Option */}
                            <div
                                onClick={() => (window.location.href = '/client-app')}
                                className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white cursor-pointer hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg"
                            >
                                <div className="text-center">
                                    <div className="text-4xl mb-4">👤</div>
                                    <h2 className="text-xl font-bold mb-2">تطبيق العملاء</h2>
                                    <p className="text-blue-100 text-sm mb-4">
                                        للعملاء الذين يريدون الحصول على استشارات من الخبراء
                                    </p>
                                    <div className="flex items-center justify-center gap-4 text-sm">
                                        <span>• حجز المواعيد</span>
                                        <span>• المحادثات</span>
                                        <span>• التقييمات</span>
                                    </div>
                                </div>
                            </div>

                            {/* Consultant App Option */}
                            <div
                                onClick={() => (window.location.href = '/consultant')}
                                className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white cursor-pointer hover:from-green-600 hover:to-green-700 transition-all transform hover:scale-105 shadow-lg"
                            >
                                <div className="text-center">
                                    <div className="text-4xl mb-4">👨‍💼</div>
                                    <h2 className="text-xl font-bold mb-2">تطبيق المستشارين</h2>
                                    <p className="text-green-100 text-sm mb-4">
                                        للمستشارين والخبراء لإدارة عملائهم واستشاراتهم
                                    </p>
                                    <div className="flex items-center justify-center gap-4 text-sm">
                                        <span>• إدارة العملاء</span>
                                        <span>• المواعيد</span>
                                        <span>• الأرباح</span>
                                    </div>
                                </div>
                            </div>

                            {/* Admin Dashboard Option */}
                            <div
                                onClick={() => (window.location.href = '/admin')}
                                className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-6 text-white cursor-pointer hover:from-red-600 hover:to-red-700 transition-all transform hover:scale-105 shadow-lg"
                            >
                                <div className="text-center">
                                    <div className="text-4xl mb-4">👑</div>
                                    <h2 className="text-xl font-bold mb-2">لوحة الإدارة</h2>
                                    <p className="text-red-100 text-sm mb-4">
                                        للمدراء والمالكين لإدارة والتحكم في كافة تفاصيل المنصة
                                    </p>
                                    <div className="flex items-center justify-center gap-4 text-sm">
                                        <span>• إدارة المستخدمين</span>
                                        <span>• التقارير</span>
                                        <span>• الإعدادات</span>
                                    </div>
                                </div>
                            </div>

                            {/* Features Comparison */}
                            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                                <h3 className="text-lg font-bold text-center mb-4 text-gray-800">
                                    مقارنة المميزات
                                </h3>
                                <div className="grid grid-cols-3 gap-3 text-sm">
                                    <div className="text-center">
                                        <h4 className="font-bold text-blue-600 mb-2">العملاء</h4>
                                        <ul className="space-y-1 text-gray-600">
                                            <li>• البحث عن مستشارين</li>
                                            <li>• حجز المواعيد</li>
                                            <li>• المحادثات المباشرة</li>
                                            <li>• تقييم الخدمة</li>
                                            <li>• سجل الاستشارات</li>
                                        </ul>
                                    </div>
                                    <div className="text-center">
                                        <h4 className="font-bold text-green-600 mb-2">
                                            المستشارين
                                        </h4>
                                        <ul className="space-y-1 text-gray-600">
                                            <li>• لوحة تحكم شاملة</li>
                                            <li>• إدارة المواعيد</li>
                                            <li>• متابعة العملاء</li>
                                            <li>• تقارير الأرباح</li>
                                            <li>• إعداد الأوقات</li>
                                        </ul>
                                    </div>
                                    <div className="text-center">
                                        <h4 className="font-bold text-red-600 mb-2">الإدارة</h4>
                                        <ul className="space-y-1 text-gray-600">
                                            <li>• إدارة المستخدمين</li>
                                            <li>• إدارة المستشارين</li>
                                            <li>• التقارير المالية</li>
                                            <li>• إعدادات النظام</li>
                                            <li>• مراقبة الأنشطة</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-4 text-center">
                        <p className="text-xs text-gray-500">
                            منصة شاملة لربط العملاء بالمستشارين المتخصصين
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
