import React, { useState } from 'react';
import { ChatInterface } from './ChatInterface';
import { ProfilePage } from '../pages/ProfilePage';
import { KnowledgeBasePage } from '../pages/KnowledgeBasePage';
import { MicrophoneIcon, UserIcon, BookIcon } from './icons';

type WidgetPage = 'chat' | 'profile' | 'knowledge';

export const ChatWidget: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [widgetPage, setWidgetPage] = useState<WidgetPage>('chat');

    return (
        <>
            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-24 right-6 w-[420px] h-[650px] bg-brand-bg border border-white/10 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden animate-slide-up">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-brand-primary to-brand-accent border-b border-white/10">
                        <div className="flex items-center gap-3">
                            <img
                                src="https://raw.githubusercontent.com/akashmanjunath2505/public/main/favicon.png"
                                alt="GharSathi"
                                className="w-8 h-8 rounded-full"
                            />
                            <div>
                                <h3 className="font-bold text-white text-sm">GharSathi</h3>
                                <p className="text-xs text-white/80">Real Estate Assistant</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
                            aria-label="Close chat"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Navigation Tabs */}
                    <div className="flex border-b border-white/10 bg-brand-bg/50 backdrop-blur-xl">
                        <button
                            onClick={() => setWidgetPage('chat')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${widgetPage === 'chat'
                                    ? 'text-brand-primary border-b-2 border-brand-primary'
                                    : 'text-brand-text-secondary hover:text-brand-text-primary'
                                }`}
                        >
                            <MicrophoneIcon className="w-4 h-4" />
                            Chat
                        </button>
                        <button
                            onClick={() => setWidgetPage('knowledge')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${widgetPage === 'knowledge'
                                    ? 'text-brand-primary border-b-2 border-brand-primary'
                                    : 'text-brand-text-secondary hover:text-brand-text-primary'
                                }`}
                        >
                            <BookIcon className="w-4 h-4" />
                            Documents
                        </button>
                        <button
                            onClick={() => setWidgetPage('profile')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${widgetPage === 'profile'
                                    ? 'text-brand-primary border-b-2 border-brand-primary'
                                    : 'text-brand-text-secondary hover:text-brand-text-primary'
                                }`}
                        >
                            <UserIcon className="w-4 h-4" />
                            Profile
                        </button>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 overflow-hidden">
                        {widgetPage === 'chat' && <ChatInterface />}
                        {widgetPage === 'profile' && <ProfilePage setPage={(page) => setWidgetPage(page as WidgetPage)} />}
                        {widgetPage === 'knowledge' && <KnowledgeBasePage setPage={(page) => setWidgetPage(page as WidgetPage)} />}
                    </div>
                </div>
            )}

            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-accent rounded-full shadow-2xl hover:shadow-brand-primary/50 transition-all duration-300 flex items-center justify-center group z-50 hover:scale-110 active:scale-95"
                aria-label={isOpen ? "Close GharSathi" : "Open GharSathi"}
            >
                {isOpen ? (
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <MicrophoneIcon className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
                )}

                {/* Pulse animation when closed */}
                {!isOpen && (
                    <span className="absolute inset-0 rounded-full bg-brand-primary animate-ping opacity-75"></span>
                )}
            </button>

            {/* Tooltip/Badge when closed */}
            {!isOpen && (
                <div className="fixed bottom-24 right-6 bg-white text-gray-800 px-4 py-2 rounded-lg shadow-lg text-sm font-semibold animate-bounce z-40">
                    Ask me about properties! 🏡
                </div>
            )}
        </>
    );
};
