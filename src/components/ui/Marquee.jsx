import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const ITEMS = [
    { text: 'Your Notes & Tutor on call', italic: false },
    { text: 'Learn out loud', italic: true },
    { text: 'Explain it simply', italic: false },
    { text: '3D Flashcards', italic: true },
    { text: 'Visual Mind Maps', italic: false },
    { text: 'Instant Practice Quizzes', italic: true },
];

/**
 * Infinite horizontal marquee strip with top & bottom 1px borders.
 * Reacts subtly to scroll velocity; switches to static layout under prefers-reduced-motion.
 */
export default function Marquee({ reducedMotion = false, scrollVelocity = 0 }) {
    const trackRef = useRef(null);
    const tweenRef = useRef(null);

    useEffect(() => {
        if (reducedMotion || !trackRef.current) return;

        const ctx = gsap.context(() => {
            tweenRef.current = gsap.to(trackRef.current, {
                xPercent: -50,
                ease: 'none',
                duration: 24,
                repeat: -1,
            });
        }, trackRef);

        return () => ctx.revert();
    }, [reducedMotion]);

    useEffect(() => {
        if (reducedMotion || !tweenRef.current) return;
        // Boost marquee playback speed slightly based on scroll velocity
        const boost = Math.min(2.6, 1 + Math.abs(scrollVelocity) * 0.035);
        gsap.to(tweenRef.current, {
            timeScale: boost,
            duration: 0.3,
            overwrite: 'auto',
        });
    }, [scrollVelocity, reducedMotion]);

    const renderSet = (prefix) => (
        <div className="flex items-center shrink-0 gap-8 sm:gap-12 pr-8 sm:pr-12">
            {ITEMS.map((item, idx) => (
                <React.Fragment key={`${prefix}-${idx}`}>
                    <span
                        className={
                            item.italic
                                ? 'font-serif-italic text-2xl sm:text-4xl tracking-normal'
                                : 'font-display font-extrabold text-xl sm:text-3xl tracking-tight uppercase'
                        }
                        style={{ color: item.italic ? 'var(--sb-cyan)' : 'var(--sb-text)' }}
                    >
                        {item.text}
                    </span>
                    <span className="text-xl sm:text-2xl select-none" style={{ color: 'var(--sb-pink)' }} aria-hidden="true">
                        ✱
                    </span>
                </React.Fragment>
            ))}
        </div>
    );

    return (
        <div
            className="w-full overflow-hidden border-y py-5 sm:py-6 select-none"
            style={{
                borderColor: 'var(--sb-border)',
                backgroundColor: 'var(--sb-surface)',
            }}
        >
            {reducedMotion ? (
                <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-6">
                    {renderSet('static')}
                </div>
            ) : (
                <div ref={trackRef} className="flex w-max will-change-transform">
                    {renderSet('a')}
                    {renderSet('b')}
                </div>
            )}
        </div>
    );
}
