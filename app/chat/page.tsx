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
            data-oid="62bsmqj"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="mf24q4a"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="-k.hily"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="5an7vi3"
                    >
                        <span data-oid=":8kmxxt">9:41</span>
                        <div className="flex gap-1" data-oid="w4h3p1l">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="817.24m"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="f98e3xj"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="42j3r_p"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="7t7uyd:"
                    >
                        <div className="flex items-center justify-between" data-oid="c-yjvga">
                            {selectedChat ? (
                                <>
                                    <button
                                        onClick={() => setSelectedChat(null)}
                                        className="text-white"
                                        data-oid="37ux:ks"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="qpm4hll"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 19l-7-7 7-7"
                                                data-oid="atsylbe"
                                            />
                                        </svg>
                                    </button>
                                    <div className="flex items-center gap-3" data-oid="jpilqqn">
                                        <div className="text-right" data-oid="_p3hyvp">
                                            <h1 className="text-lg font-bold" data-oid="otdy.yx">
                                                {selectedChat.consultantName}
                                            </h1>
                                            <p className="text-blue-100 text-xs" data-oid="j5pqpes">
                                                {selectedChat.isOnline ? 'متاح الآن' : 'غير متاح'}
                                            </p>
                                        </div>
                                        <div className="relative" data-oid="wc31ivv">
                                            <div
                                                className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-white font-bold"
                                                data-oid="e_r0yat"
                                            >
                                                {selectedChat.consultantAvatar}
                                            </div>
                                            <div
                                                className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${selectedChat.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                                data-oid="5mjun4x"
                                            ></div>
                                        </div>
                                    </div>
                                    <div className="w-6" data-oid="59x5qhb"></div>
                                </>
                            ) : (
                                <>
                                    <button
                                        onClick={() => window.history.back()}
                                        className="text-white"
                                        data-oid="j7jhsjf"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="_5vbj8k"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 19l-7-7 7-7"
                                                data-oid="ovgjknw"
                                            />
                                        </svg>
                                    </button>
                                    <h1 className="text-xl font-bold" data-oid=":g46r3c">
                                        المحادثات
                                    </h1>
                                    <div className="w-6" data-oid="smr.lf1"></div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-hidden flex flex-col" data-oid="3inuatm">
                        {!selectedChat ? (
                            /* Chat List */
                            <>
                                {/* Search Bar */}
                                <div
                                    className="p-4 bg-white border-b border-gray-200"
                                    data-oid="1qpt6l6"
                                >
                                    <div className="relative" data-oid="e7rcgih">
                                        <input
                                            type="text"
                                            placeholder="ابحث في المحادثات..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="w-full p-3 pr-10 border border-gray-200 rounded-xl bg-gray-50 text-right text-sm"
                                            data-oid="wdxaj-m"
                                        />

                                        <svg
                                            className="w-4 h-4 absolute right-3 top-3.5 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="unliqob"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                                data-oid="7zb6v2y"
                                            />
                                        </svg>
                                    </div>
                                </div>

                                {/* Chat List */}
                                <div className="flex-1 overflow-y-auto" data-oid="azq0.f-">
                                    {filteredChats.length === 0 ? (
                                        <div
                                            className="flex flex-col items-center justify-center h-full text-gray-500"
                                            data-oid="lss1_cb"
                                        >
                                            <div className="text-4xl mb-4" data-oid="4-5e7iw">
                                                💬
                                            </div>
                                            <p className="text-center" data-oid="6:0z7sf">
                                                لا توجد محادثات
                                            </p>
                                            <p
                                                className="text-sm text-center mt-2"
                                                data-oid="kzfit2h"
                                            >
                                                ابدأ محادثة جديدة مع أحد المستشارين
                                            </p>
                                        </div>
                                    ) : (
                                        <div
                                            className="divide-y divide-gray-100"
                                            data-oid="axgxizv"
                                        >
                                            {filteredChats.map((chat) => (
                                                <div
                                                    key={chat.id}
                                                    className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                                                    onClick={() => setSelectedChat(chat)}
                                                    data-oid="ick9e6w"
                                                >
                                                    <div
                                                        className="flex items-center gap-3"
                                                        data-oid="w8oxm4a"
                                                    >
                                                        <div
                                                            className="relative"
                                                            data-oid="dxznaod"
                                                        >
                                                            <div
                                                                className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                                                data-oid="j63qgt4"
                                                            >
                                                                {chat.consultantAvatar}
                                                            </div>
                                                            <div
                                                                className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${chat.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                                                data-oid="4h5jc75"
                                                            ></div>
                                                        </div>
                                                        <div
                                                            className="flex-1 text-right"
                                                            data-oid="nk12lg4"
                                                        >
                                                            <div
                                                                className="flex items-center justify-between mb-1"
                                                                data-oid="0cw_sm9"
                                                            >
                                                                <div
                                                                    className="flex items-center gap-2"
                                                                    data-oid="xcq7-sb"
                                                                >
                                                                    <span
                                                                        className="text-xs text-gray-500"
                                                                        data-oid="1vi5gib"
                                                                    >
                                                                        {chat.lastMessageTime}
                                                                    </span>
                                                                    {chat.unreadCount > 0 && (
                                                                        <span
                                                                            className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                                                                            data-oid="hi--o1f"
                                                                        >
                                                                            {chat.unreadCount}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <h3
                                                                    className="font-bold text-gray-800"
                                                                    data-oid="9uvp4g3"
                                                                >
                                                                    {chat.consultantName}
                                                                </h3>
                                                            </div>
                                                            <p
                                                                className="text-sm text-gray-500 mb-1"
                                                                data-oid="567.7p3"
                                                            >
                                                                {chat.consultantSpecialty}
                                                            </p>
                                                            <p
                                                                className="text-sm text-gray-600 truncate"
                                                                data-oid="l.0:051"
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
                                    data-oid="013lly6"
                                >
                                    {selectedChat.messages.map((message) => (
                                        <div
                                            key={message.id}
                                            className={`flex ${message.isFromUser ? 'justify-start' : 'justify-end'}`}
                                            data-oid="__zf.d."
                                        >
                                            <div
                                                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                                                    message.isFromUser
                                                        ? 'bg-blue-600 text-white'
                                                        : 'bg-gray-200 text-gray-800'
                                                }`}
                                                data-oid="lp_dih3"
                                            >
                                                <p className="text-sm" data-oid="a4uoq22">
                                                    {message.message}
                                                </p>
                                                <p
                                                    className={`text-xs mt-1 ${
                                                        message.isFromUser
                                                            ? 'text-blue-100'
                                                            : 'text-gray-500'
                                                    }`}
                                                    data-oid="pjj_tm0"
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
                                    data-oid="rdw7.b-"
                                >
                                    <div className="flex items-center gap-2" data-oid="yf97.ta">
                                        <button
                                            onClick={handleSendMessage}
                                            disabled={!newMessage.trim()}
                                            className="bg-blue-600 text-white p-2 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
                                            data-oid="94-.uub"
                                        >
                                            <svg
                                                className="w-5 h-5 transform rotate-180"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="xu55typ"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                                                    data-oid="5f.yzcn"
                                                />
                                            </svg>
                                        </button>
                                        <button className="text-gray-400 p-2" data-oid="nm0fijh">
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="uh8:mc4"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                                                    data-oid="8hxtix9"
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
                                            data-oid="39t1xjm"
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
