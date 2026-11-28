import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import StageDock from '../components/ui/StageDock';

// Lazy-load the Three.js / R3F canvas so initial FCP/LCP stays fast
const Scene = lazy(() => import('../components/three/Scene'));

const MODE_CAPTIONS = {
    core: '01 · Study Sphere — Calm Focus',
    lattice: '02 · Memory Grid — Connected Ideas',
    toroid: '03 · Flow Loop — Steady Recall',
};

/**
 * Hero Section:
 * - Left: Masked line-by-line GSAP headline reveal, active 3D stage indicator, tactile CTAs, count-up stats.
 * - Right: Lazy-loaded interactive 3-mode R3F 3D stage + floating glass StageDock.
 */
export default function Hero({
    mouseRef,
    isMobile,
    reducedMotion,
    isLoggedIn,
    theme,
    mode,
    onModeChange,
    speed,
    onSpeedChange,
    morph,
    onMorphChange,
    isPlaying,
    onTogglePlay,
    onResetView,
    resetSignal,
    onOpenDrawer,
}) {
    const sectionRef = useRef(null);
    const canvasHostRef = useRef(null);
    const [isHeroVisible, setIsHeroVisible] = useState(true);
    const [stats, setStats] = useState({ tools: 8, quizSec: 10, hours: 24 });

    // Pause 3D rendering when hero scrolls out of the viewport
    useEffect(() => {
        if (!canvasHostRef.current || typeof IntersectionObserver === 'undefined') return;
        const observer = new IntersectionObserver(
            ([entry]) => setIsHeroVisible(entry.isIntersecting),
            { threshold: 0.05 }
        );
        observer.observe(canvasHostRef.current);
        return () => observer.disconnect();
    }, []);

    // GSAP line-by-line masked reveal + stats count-up
    useEffect(() => {
        if (reducedMotion || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            gsap.from('.hero-line-inner', {
                yPercent: 110,
                opacity: 0,
                duration: 0.9,
                ease: 'power3.out',
                stagger: 0.08,
            });

            gsap.from('.hero-fade-up', {
                y: 22,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out',
                stagger: 0.1,
                delay: 0.28,
            });

            const counter = { tools: 0, quizSec: 0, hours: 0 };
            gsap.to(counter, {
                tools: 8,
                quizSec: 10,
                hours: 24,
                duration: 1.2,
                ease: 'expo.out',
                delay: 0.35,
                onUpdate: () => {
                    setStats({
                        tools: Math.round(counter.tools),
                        quizSec: Math.round(counter.quizSec),
                        hours: Math.round(counter.hours),
                    });
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, [reducedMotion]);

    return (
        <section
            ref={sectionRef}
            className="relative overflow-hidden hero-grid-bg pt-10 pb-16 lg:pt-16 lg:pb-24"
            style={{ backgroundColor: 'var(--sb-bg)' }}
        >
            {/* Soft radial ambient glow adapted for Light & Dark themes */}
            <div
                className="absolute -top-28 left-1/3 w-[560px] h-[560px] rounded-full blur-[160px] pointer-events-none opacity-25"
                style={{ background: 'radial-gradient(circle, var(--sb-cyan), transparent 70%)' }}
            />
            <div
                className="absolute bottom-0 right-1/4 w-[480px] h-[480px] rounded-full blur-[160px] pointer-events-none opacity-20"
                style={{ background: 'radial-gradient(circle, var(--sb-gold), transparent 70%)' }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                    {/* Left Copy Column */}
                    <div className="lg:col-span-6 text-left">
                        <div
                            className="hero-fade-up inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border text-[11px] font-mono font-semibold uppercase tracking-[0.18em] mb-6"
                            style={{
                                backgroundColor: 'var(--sb-surface)',
                                borderColor: 'var(--sb-border)',
                                color: 'var(--sb-gold)',
                                boxShadow: 'var(--sb-highlight)',
                            }}
                        >
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--sb-emerald)' }} />
                            <span>YOUR AI STUDY BUDDY</span>
                        </div>

                        {/* Giant 4-line headline */}
                        <h1
                            className="font-display font-extrabold text-5xl sm:text-6xl xl:text-[4.5rem] leading-[1.02] tracking-tight mb-6"
                            style={{ color: 'var(--sb-text)' }}
                        >
                            <span className="block overflow-hidden">
                                <span className="hero-line-inner block">Study</span>
                            </span>
                            <span className="block overflow-hidden">
                                <span className="hero-line-inner block">
                                    with a{' '}
                                    <span className="font-serif-italic font-normal text-[1.14em]" style={{ color: 'var(--sb-gold)' }}>
                                        mind
                                    </span>
                                </span>
                            </span>
                            <span className="block overflow-hidden">
                                <span className="hero-line-inner block text-outline-hero">that orbits</span>
                            </span>
                            <span className="block overflow-hidden">
                                <span className="hero-line-inner block">
                                    yours<span style={{ color: 'var(--sb-cyan)' }}>.</span>
                                </span>
                            </span>
                        </h1>

                        <p
                            className="hero-fade-up text-base sm:text-lg max-w-xl mb-6 leading-relaxed"
                            style={{ color: 'var(--sb-text-secondary)' }}
                        >
                            Turn dense lectures into clear conversations, 3D flashcards, quick quizzes, and visual mind maps — all in one calm Study Lab.
                        </p>

                        {/* Active 3D Study Caption */}
                        <div className="hero-fade-up flex items-center gap-2.5 mb-7">
                            <span
                                className="w-2 h-2 rounded-full transition-colors"
                                style={{
                                    backgroundColor: isPlaying ? 'var(--sb-gold)' : 'var(--sb-muted)',
                                    boxShadow: isPlaying ? '0 0 10px var(--sb-gold-border)' : 'none',
                                }}
                            />
                            <span className="text-xs sm:text-sm font-mono font-medium" style={{ color: 'var(--sb-text)' }}>
                                {MODE_CAPTIONS[mode] || MODE_CAPTIONS.core}
                            </span>
                        </div>

                        {/* CTAs */}
                        <div className="hero-fade-up flex flex-wrap items-center gap-3.5 mb-10">
                            <Link
                                to={isLoggedIn ? '/chat' : '/signup'}
                                className="sb-cta-btn inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base"
                            >
                                <span>{isLoggedIn ? 'Open Study Lab' : 'Start studying free'}</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>

                            <button
                                type="button"
                                onClick={onOpenDrawer}
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border font-semibold text-sm sm:text-base transition-all duration-200 hover:scale-[1.02] cursor-pointer"
                                style={{
                                    borderColor: 'var(--sb-border)',
                                    color: 'var(--sb-text)',
                                    backgroundColor: 'var(--sb-surface)',
                                    boxShadow: 'var(--sb-highlight)',
                                }}
                            >
                                <Layers className="w-4 h-4" style={{ color: 'var(--sb-cyan)' }} />
                                <span>Explore Modules</span>
                            </button>
                        </div>

                        {/* Stats Row */}
                        <div
                            className="hero-fade-up grid grid-cols-3 gap-6 pt-6 border-t max-w-lg"
                            style={{ borderColor: 'var(--sb-border)' }}
                        >
                            <div>
                                <div className="font-display font-extrabold text-2xl sm:text-3xl" style={{ color: 'var(--sb-text)' }}>
                                    {stats.tools}+
                                </div>
                                <div className="text-[11px] font-mono uppercase tracking-wider mt-1" style={{ color: 'var(--sb-muted)' }}>
                                    AI STUDY TOOLS
                                </div>
                            </div>
                            <div>
                                <div className="font-display font-extrabold text-2xl sm:text-3xl" style={{ color: 'var(--sb-cyan)' }}>
                                    {stats.quizSec}s
                                </div>
                                <div className="text-[11px] font-mono uppercase tracking-wider mt-1" style={{ color: 'var(--sb-muted)' }}>
                                    TO A QUIZ
                                </div>
                            </div>
                            <div>
                                <div className="font-display font-extrabold text-2xl sm:text-3xl" style={{ color: 'var(--sb-emerald)' }}>
                                    {stats.hours}/7
                                </div>
                                <div className="text-[11px] font-mono uppercase tracking-wider mt-1" style={{ color: 'var(--sb-muted)' }}>
                                    PATIENCE
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right 3D Canvas + Floating StageDock Column */}
                    <div className="lg:col-span-6 flex flex-col items-center gap-4">
                        <div
                            ref={canvasHostRef}
                            className="relative h-[340px] sm:h-[420px] lg:h-[480px] w-full flex items-center justify-center"
                        >
                            <Suspense
                                fallback={
                                    <div
                                        className="w-60 h-60 rounded-full border flex flex-col items-center justify-center gap-2 animate-pulse"
                                        style={{
                                            borderColor: 'var(--sb-border)',
                                            backgroundColor: 'var(--sb-surface)',
                                        }}
                                    >
                                        <Sparkles className="w-6 h-6" style={{ color: 'var(--sb-gold)' }} />
                                        <span className="text-xs font-mono" style={{ color: 'var(--sb-muted)' }}>
                                            Loading 3D Stage...
                                        </span>
                                    </div>
                                }
                            >
                                <Scene
                                    mouseRef={mouseRef}
                                    isMobile={isMobile}
                                    reducedMotion={reducedMotion}
                                    isVisible={isHeroVisible}
                                    mode={mode}
                                    speed={speed}
                                    morph={morph}
                                    isPlaying={isPlaying}
                                    theme={theme}
                                    resetSignal={resetSignal}
                                />
                            </Suspense>
                        </div>

                        <StageDock
                            mode={mode}
                            onModeChange={onModeChange}
                            speed={speed}
                            onSpeedChange={onSpeedChange}
                            morph={morph}
                            onMorphChange={onMorphChange}
                            isPlaying={isPlaying}
                            onTogglePlay={onTogglePlay}
                            onResetView={onResetView}
                        />

                        <p className="text-[11px] font-mono" style={{ color: 'var(--sb-muted)' }}>
                            Drag to rotate · Press 1–3 to switch · Space to pause
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
