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
            data-oid="plekq:1"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid=":flaf_n"
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="a.u_0oq"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="di--crn"
                    >
                        <span data-oid="ojoqao5">9:41</span>
                        <div className="flex gap-1" data-oid="ixpkw1n">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid="0rb:lfr"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="37z1s1i"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid=".wpsbas"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="ad08wep"
                    >
                        <div className="flex items-center justify-between" data-oid="6epy22f">
                            {selectedChat ? (
                                <>
                                    <button
                                        onClick={() => setSelectedChat(null)}
                                        className="text-white"
                                        data-oid="6yt15xp"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid=".oe1:yo"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 19l-7-7 7-7"
                                                data-oid="_sl30ki"
                                            />
                                        </svg>
                                    </button>
                                    <div className="flex items-center gap-3" data-oid="ed0lhwm">
                                        <div className="text-right" data-oid="p:6gmyp">
                                            <h1 className="text-lg font-bold" data-oid="l_ps1md">
                                                {selectedChat.consultantName}
                                            </h1>
                                            <p className="text-blue-100 text-xs" data-oid="p:zl9c_">
                                                {selectedChat.isOnline ? 'متاح الآن' : 'غير متاح'}
                                            </p>
                                        </div>
                                        <div className="relative" data-oid="qj5f4kc">
                                            <div
                                                className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-white font-bold"
                                                data-oid="5edj075"
                                            >
                                                {selectedChat.consultantAvatar}
                                            </div>
                                            <div
                                                className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${selectedChat.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                                data-oid="ph6pv:c"
                                            ></div>
                                        </div>
                                    </div>
                                    <div className="w-6" data-oid="ac:sap7"></div>
                                </>
                            ) : (
                                <>
                                    <button
                                        onClick={() => window.history.back()}
                                        className="text-white"
                                        data-oid="a0fea5d"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="prolw_i"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 19l-7-7 7-7"
                                                data-oid="ijsq2gp"
                                            />
                                        </svg>
                                    </button>
                                    <h1 className="text-xl font-bold" data-oid="f3.mshv">
                                        المحادثات
                                    </h1>
                                    <div className="w-6" data-oid="01rze3e"></div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 overflow-hidden flex flex-col" data-oid="81.yu04">
                        {!selectedChat ? (
                            /* Chat List */
                            <>
                                {/* Search Bar */}
                                <div
                                    className="p-4 bg-white border-b border-gray-200"
                                    data-oid="hon0l_:"
                                >
                                    <div className="relative" data-oid="g4ghjuk">
                                        <input
                                            type="text"
                                            placeholder="ابحث في المحادثات..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="w-full p-3 pr-10 border border-gray-200 rounded-xl bg-gray-50 text-right text-sm"
                                            data-oid="ncojar."
                                        />

                                        <svg
                                            className="w-4 h-4 absolute right-3 top-3.5 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="w3y63dn"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                                data-oid="0srk7b6"
                                            />
                                        </svg>
                                    </div>
                                </div>

                                {/* Chat List */}
                                <div className="flex-1 overflow-y-auto" data-oid="z8f_ilz">
                                    {filteredChats.length === 0 ? (
                                        <div
                                            className="flex flex-col items-center justify-center h-full text-gray-500"
                                            data-oid="x8_ekqi"
                                        >
                                            <div className="text-4xl mb-4" data-oid="u_.4s8x">
                                                💬
                                            </div>
                                            <p className="text-center" data-oid="_aeldfy">
                                                لا توجد محادثات
                                            </p>
                                            <p
                                                className="text-sm text-center mt-2"
                                                data-oid="u.iz-u3"
                                            >
                                                ابدأ محادثة جديدة مع أحد المستشارين
                                            </p>
                                        </div>
                                    ) : (
                                        <div
                                            className="divide-y divide-gray-100"
                                            data-oid="sbqcwhq"
                                        >
                                            {filteredChats.map((chat) => (
                                                <div
                                                    key={chat.id}
                                                    className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                                                    onClick={() => setSelectedChat(chat)}
                                                    data-oid=":r1ujrd"
                                                >
                                                    <div
                                                        className="flex items-center gap-3"
                                                        data-oid="fqo-599"
                                                    >
                                                        <div
                                                            className="relative"
                                                            data-oid="-7qlqv-"
                                                        >
                                                            <div
                                                                className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                                                                data-oid="e9nd9up"
                                                            >
                                                                {chat.consultantAvatar}
                                                            </div>
                                                            <div
                                                                className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${chat.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                                                data-oid="8.sprrs"
                                                            ></div>
                                                        </div>
                                                        <div
                                                            className="flex-1 text-right"
                                                            data-oid="3z2onw8"
                                                        >
                                                            <div
                                                                className="flex items-center justify-between mb-1"
                                                                data-oid=".68anlw"
                                                            >
                                                                <div
                                                                    className="flex items-center gap-2"
                                                                    data-oid="hyedh38"
                                                                >
                                                                    <span
                                                                        className="text-xs text-gray-500"
                                                                        data-oid="xrh8fvf"
                                                                    >
                                                                        {chat.lastMessageTime}
                                                                    </span>
                                                                    {chat.unreadCount > 0 && (
                                                                        <span
                                                                            className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                                                                            data-oid="udanui."
                                                                        >
                                                                            {chat.unreadCount}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <h3
                                                                    className="font-bold text-gray-800"
                                                                    data-oid="om9pps6"
                                                                >
                                                                    {chat.consultantName}
                                                                </h3>
                                                            </div>
                                                            <p
                                                                className="text-sm text-gray-500 mb-1"
                                                                data-oid="1v.k1ci"
                                                            >
                                                                {chat.consultantSpecialty}
                                                            </p>
                                                            <p
                                                                className="text-sm text-gray-600 truncate"
                                                                data-oid=":ek9t6a"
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
                                    data-oid="t25eu5_"
                                >
                                    {selectedChat.messages.map((message) => (
                                        <div
                                            key={message.id}
                                            className={`flex ${message.isFromUser ? 'justify-start' : 'justify-end'}`}
                                            data-oid="-mvb.al"
                                        >
                                            <div
                                                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                                                    message.isFromUser
                                                        ? 'bg-blue-600 text-white'
                                                        : 'bg-gray-200 text-gray-800'
                                                }`}
                                                data-oid="m_4-3.r"
                                            >
                                                <p className="text-sm" data-oid="ufkg83j">
                                                    {message.message}
                                                </p>
                                                <p
                                                    className={`text-xs mt-1 ${
                                                        message.isFromUser
                                                            ? 'text-blue-100'
                                                            : 'text-gray-500'
                                                    }`}
                                                    data-oid="3qccbgo"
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
                                    data-oid="artx6n_"
                                >
                                    <div className="flex items-center gap-2" data-oid="zpl0qrw">
                                        <button
                                            onClick={handleSendMessage}
                                            disabled={!newMessage.trim()}
                                            className="bg-blue-600 text-white p-2 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
                                            data-oid="7b3nci6"
                                        >
                                            <svg
                                                className="w-5 h-5 transform rotate-180"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="t:xz4c4"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                                                    data-oid="31de-ez"
                                                />
                                            </svg>
                                        </button>
                                        <button className="text-gray-400 p-2" data-oid="d6969:l">
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="bug8c05"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                                                    data-oid="z.:a4i."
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
                                            data-oid="bcmuym."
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
