'use client';

import { useState, useEffect } from 'react';

interface Consultant {
    id: number;
    name: string;
    specialty: string;
    avatar: string;
    isOnline: boolean;
    phone: string;
}

interface CallState {
    status: 'idle' | 'dialing' | 'ringing' | 'connected' | 'ended';
    duration: number;
    startTime: Date | null;
}

// Sample consultant data
const consultant: Consultant = {
    id: 1,
    name: 'د. أحمد محمد',
    specialty: 'استشاري قانوني',
    avatar: 'أ',
    isOnline: true,
    phone: '+966501234567',
};

export default function PhoneCallPage() {
    const [callState, setCallState] = useState<CallState>({
        status: 'idle',
        duration: 0,
        startTime: null,
    });
    const [isMuted, setIsMuted] = useState(false);
    const [isSpeakerOn, setIsSpeakerOn] = useState(false);
    const [showKeypad, setShowKeypad] = useState(false);
    const [isRecording, setIsRecording] = useState(false);

    // Timer for call duration
    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (callState.status === 'connected' && callState.startTime) {
            interval = setInterval(() => {
                const now = new Date();
                const duration = Math.floor(
                    (now.getTime() - callState.startTime!.getTime()) / 1000,
                );
                setCallState((prev) => ({ ...prev, duration }));
            }, 1000);
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [callState.status, callState.startTime]);

    const formatDuration = (seconds: number): string => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleStartCall = () => {
        setCallState({ status: 'dialing', duration: 0, startTime: null });

        // Simulate dialing process
        setTimeout(() => {
            setCallState({ status: 'ringing', duration: 0, startTime: null });
        }, 2000);

        // Simulate call being answered
        setTimeout(() => {
            const now = new Date();
            setCallState({ status: 'connected', duration: 0, startTime: now });
        }, 5000);
    };

    const handleEndCall = () => {
        setCallState({ status: 'ended', duration: callState.duration, startTime: null });

        // Reset to idle after showing end screen
        setTimeout(() => {
            setCallState({ status: 'idle', duration: 0, startTime: null });
        }, 3000);
    };

    const handleKeypadPress = (key: string) => {
        // Handle keypad input during call
        console.log('Keypad pressed:', key);
    };

    const getStatusText = () => {
        switch (callState.status) {
            case 'dialing':
                return 'جاري الاتصال...';
            case 'ringing':
                return 'يرن...';
            case 'connected':
                return formatDuration(callState.duration);
            case 'ended':
                return 'انتهت المكالمة';
            default:
                return 'جاهز للاتصال';
        }
    };

    const getStatusColor = () => {
        switch (callState.status) {
            case 'dialing':
            case 'ringing':
                return 'text-yellow-600';
            case 'connected':
                return 'text-green-600';
            case 'ended':
                return 'text-red-600';
            default:
                return 'text-gray-600';
        }
    };

    return (
        <div
            className="min-h-screen bg-gray-50 flex justify-center items-center p-4"
            data-oid="1.z_9vq"
        >
            {/* Mobile Phone Frame */}
            <div
                className="w-80 h-[680px] bg-black rounded-[3rem] p-2 shadow-2xl"
                data-oid="xvq8wm."
            >
                <div
                    className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col"
                    data-oid="fu-cgkl"
                >
                    {/* Status Bar */}
                    <div
                        className="flex justify-between items-center px-6 py-2 text-sm font-medium"
                        data-oid="80a6ws3"
                    >
                        <span data-oid="59kqz4h">9:41</span>
                        <div className="flex gap-1" data-oid=":chn1r2">
                            <div
                                className="w-4 h-2 bg-green-500 rounded-sm"
                                data-oid=".ym9v37"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="8gpd0ho"
                            ></div>
                            <div
                                className="w-4 h-2 bg-gray-300 rounded-sm"
                                data-oid="ursbq:5"
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div
                        className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        data-oid="kx:40-p"
                    >
                        <div className="flex items-center justify-between" data-oid="juhi4k1">
                            <button
                                onClick={() => window.history.back()}
                                className="text-white"
                                data-oid="yjea:lq"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    data-oid="ypkeivy"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                        data-oid="xycv7g_"
                                    />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold" data-oid="3c4.rzl">
                                مكالمة صوتية
                            </h1>
                            <div className="w-6" data-oid="quli824"></div>
                        </div>
                    </div>

                    {/* Call Interface */}
                    <div className="flex-1 flex flex-col" data-oid="0v94oad">
                        {/* Consultant Info */}
                        <div
                            className="flex-1 flex flex-col items-center justify-center p-8"
                            data-oid="gpqsoef"
                        >
                            <div className="relative mb-6" data-oid="nps35.z">
                                <div
                                    className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-lg"
                                    data-oid="k58.glm"
                                >
                                    {consultant.avatar}
                                </div>
                                {callState.status === 'connected' && (
                                    <div className="absolute -top-2 -right-2" data-oid="zw0w3w2">
                                        <div
                                            className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
                                            data-oid="724278h"
                                        >
                                            <div
                                                className="w-3 h-3 bg-white rounded-full animate-pulse"
                                                data-oid="f-6xlg."
                                            ></div>
                                        </div>
                                    </div>
                                )}
                                {consultant.isOnline && callState.status === 'idle' && (
                                    <div
                                        className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white"
                                        data-oid="i0:p_2h"
                                    ></div>
                                )}
                            </div>

                            <h2
                                className="text-2xl font-bold text-gray-800 mb-2 text-center"
                                data-oid="j6.zk48"
                            >
                                {consultant.name}
                            </h2>
                            <p
                                className="text-blue-600 font-medium mb-4 text-center"
                                data-oid="2899xb2"
                            >
                                {consultant.specialty}
                            </p>

                            <div
                                className={`text-lg font-medium mb-8 ${getStatusColor()}`}
                                data-oid="aksnrzs"
                            >
                                {getStatusText()}
                            </div>

                            {/* Recording Indicator */}
                            {isRecording && callState.status === 'connected' && (
                                <div
                                    className="flex items-center gap-2 mb-4 bg-red-50 px-3 py-2 rounded-full"
                                    data-oid="566__bi"
                                >
                                    <div
                                        className="w-3 h-3 bg-red-500 rounded-full animate-pulse"
                                        data-oid="izon-nz"
                                    ></div>
                                    <span
                                        className="text-red-600 text-sm font-medium"
                                        data-oid="gzxdbex"
                                    >
                                        جاري التسجيل
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Keypad (shown when keypad button is pressed during call) */}
                        {showKeypad && callState.status === 'connected' && (
                            <div
                                className="bg-gray-50 p-4 border-t border-gray-200"
                                data-oid="o5xidqf"
                            >
                                <div
                                    className="grid grid-cols-3 gap-4 max-w-xs mx-auto"
                                    data-oid="l4pekut"
                                >
                                    {[
                                        '1',
                                        '2',
                                        '3',
                                        '4',
                                        '5',
                                        '6',
                                        '7',
                                        '8',
                                        '9',
                                        '*',
                                        '0',
                                        '#',
                                    ].map((key) => (
                                        <button
                                            key={key}
                                            onClick={() => handleKeypadPress(key)}
                                            className="w-12 h-12 bg-white rounded-full shadow-sm border border-gray-200 flex items-center justify-center font-bold text-gray-700 hover:bg-gray-50 active:bg-gray-100"
                                            data-oid="5nzpzgs"
                                        >
                                            {key}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Call Controls */}
                        <div className="p-6 bg-white border-t border-gray-200" data-oid="vw489c.">
                            {callState.status === 'idle' && (
                                <div className="flex justify-center" data-oid="r7dxtc0">
                                    <button
                                        onClick={handleStartCall}
                                        className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors"
                                        data-oid="tlnq7te"
                                    >
                                        <svg
                                            className="w-8 h-8 text-white"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="wn4...f"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                                data-oid="7:avuof"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            )}

                            {(callState.status === 'dialing' || callState.status === 'ringing') && (
                                <div className="flex justify-center" data-oid="le6b5zb">
                                    <button
                                        onClick={handleEndCall}
                                        className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors"
                                        data-oid="b7p8jn5"
                                    >
                                        <svg
                                            className="w-8 h-8 text-white"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            data-oid="cy-_x6j"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M16 8l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                                data-oid="31sf-df"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            )}

                            {callState.status === 'connected' && (
                                <div className="space-y-4" data-oid="y1ssfre">
                                    {/* Primary Controls */}
                                    <div className="flex justify-center gap-6" data-oid="llbsdwq">
                                        {/* Mute Button */}
                                        <button
                                            onClick={() => setIsMuted(!isMuted)}
                                            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-colors ${
                                                isMuted
                                                    ? 'bg-red-500 text-white'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                            data-oid="y:46-ms"
                                        >
                                            <svg
                                                className="w-6 h-6"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="p:dfkpw"
                                            >
                                                {isMuted ? (
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
                                                        data-oid="-63:.af"
                                                    />
                                                ) : (
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                                                        data-oid="ix7v93-"
                                                    />
                                                )}
                                            </svg>
                                        </button>

                                        {/* End Call Button */}
                                        <button
                                            onClick={handleEndCall}
                                            className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors"
                                            data-oid="o5:tbaz"
                                        >
                                            <svg
                                                className="w-8 h-8 text-white"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="8w-e8vj"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M16 8l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                                    data-oid="i5u_cln"
                                                />
                                            </svg>
                                        </button>

                                        {/* Speaker Button */}
                                        <button
                                            onClick={() => setIsSpeakerOn(!isSpeakerOn)}
                                            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-colors ${
                                                isSpeakerOn
                                                    ? 'bg-blue-500 text-white'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                            data-oid="tth6w-9"
                                        >
                                            <svg
                                                className="w-6 h-6"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="xsup91."
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                                                    data-oid="br._qvp"
                                                />
                                            </svg>
                                        </button>
                                    </div>

                                    {/* Secondary Controls */}
                                    <div className="flex justify-center gap-6" data-oid="m:4:2h0">
                                        {/* Keypad Button */}
                                        <button
                                            onClick={() => setShowKeypad(!showKeypad)}
                                            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-colors ${
                                                showKeypad
                                                    ? 'bg-blue-500 text-white'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                            data-oid="iem:w7x"
                                        >
                                            <svg
                                                className="w-6 h-6"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="qaws277"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"
                                                    data-oid="832c56p"
                                                />
                                            </svg>
                                        </button>

                                        {/* Record Button */}
                                        <button
                                            onClick={() => setIsRecording(!isRecording)}
                                            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-colors ${
                                                isRecording
                                                    ? 'bg-red-500 text-white'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                            data-oid="mlbc6el"
                                        >
                                            <svg
                                                className="w-6 h-6"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="vup73v6"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                                                    data-oid="h8sozsk"
                                                />
                                            </svg>
                                        </button>

                                        {/* Add Call Button */}
                                        <button
                                            onClick={() => {}}
                                            className="w-12 h-12 bg-gray-200 text-gray-700 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-300 transition-colors"
                                            data-oid="wzyasvt"
                                        >
                                            <svg
                                                className="w-6 h-6"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                data-oid="k:8cs--"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                                    data-oid="46r6wb:"
                                                />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            )}

                            {callState.status === 'ended' && (
                                <div className="text-center" data-oid="7273kt5">
                                    <div className="mb-4" data-oid="g04trhl">
                                        <div
                                            className="text-lg font-medium text-gray-800 mb-2"
                                            data-oid="hfs8a47"
                                        >
                                            انتهت المكالمة
                                        </div>
                                        <div className="text-sm text-gray-600" data-oid="3al3lcn">
                                            مدة المكالمة: {formatDuration(callState.duration)}
                                        </div>
                                    </div>
                                    <div className="flex justify-center gap-4" data-oid=":ihr0rr">
                                        <button
                                            onClick={handleStartCall}
                                            className="bg-green-500 text-white px-6 py-2 rounded-full font-medium hover:bg-green-600 transition-colors"
                                            data-oid=".cga7w2"
                                        >
                                            إعادة الاتصال
                                        </button>
                                        <button
                                            onClick={() => window.history.back()}
                                            className="bg-gray-200 text-gray-700 px-6 py-2 rounded-full font-medium hover:bg-gray-300 transition-colors"
                                            data-oid="b6grbdt"
                                        >
                                            إغلاق
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
