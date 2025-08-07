'use client';

import { useState } from 'react';

interface ChatMessage {
    id: number;
    senderId: string;
    senderName: string;
    message: string;
    timestamp: string;
    isFromUser: boolean;
    type: 'text' | 'image' | 'file';
}

interface ChatConversation {
    id: number;
    consultantId: number;
    consultantName: string;
    consultantAvatar: string;
    consultantSpecialty: string;
    lastMessage: string;
    lastMessageTime: string;
    unreadCount: number;
    isOnline: boolean;
    messages: ChatMessage[];
}

// Sample chat data
const chatConversations: ChatConversation[] = [
    {
        id: 1,
        consultantId: 1,
        consultantName: 'د. أحمد محمد',
        consultantAvatar: 'أ',
        consultantSpecialty: 'استشاري قانوني',
        lastMessage: 'شكراً لك، سأراجع الوثائق وأرد عليك قريباً',
        lastMessageTime: '10:30 ص',
        unreadCount: 0,
        isOnline: true,
        messages: [
            {
                id: 1,
                senderId: 'user',
                senderName: 'محمد أحمد',
                message: 'السلام عليكم دكتور، أحتاج استشارة قانونية بخصوص عقد العمل',
                timestamp: '10:15 ص',
                isFromUser: true,
                type: 'text',
            },
            {
                id: 2,
                senderId: 'consultant',
                senderName: 'د. أحمد محمد',
                message:
                    'وعليكم السلام، أهلاً بك. يمكنني مساعدتك في هذا الأمر. هل يمكنك إرسال نسخة من العقد؟',
                timestamp: '10:18 ص',
                isFromUser: false,
                type: 'text',
            },
            {
                id: 3,
                senderId: 'user',
                senderName: 'محمد أحمد',
                message: 'بالطبع، سأرسل لك العقد الآن',
                timestamp: '10:20 ص',
                isFromUser: true,
                type: 'text',
            },
            {
                id: 4,
                senderId: 'consultant',
                senderName: 'د. أحمد محمد',
                message: 'شكراً لك، سأراجع الوثائق وأرد عليك قريباً',
                timestamp: '10:30 ص',
                isFromUser: false,
                type: 'text',
            },
        ],
    },
    {
        id: 2,
        consultantId: 2,
        consultantName: 'د. فاطمة علي',
        consultantAvatar: 'ف',
        consultantSpecialty: 'استشارية طبية',
        lastMessage: 'أنصحك بإجراء الفحوصات التي ذكرتها',
        lastMessageTime: 'أمس',
        unreadCount: 2,
        isOnline: false,
        messages: [
            {
                id: 1,
                senderId: 'user',
                senderName: 'محمد أحمد',
                message: 'دكتورة، أشعر بألم في المعدة منذ يومين',
                timestamp: 'أمس 2:00 م',
                isFromUser: true,
                type: 'text',
            },
            {
                id: 2,
                senderId: 'consultant',
                senderName: 'د. فاطمة علي',
                message: 'أنصحك بإجراء الفحوصات التي ذكرتها',
                timestamp: 'أمس 2:15 م',
                isFromUser: false,
                type: 'text',
            },
        ],
    },
    {
        id: 3,
        consultantId: 3,
        consultantName: 'م. سارة أحمد',
        consultantAvatar: 'س',
        consultantSpecialty: 'استشارية تقنية',
        lastMessage: 'يمكنني مساعدتك في تطوير التطبيق',
        lastMessageTime: '3 أيام',
        unreadCount: 0,
        isOnline: true,
        messages: [
            {
                id: 1,
                senderId: 'user',
                senderName: 'محمد أحمد',
                message: 'أحتاج مساعدة في تطوير تطبيق جوال',
                timestamp: 'منذ 3 أيام',
                isFromUser: true,
                type: 'text',
            },
            {
                id: 2,
                senderId: 'consultant',
                senderName: 'م. سارة أحمد',
                message: 'يمكنني مساعدتك في تطوير التطبيق',
                timestamp: 'منذ 3 أيام',
                isFromUser: false,
                type: 'text',
            },
        ],
    },
];

