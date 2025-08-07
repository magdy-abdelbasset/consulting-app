'use client';

import { useState } from 'react';

export default function ConsultantClients() {
    const [activeTab, setActiveTab] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const clients = [
        {
            id: 1,
            name: 'أحمد محمد علي',
            phone: '+966501234567',
            email: 'ahmed@example.com',
            consultations: 8,
            totalSpent: 1200,
            lastConsultation: '2024-01-15',
            rating: 5,
            status: 'active',
            notes: 'عميل مميز، يحتاج متابعة دورية',
            joinDate: '2023-06-15',
        },
        {
            id: 2,
            name: 'فاطمة سالم',
            phone: '+966507654321',
            email: 'fatima@example.com',
            consultations: 3,
            totalSpent: 450,
            lastConsultation: '2024-01-10',
            rating: 4,
            status: 'active',
            notes: 'تحتاج استشارات متخصصة',
            joinDate: '2023-11-20',
        },
        {
            id: 3,
            name: 'محمد الأحمد',
            phone: '+966509876543',
            email: 'mohammed@example.com',
            consultations: 12,
            totalSpent: 1800,
            lastConsultation: '2023-12-20',
            rating: 5,
            status: 'inactive',
            notes: 'لم يحجز منذ فترة، يحتاج متابعة',
            joinDate: '2023-03-10',
        },
        {
            id: 4,
            name: 'سارة أحمد',
            phone: '+966502468135',
            email: 'sara@example.com',
            consultations: 2,
            totalSpent: 300,
            lastConsultation: '2024-01-12',
            rating: 4,
            status: 'new',
            notes: 'عميلة جديدة، تحتاج اهتمام خاص',
            joinDate: '2024-01-05',
        },
    ];

    const filteredClients = clients.filter((client) => {
        const matchesSearch =
            client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            client.phone.includes(searchTerm) ||
            client.email.toLowerCase().includes(searchTerm.toLowerCase());

        if (activeTab === 'all') return matchesSearch;
        if (activeTab === 'active') return matchesSearch && client.status === 'active';
        if (activeTab === 'new') return matchesSearch && client.status === 'new';
        if (activeTab === 'inactive') return matchesSearch && client.status === 'inactive';

        return matchesSearch;
    });

    const getStatusColor = (status) => {
        switch (status) {
            case 'active':
                return 'bg-green-100 text-green-600';
            case 'new':
                return 'bg-blue-100 text-blue-600';
            case 'inactive':
                return 'bg-gray-100 text-gray-600';
            default:
                return 'bg-gray-100 text-gray-600';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'active':
                return 'نشط';
            case 'new':
                return 'جديد';
            case 'inactive':
                return 'غير نشط';
            default:
                return 'غير محدد';
        }
    };

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="aint64u"
        >
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="hkb98_p"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="k4s1fxk"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="axsg2kl"
                    >
                        <span data-oid="nk7ksfe">9:41</span>
                        <div className="flex gap-1" data-oid="ubp79ul">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="b4js1l:"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="xd-vi28"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="6w4r9iq"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white"
                        data-oid="fjtm--c"
                    >
                        <div className="flex items-center justify-between mb-2" data-oid="lidbwsc">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="bl_i287"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="qvhhdw6"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="trendtx"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="l44-fr9">
                                إدارة العملاء
                            </h1>
                            <button className="text-white" data-oid="6qg7ysh">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="9j65hr_"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                        data-oid="bxpiznr"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-green-100 text-sm" data-oid="8lwg73i">
                            تابع وأدر عملائك بسهولة
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="p-4" data-oid="be:ne:t">
                        <div className="relative" data-oid="-u84pzo">
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="البحث عن عميل..."
                                className="w-full p-3 pr-10 border border-gray-200 rounded-xl bg-gray-50 text-right"
                                data-oid="mgp_i74"
                            />

                            <svg
                                className="w-5 h-5 absolute right-3 top-3.5 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                data-oid="lf3mn28"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    data-oid="rurdf2w"
                                />
                            </svg>
                        </div>
                    </div>

                    {/* Filter Tabs */}
                    <div className="px-4 mb-4" data-oid="4cnkg0n">
                        <div className="flex gap-2 overflow-x-auto" data-oid="hkd2f.i">
                            {[
                                { id: 'all', label: 'الكل', count: clients.length },
                                {
                                    id: 'active',
                                    label: 'نشط',
                                    count: clients.filter((c) => c.status === 'active').length,
                                },
                                {
                                    id: 'new',
                                    label: 'جديد',
                                    count: clients.filter((c) => c.status === 'new').length,
                                },
                                {
                                    id: 'inactive',
                                    label: 'غير نشط',
                                    count: clients.filter((c) => c.status === 'inactive').length,
                                },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                                        activeTab === tab.id
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-100 text-gray-600'
                                    }`}
                                    data-oid="8aqqmw_"
                                >
                                    {tab.label} ({tab.count})
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Clients List */}
                    <div className="flex-1 overflow-y-auto px-4" data-oid="kp30cjf">
                        <div className="space-y-3" data-oid="9:9fjnk">
                            {filteredClients.map((client) => (
                                <div
                                    key={client.id}
                                    className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                                    data-oid="uwlz0k-"
                                >
                                    <div
                                        className="flex items-start justify-between mb-3"
                                        data-oid="q5bn9h:"
                                    >
                                        <div className="flex items-center gap-2" data-oid=".rbq44w">
                                            <span
                                                className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(client.status)}`}
                                                data-oid="z11qxzk"
                                            >
                                                {getStatusText(client.status)}
                                            </span>
                                            <div
                                                className="flex items-center gap-1"
                                                data-oid="c4jw_1q"
                                            >
                                                {[...Array(client.rating)].map((_, i) => (
                                                    <span
                                                        key={i}
                                                        className="text-yellow-400 text-xs"
                                                        data-oid=":.4ua:9"
                                                    >
                                                        ⭐
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="text-right" data-oid="7kw3m3-">
                                            <div
                                                className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm mb-2"
                                                data-oid="qfzy8e9"
                                            >
                                                {client.name.charAt(0)}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="text-right mb-3" data-oid="vmgq8wy">
                                        <h3
                                            className="font-bold text-gray-800 text-sm"
                                            data-oid="8nkokem"
                                        >
                                            {client.name}
                                        </h3>
                                        <p className="text-xs text-gray-500" data-oid="zcg4lme">
                                            {client.phone}
                                        </p>
                                        <p className="text-xs text-gray-500" data-oid="8vvxay0">
                                            {client.email}
                                        </p>
                                    </div>

                                    <div
                                        className="grid grid-cols-3 gap-2 mb-3 text-center"
                                        data-oid="bb1fnyk"
                                    >
                                        <div
                                            className="bg-blue-50 rounded-lg p-2"
                                            data-oid="8q7ioc_"
                                        >
                                            <div
                                                className="text-sm font-bold text-blue-600"
                                                data-oid="uiuf:l:"
                                            >
                                                {client.consultations}
                                            </div>
                                            <div
                                                className="text-xs text-blue-500"
                                                data-oid="9lmsmay"
                                            >
                                                استشارة
                                            </div>
                                        </div>
                                        <div
                                            className="bg-green-50 rounded-lg p-2"
                                            data-oid="om.v0-x"
                                        >
                                            <div
                                                className="text-sm font-bold text-green-600"
                                                data-oid="4fmfkbj"
                                            >
                                                {client.totalSpent}
                                            </div>
                                            <div
                                                className="text-xs text-green-500"
                                                data-oid="_223tn-"
                                            >
                                                ريال
                                            </div>
                                        </div>
                                        <div
                                            className="bg-purple-50 rounded-lg p-2"
                                            data-oid="xldqwr5"
                                        >
                                            <div
                                                className="text-sm font-bold text-purple-600"
                                                data-oid="1cd49ks"
                                            >
                                                {new Date(
                                                    client.lastConsultation,
                                                ).toLocaleDateString('ar-SA', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                })}
                                            </div>
                                            <div
                                                className="text-xs text-purple-500"
                                                data-oid="sm3a8xe"
                                            >
                                                آخر زيارة
                                            </div>
                                        </div>
                                    </div>

                                    {client.notes && (
                                        <div
                                            className="bg-gray-50 rounded-lg p-2 mb-3"
                                            data-oid="_.0hiws"
                                        >
                                            <p
                                                className="text-xs text-gray-600 text-right"
                                                data-oid="y6b3mrf"
                                            >
                                                {client.notes}
                                            </p>
                                        </div>
                                    )}

                                    <div className="flex gap-2" data-oid="3.x9nl.">
                                        <button
                                            className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-xs font-medium"
                                            data-oid="pbo0fd."
                                        >
                                            💬 محادثة
                                        </button>
                                        <button
                                            className="flex-1 bg-green-600 text-white py-2 rounded-lg text-xs font-medium"
                                            data-oid="l..w7ct"
                                        >
                                            📞 اتصال
                                        </button>
                                        <button
                                            className="flex-1 bg-purple-600 text-white py-2 rounded-lg text-xs font-medium"
                                            data-oid="azs9wf2"
                                        >
                                            📋 تفاصيل
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {filteredClients.length === 0 && (
                            <div className="text-center py-8" data-oid="4jsjjsk">
                                <div className="text-4xl mb-4" data-oid="gyi5p2g">
                                    👥
                                </div>
                                <h3
                                    className="text-lg font-bold text-gray-800 mb-2"
                                    data-oid="bm3ewuz"
                                >
                                    لا توجد نتائج
                                </h3>
                                <p className="text-sm text-gray-500" data-oid="2diwv-j">
                                    لم يتم العثور على عملاء مطابقين للبحث
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Bottom Stats */}
                    <div className="p-4 border-t border-gray-200 bg-white" data-oid="8t30khn">
                        <div className="grid grid-cols-3 gap-4 text-center" data-oid="7lncrg-">
                            <div data-oid="d6tbt0m">
                                <div className="text-lg font-bold text-blue-600" data-oid="8_iiiww">
                                    {clients.length}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="vai5ao:">
                                    إجمالي العملاء
                                </div>
                            </div>
                            <div data-oid="ps6dflg">
                                <div
                                    className="text-lg font-bold text-green-600"
                                    data-oid="3w:k7a4"
                                >
                                    {clients.reduce((sum, client) => sum + client.totalSpent, 0)}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="nxcja1c">
                                    إجمالي الأرباح
                                </div>
                            </div>
                            <div data-oid="sw82toe">
                                <div
                                    className="text-lg font-bold text-purple-600"
                                    data-oid="dbcvox_"
                                >
                                    {(
                                        clients.reduce((sum, client) => sum + client.rating, 0) /
                                        clients.length
                                    ).toFixed(1)}
                                </div>
                                <div className="text-xs text-gray-500" data-oid="ud43zvv">
                                    متوسط التقييم
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
