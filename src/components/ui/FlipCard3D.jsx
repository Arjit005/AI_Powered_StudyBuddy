import React, { useState, useRef } from 'react';
import { Volume2, VolumeX, Sparkles, RotateCw, Lightbulb, CheckCircle2 } from 'lucide-react';
import MarkdownRenderer from '../MarkdownRenderer';

/**
 * ReactBits-inspired 3D Physics FlipCard
 * Features real 3D CSS perspective, smooth spring transition,
 * cursor-dependent subtle 3D tilt, and double-sided active recall interface.
 */
const FlipCard3D = ({
    frontContent,
    backContent,
    isFlipped,
    onFlip,
    cardCategory = 'Core Concept',
    currentRating = null,
    onReadCard,
    isSpeaking = false,
}) => {
    const cardRef = useRef(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        // Subtle tilt when hovered (max 6 degrees)
        setTilt({ x: -y * 8, y: x * 8 });
    };

    const handleMouseLeave = () => {
        setTilt({ x: 0, y: 0 });
    };

    const ratingBadgeColor = {
        mastered: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
        good: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
        hard: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    }[currentRating] || 'bg-slate-800 text-slate-400 border-slate-700/50';

    return (
        <div
            role="region"
            tabIndex={0}
            aria-label={isFlipped ? "Flashcard showing answer" : "Flashcard showing question"}
            className="w-full max-w-xl mx-auto min-h-[21rem] h-[21rem] cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-3xl"
            style={{ perspective: '1200px' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={(e) => {
                if (e.target !== e.currentTarget && e.target.closest('button, [role="button"]')) {
                    return;
                }
                if (onFlip) onFlip();
            }}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    if (e.target !== e.currentTarget && e.target.closest('button, [role="button"], a, input')) {
                        return;
                    }
                    e.preventDefault();
                    if (onFlip) onFlip();
                }
            }}
        >
            <div
                ref={cardRef}
                className="relative w-full h-full transition-transform duration-700 ease-out"
                style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateY(${isFlipped ? 180 : 0}deg) rotateX(${tilt.x}deg)`,
                }}
            >
                {/* ================= FRONT FACE (Prompt) ================= */}
                <div
                    aria-hidden={isFlipped}
                    className="absolute inset-0 w-full h-full rounded-3xl p-8 flex flex-col justify-between border shadow-xl backdrop-blur-2xl transition-all"
                    style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        backgroundColor: 'var(--sb-surface-solid)',
                        borderColor: 'var(--sb-border)',
                        color: 'var(--sb-text)',
                    }}
                >
                    {/* Atmospheric Glow */}
                    <div 
                        className="absolute top-0 right-0 w-44 h-44 rounded-full blur-3xl pointer-events-none"
                        style={{ backgroundColor: 'var(--sb-gold-soft)' }}
                    />

                    {/* Header */}
                    <div className="flex justify-between items-center text-xs font-mono">
                        <span 
                            className="px-3 py-1 rounded-full border flex items-center gap-1.5 shadow-sm"
                            style={{
                                backgroundColor: 'var(--sb-control)',
                                borderColor: 'var(--sb-border)',
                                color: 'var(--sb-cyan)',
                            }}
                        >
                            <Sparkles className="w-3.5 h-3.5" />
                            QUESTION / PROMPT
                        </span>

                        <div className="flex items-center gap-2">
                            {currentRating && (
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${ratingBadgeColor}`}>
                                    {currentRating}
                                </span>
                            )}
                            <button
                                tabIndex={isFlipped ? -1 : 0}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onReadCard?.();
                                }}
                                className="p-2 rounded-xl transition-colors border"
                                style={{
                                    backgroundColor: 'var(--sb-control)',
                                    borderColor: 'var(--sb-border)',
                                    color: 'var(--sb-text)',
                                }}
                                title="Listen to prompt"
                            >
                                {isSpeaking ? <VolumeX className="w-4 h-4 text-emerald-500 animate-pulse" /> : <Volume2 className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    {/* Central Content */}
                    <div className="my-auto text-center px-4">
                        <div className="text-xs uppercase tracking-wider font-mono mb-3" style={{ color: 'var(--sb-muted)' }}>
                            {cardCategory}
                        </div>
                        <h2 className="text-xl sm:text-2xl font-display font-bold leading-relaxed" style={{ color: 'var(--sb-text)' }}>
                            {frontContent}
                        </h2>
                    </div>

                    {/* Footer Tip */}
                    <div className="flex items-center justify-between text-xs font-mono pt-4 border-t" style={{ borderColor: 'var(--sb-border)', color: 'var(--sb-muted)' }}>
                        <span className="flex items-center gap-1">
                            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                            Formulate answer in your mind
                        </span>
                        <span className="flex items-center gap-1 font-semibold group" style={{ color: 'var(--sb-emerald)' }}>
                            <span>Click to reveal answer</span>
                            <RotateCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
                        </span>
                    </div>
                </div>

                {/* ================= BACK FACE (Answer) ================= */}
                <div
                    aria-hidden={!isFlipped}
                    className="absolute inset-0 w-full h-full rounded-3xl p-8 flex flex-col justify-between border shadow-2xl backdrop-blur-2xl transition-all"
                    style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                        backgroundColor: 'var(--sb-surface-elevated)',
                        borderColor: 'var(--sb-border-strong)',
                        color: 'var(--sb-text)',
                    }}
                >
                    {/* Emerald Aurora Glow */}
                    <div 
                        className="absolute bottom-0 left-0 w-44 h-44 rounded-full blur-3xl pointer-events-none" 
                        style={{ backgroundColor: 'rgba(0, 140, 168, 0.08)' }}
                    />

                    {/* Header */}
                    <div className="flex justify-between items-center text-xs font-mono">
                        <span 
                            className="px-3 py-1 rounded-full border flex items-center gap-1.5 shadow-sm font-semibold"
                            style={{
                                backgroundColor: 'var(--sb-control)',
                                borderColor: 'var(--sb-border)',
                                color: 'var(--sb-emerald)',
                            }}
                        >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            EXPLANATION & ANSWER
                        </span>

                        <button
                            tabIndex={!isFlipped ? -1 : 0}
                            onClick={(e) => {
                                e.stopPropagation();
                                onReadCard?.();
                            }}
                            className="p-2 rounded-xl transition-colors border"
                            style={{
                                backgroundColor: 'var(--sb-control)',
                                borderColor: 'var(--sb-border)',
                                color: 'var(--sb-text)',
                            }}
                            title="Listen to answer"
                        >
                            {isSpeaking ? <VolumeX className="w-4 h-4 text-emerald-500 animate-pulse" /> : <Volume2 className="w-4 h-4" />}
                        </button>
                    </div>

                    {/* Central Content */}
                    <div className="my-auto text-left px-2 max-h-40 overflow-y-auto custom-scrollbar" style={{ color: 'var(--sb-text)' }}>
                        <MarkdownRenderer content={backContent} />
                    </div>

                    {/* Footer Tip */}
                    <div className="flex items-center justify-between text-xs font-mono pt-4 border-t" style={{ borderColor: 'var(--sb-border)', color: 'var(--sb-muted)' }}>
                        <span>Rate your recall below</span>
                        <span className="flex items-center gap-1 font-medium hover:opacity-80 transition-opacity">
                            <RotateCw className="w-3.5 h-3.5" />
                            Click to flip back
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FlipCard3D;