export default function ChatPage() {
    const [selectedChat, setSelectedChat] = useState<ChatConversation | null>(null);
    const [newMessage, setNewMessage] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredChats = chatConversations.filter(
        (chat) =>
            chat.consultantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            chat.consultantSpecialty.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    const handleSendMessage = () => {
        if (!newMessage.trim() || !selectedChat) return;

        const message: ChatMessage = {
            id: selectedChat.messages.length + 1,
            senderId: 'user',
            senderName: 'محمد أحمد',
            message: newMessage,
            timestamp: new Date().toLocaleTimeString('ar-SA', {
                hour: '2-digit',
                minute: '2-digit',
            }),
            isFromUser: true,
            type: 'text',
        };

        // Update the selected chat with the new message
        const updatedChat = {
            ...selectedChat,
            messages: [...selectedChat.messages, message],
            lastMessage: newMessage,
            lastMessageTime: 'الآن',
        };

        setSelectedChat(updatedChat);
        setNewMessage('');

        // Simulate consultant response after 2 seconds
        setTimeout(() => {
            const consultantResponse: ChatMessage = {
                id: updatedChat.messages.length + 1,
                senderId: 'consultant',
                senderName: selectedChat.consultantName,
                message: 'شكراً لك على رسالتك، سأرد عليك قريباً',
                timestamp: new Date().toLocaleTimeString('ar-SA', {
                    hour: '2-digit',
                    minute: '2-digit',
                }),
                isFromUser: false,
                type: 'text',
            };

            setSelectedChat((prev) =>
                prev
                    ? {
                          ...prev,
                          messages: [...prev.messages, consultantResponse],
                          lastMessage: consultantResponse.message,
                          lastMessageTime: 'الآن',
                      }
                    : null,
            );
        }, 2000);
    };

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="vqqhz3g"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="g6e-oxt"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="v8iw81b"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="jxenr3w"
                    >
                        <span data-oid="7nj5hh1">9:41</span>
                        <div className="flex gap-1" data-oid="-eirh9f">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="6cxdnhu"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="qiuqlp0"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="nk.ncg4"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="aq.jftt"
                    >
                        <div className="flex items-center justify-between" data-oid="jdxuck0">
                            {selectedChat ? (
                                <>
                                    <button
                                        onClick={() => setSelectedChat(null)}
                                        className="text-white"
                                        data-oid="e6rubt8"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="4v_ure6"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 19l-7-7 7-7"
                                                data-oid="uq:69pt"
                                            />
                                        </svg>
                                    </button>
                                    <div className="flex items-center gap-3" data-oid="hj-mka7">
                                        <div className="text-right" data-oid="q0_.v82">
                                            <h1 className="text-lg font-bold" data-oid="dyt0-yt">
                                                {selectedChat.consultantName}
                                            </h1>
                                            <p className="text-blue-100 text-xs" data-oid="3mr1t6-">
                                                {selectedChat.isOnline ? 'متاح الآن' : 'غير متاح'}
                                            </p>
                                        </div>
                                        <div className="relative" data-oid="u3s960u">
                                            <div
                                                className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-white font-bold"
                                                data-oid="ls95kxs"
                                            >
                                                {selectedChat.consultantAvatar}
                                            </div>
                                            <div
                                                className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${selectedChat.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                                data-oid="by:9e.a"
                                            ></div>
                                        </div>
                                    </div>
                                    <div className="w-6" data-oid="qogierv"></div>
                                </>
                            ) : (
                                <>
                                    <button
                                        onClick={() => window.history.back()}
                                        className="text-white"
                                        data-oid="nlqd0f9"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="i_nwd0b"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 19l-7-7 7-7"
                                                data-oid="xlyv7r9"
                                            />
                                        </svg>
                                    </button>
                                    <h1 className="text-xl font-bold" data-oid="qtcocbn">
                                        المحادثات
                                    </h1>
                                    <div className="w-6" data-oid=".e9skvn"></div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-hidden flex flex-col" data-oid="575kw7d">
                        {!selectedChat ? (
                            /* Chat List */
                            <>
                                {/* Search Bar */}
                                <div
                                    className="p-4 bg-white border-b border-gray-200"
                                    data-oid="te:9:t-"
                                >
                                    <div className="relative" data-oid="d5ax9.4">
                                        <input
                                            type="text"
                                            placeholder="ابحث في المحادثات..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="w-full p-3 pr-10 border border-gray-200 rounded-xl bg-gray-50 text-right text-sm"
                                            data-oid="0e2cnfh"
                                        />

                                        <svg
                                            className="w-4 h-4 absolute right-3 top-3.5 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="lr_r2l."
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                                data-oid="mdbbxxc"
                                            />
                                        </svg>
                                    </div>
                                </div>

                                {/* Chat List */}
                                <div className="flex-1 overflow-y-auto" data-oid="12:ozrn">
                                    {filteredChats.length === 0 ? (
                                        <div
                                            className="flex flex-col items-center justify-center h-full text-gray-500"
                                            data-oid="oowue75"
                                        >
                                            <div className="text-4xl mb-4" data-oid="qwo9yks">
                                                💬
                                            </div>
                                            <p className="text-center" data-oid="u2sc.zc">
                                                لا توجد محادثات
                                            </p>
                                            <p
                                                className="text-sm text-center mt-2"
                                                data-oid="6ho257w"
                                            >
                                                ابدأ محادثة جديدة مع أحد المستشارين
                                            </p>
                                        </div>
                                    ) : (
                                        <div
                                            className="divide-y divide-gray-100"
                                            data-oid="4b9:uoo"
                                        >
                                            {filteredChats.map((chat) => (
                                                <div
                                                    key={chat.id}
                                                    className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                                                    onClick={() => setSelectedChat(chat)}
                                                    data-oid="z719:o6"
                                                >
                                                    <div
                                                        className="flex items-center gap-3"
                                                        data-oid="gu:sgds"
                                                    >
                                                        <div
                                                            className="relative"
                                                            data-oid="by4:c1q"
                                                        >
                                                            <div
                                                                className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                                                data-oid="1:-2njc"
                                                            >
                                                                {chat.consultantAvatar}
                                                            </div>
                                                            <div
                                                                className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${chat.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                                                data-oid="uh:ir8w"
                                                            ></div>
                                                        </div>
                                                        <div
                                                            className="flex-1 text-right"
                                                            data-oid="j0bse7d"
                                                        >
                                                            <div
                                                                className="flex items-center justify-between mb-1"
                                                                data-oid="odh_nvp"
                                                            >
                                                                <div
                                                                    className="flex items-center gap-2"
                                                                    data-oid="q4bdyh8"
                                                                >
                                                                    <span
                                                                        className="text-xs text-gray-500"
                                                                        data-oid="p.1:68n"
                                                                    >
                                                                        {chat.lastMessageTime}
                                                                    </span>
                                                                    {chat.unreadCount > 0 && (
                                                                        <span
                                                                            className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                                                                            data-oid="s7iebzt"
                                                                        >
                                                                            {chat.unreadCount}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <h3
                                                                    className="font-bold text-gray-800"
                                                                    data-oid="8t.9jp0"
                                                                >
                                                                    {chat.consultantName}
                                                                </h3>
                                                            </div>
                                                            <p
                                                                className="text-sm text-gray-500 mb-1"
                                                                data-oid=":uh4j1_"
                                                            >
                                                                {chat.consultantSpecialty}
                                                            </p>
                                                            <p
                                                                className="text-sm text-gray-600 truncate"
                                                                data-oid="4b2e:nt"
                                                            >
                                                                {chat.lastMessage}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            /* Individual Chat */
                            <>
                                {/* Messages */}
                                <div
                                    className="flex-1 overflow-y-auto p-4 space-y-4"
                                    data-oid="z3zxeui"
                                >
                                    {selectedChat.messages.map((message) => (
                                        <div
                                            key={message.id}
                                            className={`flex ${message.isFromUser ? 'justify-start' : 'justify-end'}`}
                                            data-oid=".onm-qb"
                                        >
                                            <div
                                                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                                                    message.isFromUser
                                                        ? 'bg-blue-600 text-white'
                                                        : 'bg-gray-200 text-gray-800'
                                                }`}
                                                data-oid="2olvcz8"
                                            >
                                                <p className="text-sm" data-oid="p6:n9_w">
                                                    {message.message}
                                                </p>
                                                <p
                                                    className={`text-xs mt-1 ${
                                                        message.isFromUser
                                                            ? 'text-blue-100'
                                                            : 'text-gray-500'
                                                    }`}
                                                    data-oid="o_t0gh-"
                                                >
                                                    {message.timestamp}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Message Input */}
                                <div
                                    className="p-4 bg-white border-t border-gray-200"
                                    data-oid=".6bf2x5"
                                >
                                    <div className="flex items-center gap-2" data-oid="auucsej">
                                        <button
                                            onClick={handleSendMessage}
                                            disabled={!newMessage.trim()}
                                            className="bg-blue-600 text-white p-2 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
                                            data-oid="es48mn:"
                                        >
                                            <svg
                                                className="w-5 h-5 transform rotate-180"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="4e9kniy"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                                                    data-oid="c:z7hy8"
                                                />
                                            </svg>
                                        </button>
                                        <button className="text-gray-400 p-2" data-oid="ch60.mo">
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="skr-c0u"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                                                    data-oid="c:aet0v"
                                                />
                                            </svg>
                                        </button>
                                        <input
                                            type="text"
                                            value={newMessage}
                                            onChange={(e) => setNewMessage(e.target.value)}
                                            onKeyPress={(e) =>
                                                e.key === 'Enter' && handleSendMessage()
                                            }
                                            placeholder="اكتب رسالتك..."
                                            className="flex-1 p-3 border border-gray-200 rounded-full text-right text-sm focus:outline-none focus:border-blue-500"
                                            data-oid="j2gacbw"
                                        />
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
