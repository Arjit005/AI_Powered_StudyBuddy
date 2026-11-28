import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowUpRight, Sparkles } from 'lucide-react';

const STUDY_MODULES = [
    {
        num: '01',
        title: 'Smart AI Tutor',
        tag: 'Step-by-Step',
        desc: 'Ask anything and get clear explanations with math formatting, diagrams, and references to your notes.',
        route: '/chat',
        preset: { mode: 'core', speed: 1.15, morph: 0.68 },
    },
    {
        num: '02',
        title: '3D Recall Flashcards',
        tag: 'Memory Decks',
        desc: 'Turn any chapter or uploaded PDF into interactive 3D flip cards built for fast recall.',
        route: '/flashcards',
        preset: { mode: 'lattice', speed: 1.3, morph: 0.78 },
    },
    {
        num: '03',
        title: 'Quick Practice Quizzes',
        tag: 'Instant Check',
        desc: 'Test yourself with exam-style multiple choice questions, instant grading, and clear explanations.',
        route: '/quiz',
        preset: { mode: 'toroid', speed: 0.95, morph: 0.65 },
    },
    {
        num: '04',
        title: 'Mind Maps & Canvas',
        tag: 'Visual Learning',
        desc: 'See how concepts connect in visual maps and sketch ideas freely on your study whiteboard.',
        route: '/maps',
        preset: { mode: 'lattice', speed: 1.0, morph: 0.55 },
    },
    {
        num: '05',
        title: 'Voice Study Room',
        tag: 'Speak & Learn',
        desc: 'Practice explaining topics out loud and hear calm, spoken feedback back.',
        route: '/voice',
        preset: { mode: 'core', speed: 1.5, morph: 0.85 },
    },
];

/**
 * Slide-Over Study Lab Drawer pairing real StudyBuddy app modules with live 3D stage presets.
 */
export default function StudyDrawer({ isOpen, onClose, onApplyPreset }) {
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div
                className="fixed inset-0 backdrop-blur-sm transition-opacity"
                style={{ backgroundColor: 'var(--sb-backdrop)' }}
                onClick={onClose}
            />

            {/* Drawer Panel */}
            <aside
                role="dialog"
                aria-modal="true"
                aria-label="StudyBuddy Study Lab Modules"
                className="relative z-10 w-full max-w-[460px] h-full border-l flex flex-col shadow-2xl overflow-hidden"
                style={{
                    background: 'var(--sb-drawer)',
                    borderColor: 'var(--sb-border)',
                    color: 'var(--sb-text)',
                }}
            >
                <div
                    className="px-6 py-5 border-b flex items-center justify-between gap-4"
                    style={{ borderColor: 'var(--sb-border)' }}
                >
                    <div>
                        <div className="font-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--sb-gold)' }}>
                            Your Study Space
                        </div>
                        <h2 className="font-display font-bold text-xl mt-0.5">
                            StudyBuddy — <span className="font-serif-italic font-normal text-2xl" style={{ color: 'var(--sb-gold)' }}>Study Lab</span>
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close Study Lab drawer"
                        className="w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer"
                        style={{
                            backgroundColor: 'var(--sb-control)',
                            borderColor: 'var(--sb-border)',
                        }}
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <div className="p-6 overflow-y-auto space-y-4 flex-1">
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--sb-text-secondary)' }}>
                        Pick any tool below to preview its 3D mood on the home screen or open it directly.
                    </p>

                    {STUDY_MODULES.map((mod) => (
                        <article
                            key={mod.num}
                            className="rounded-2xl border p-4 space-y-3 transition-colors"
                            style={{
                                backgroundColor: 'var(--sb-surface)',
                                borderColor: 'var(--sb-border)',
                                boxShadow: 'var(--sb-highlight)',
                            }}
                        >
                            <div className="flex items-baseline justify-between gap-2">
                                <div className="flex items-baseline gap-2.5">
                                    <span className="font-mono text-xs" style={{ color: 'var(--sb-gold)' }}>
                                        {mod.num}
                                    </span>
                                    <h3 className="font-serif-italic text-xl" style={{ color: 'var(--sb-text)' }}>
                                        {mod.title}
                                    </h3>
                                </div>
                                <span
                                    className="px-2.5 py-0.5 rounded-full text-[11px] font-mono border"
                                    style={{
                                        backgroundColor: 'var(--sb-control)',
                                        borderColor: 'var(--sb-border)',
                                        color: 'var(--sb-text-secondary)',
                                    }}
                                >
                                    {mod.tag}
                                </span>
                            </div>

                            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--sb-text-secondary)' }}>
                                {mod.desc}
                            </p>

                            <div className="flex items-center justify-between gap-2 pt-1">
                                <button
                                    type="button"
                                    onClick={() => {
                                        onApplyPreset(mod.preset);
                                        onClose();
                                    }}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors"
                                    style={{
                                        backgroundColor: 'var(--sb-gold-soft)',
                                        borderColor: 'var(--sb-gold-border)',
                                        color: 'var(--sb-gold)',
                                    }}
                                >
                                    <Sparkles className="w-3 h-3" />
                                    <span>Preview Motion</span>
                                </button>

                                <Link
                                    to={mod.route}
                                    className="sb-underline-wipe text-xs font-semibold gap-1"
                                    style={{ color: 'var(--sb-text)' }}
                                >
                                    <span>Open Tool</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </aside>
        </div>
    );
}
