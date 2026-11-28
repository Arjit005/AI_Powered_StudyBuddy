import React, { useState } from 'react';
import { Send, RotateCcw, Sparkles } from 'lucide-react';
import { apiRequest } from '../../config/apiClient';

const SUGGESTIONS = [
    'Explain quantum tunneling like I am 15',
    'Give me a 3-point summary of Mitosis',
    'Why do neural networks need activation functions?',
];

const MOCK_REPLIES = {
    'Deep Tutor': (q) =>
        `Here is a crisp breakdown of "${q}":\n\n1. Core Intuition: Think of it as finding the clearest path through a big idea rather than memorizing every step.\n2. Key Mechanism: Each concept builds on the previous one so you remember the why, not just the formula.\n3. Quick Check: Try explaining it back in one sentence — or open the Study Lab to turn this into a quick quiz!`,
    'My Notes': (q) =>
        `Study Note Summary for "${q}":\n\n• Definition: Breaks down foundational principles into easy active-recall chunks.\n• Exam Tip: Focus on cause-and-effect relationships and common exceptions.\n• Next Move: Open Flashcards in the Study Lab to practice this with 3D flip cards.`,
};

/**
 * Interactive Live Demo Chat Panel.
 * Uses real `/api/chat` when an auth_token is present, with a smooth simulated fallback for guests.
 */
export default function ChatPanel() {
    const [modelMode, setModelMode] = useState('Deep Tutor');
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([]);
    const [isSending, setIsSending] = useState(false);

    const handleSend = async (promptText) => {
        const text = (promptText ?? input).trim();
        if (!text || isSending) return;

        setInput('');
        const userMsg = { id: `u-${Date.now()}`, role: 'user', text };
        setMessages((prev) => [...prev, userMsg]);
        setIsSending(true);

        try {
            const token = localStorage.getItem('auth_token');
            let replyText = '';

            if (token) {
                try {
                    const data = await apiRequest('/api/chat', {
                        method: 'POST',
                        auth: 'optional',
                        body: { message: `[${modelMode}] ${text}` },
                    });
                    replyText = data?.response || '';
                } catch {
                    // Fall back gracefully if backend is unavailable or unauthenticated
                    replyText = '';
                }
            }

            if (!replyText) {
                await new Promise((r) => setTimeout(r, 480));
                replyText = MOCK_REPLIES[modelMode](text);
            }

            setMessages((prev) => [
                ...prev,
                { id: `a-${Date.now()}`, role: 'assistant', text: replyText },
            ]);
        } finally {
            setIsSending(false);
        }
    };

    const handleReset = () => {
        setMessages([]);
        setInput('');
    };

    return (
        <div
            className="rounded-[28px] border overflow-hidden shadow-2xl"
            style={{
                backgroundColor: 'var(--sb-surface)',
                borderColor: 'var(--sb-border-strong)',
            }}
        >
            {/* Top Status Bar */}
            <div
                className="px-5 sm:px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3"
                style={{ borderColor: 'var(--sb-border)' }}
            >
                <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono font-semibold" style={{ color: 'var(--sb-text)' }}>
                        StudyBuddy is online
                    </span>
                </div>

                {/* Segmented Toggle */}
                <div
                    className="inline-flex p-1 rounded-full border text-xs font-semibold"
                    style={{
                        backgroundColor: 'var(--sb-bg)',
                        borderColor: 'var(--sb-border)',
                    }}
                >
                    {['Deep Tutor', 'My Notes'].map((mode) => {
                        const active = modelMode === mode;
                        return (
                            <button
                                key={mode}
                                type="button"
                                onClick={() => setModelMode(mode)}
                                className="px-3.5 py-1.5 rounded-full transition-all cursor-pointer"
                                style={{
                                    backgroundColor: active ? 'var(--sb-cyan)' : 'transparent',
                                    color: active ? '#0a0a0f' : 'var(--sb-muted)',
                                }}
                            >
                                {mode}
                            </button>
                        );
                    })}
                </div>

                <button
                    type="button"
                    onClick={handleReset}
                    title="Reset demo chat"
                    className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full border transition-colors cursor-pointer"
                    style={{
                        borderColor: 'var(--sb-border)',
                        color: 'var(--sb-muted)',
                    }}
                >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                </button>
            </div>

            {/* Chat Body */}
            <div className="p-5 sm:p-8 min-h-[320px] max-h-[420px] overflow-y-auto flex flex-col justify-between">
                {messages.length === 0 ? (
                    <div className="my-auto text-center py-6 space-y-6">
                        <h3 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight" style={{ color: 'var(--sb-text)' }}>
                            What are we learning <span className="font-serif-italic" style={{ color: 'var(--sb-pink)' }}>today?</span>
                        </h3>
                        <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-2xl mx-auto">
                            {SUGGESTIONS.map((s) => (
                                <button
                                    key={s}
                                    type="button"
                                    onClick={() => handleSend(s)}
                                    className="px-4 py-2 rounded-full border text-xs sm:text-sm transition-all hover:scale-[1.02] cursor-pointer"
                                    style={{
                                        backgroundColor: 'var(--sb-bg)',
                                        borderColor: 'var(--sb-border)',
                                        color: 'var(--sb-text)',
                                    }}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className="max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line animate-[fadeIn_0.25s_ease-out]"
                                    style={
                                        msg.role === 'user'
                                            ? {
                                                  backgroundColor: 'var(--sb-cyan)',
                                                  color: '#0a0a0f',
                                                  fontWeight: 600,
                                              }
                                            : {
                                                  backgroundColor: 'var(--sb-bg)',
                                                  border: '1px solid var(--sb-border)',
                                                  color: 'var(--sb-text)',
                                              }
                                    }
                                >
                                    {msg.role === 'assistant' && (
                                        <div className="flex items-center gap-1.5 text-[11px] font-mono mb-1.5" style={{ color: 'var(--sb-cyan)' }}>
                                            <Sparkles className="w-3 h-3" />
                                            <span>{modelMode}</span>
                                        </div>
                                    )}
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isSending && (
                            <div className="flex justify-start">
                                <div
                                    className="rounded-2xl px-4 py-3 text-xs font-mono border"
                                    style={{
                                        backgroundColor: 'var(--sb-bg)',
                                        borderColor: 'var(--sb-border)',
                                        color: 'var(--sb-muted)',
                                    }}
                                >
                                    Thinking...
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Input Footer */}
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                }}
                className="p-4 sm:p-5 border-t flex items-center gap-3"
                style={{ borderColor: 'var(--sb-border)' }}
            >
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask anything — physics, calculus, history, code..."
                    className="flex-1 bg-transparent px-4 py-2.5 rounded-full border text-sm focus:outline-none"
                    style={{
                        borderColor: 'var(--sb-border-strong)',
                        color: 'var(--sb-text)',
                    }}
                />
                <button
                    type="submit"
                    disabled={!input.trim() || isSending}
                    aria-label="Send message"
                    className="w-11 h-11 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95 disabled:opacity-40 cursor-pointer shrink-0"
                    style={{
                        backgroundColor: 'var(--sb-cyan)',
                        color: '#0a0a0f',
                    }}
                >
                    <Send className="w-4 h-4" />
                </button>
            </form>
        </div>
    );
}
