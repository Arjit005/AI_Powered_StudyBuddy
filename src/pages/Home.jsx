import React, { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from '../components/ui/Navbar';
import Marquee from '../components/ui/Marquee';
import StudyDrawer from '../components/ui/StudyDrawer';
import Hero from '../sections/Hero';
import Features from '../sections/Features';
import Method from '../sections/Method';
import Demo from '../sections/Demo';
import CTA from '../sections/CTA';
import { useMouse } from '../hooks/useMouse';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useTheme } from '../hooks/useTheme';

gsap.registerPlugin(ScrollTrigger);

const MODE_DEFAULTS = {
    core: { speed: 1.0, morph: 0.55 },
    lattice: { speed: 1.15, morph: 0.65 },
    toroid: { speed: 0.9, morph: 0.52 },
};

const Home = () => {
    const reducedMotion = useReducedMotion();
    const { theme, toggleTheme } = useTheme();
    const { mouseRef, isMobile } = useMouse(reducedMotion);
    const [scrollVelocity, setScrollVelocity] = useState(0);

    // Interactive 3D stage state
    const [mode, setMode] = useState('core');
    const [speed, setSpeed] = useState(MODE_DEFAULTS.core.speed);
    const [morph, setMorph] = useState(MODE_DEFAULTS.core.morph);
    const [isPlaying, setIsPlaying] = useState(() => !reducedMotion);
    const [resetSignal, setResetSignal] = useState(0);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        try {
            return !!(localStorage.getItem('auth_token') && localStorage.getItem('isAuthenticated') === 'true');
        } catch {
            return false;
        }
    });

    const handleModeChange = useCallback((nextMode) => {
        setMode(nextMode);
        const defaults = MODE_DEFAULTS[nextMode];
        if (defaults) {
            setSpeed(defaults.speed);
            setMorph(defaults.morph);
        }
    }, []);

    const handleResetView = useCallback(() => {
        setResetSignal((n) => n + 1);
    }, []);

    const handleApplyPreset = useCallback((preset) => {
        if (!preset) return;
        setMode(preset.mode);
        setSpeed(preset.speed);
        setMorph(preset.morph);
        setIsPlaying(true);
    }, []);

    // Keep auth button state synced
    useEffect(() => {
        const syncAuth = () => {
            try {
                setIsLoggedIn(!!(localStorage.getItem('auth_token') && localStorage.getItem('isAuthenticated') === 'true'));
            } catch {
                setIsLoggedIn(false);
            }
        };
        window.addEventListener('storage', syncAuth);
        window.addEventListener('auth-change', syncAuth);
        return () => {
            window.removeEventListener('storage', syncAuth);
            window.removeEventListener('auth-change', syncAuth);
        };
    }, []);

    // Keyboard shortcuts: 1/2/3 switch 3D mode, Space play/pause, T theme toggle, R reset view
    useEffect(() => {
        const onKeyDown = (e) => {
            const tag = (e.target?.tagName || '').toLowerCase();
            if (tag === 'input' || tag === 'textarea' || e.target?.isContentEditable) return;

            if (e.key === '1') handleModeChange('core');
            else if (e.key === '2') handleModeChange('lattice');
            else if (e.key === '3') handleModeChange('toroid');
            else if (e.code === 'Space') {
                e.preventDefault();
                setIsPlaying((p) => !p);
            } else if (e.key.toLowerCase() === 't') {
                toggleTheme();
            } else if (e.key.toLowerCase() === 'r') {
                handleResetView();
            }
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [handleModeChange, toggleTheme, handleResetView]);

    // Connect Lenis smooth scrolling with GSAP ScrollTrigger
    useEffect(() => {
        if (reducedMotion || typeof window === 'undefined') return;

        const lenis = new Lenis({
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        const onLenisScroll = ({ velocity }) => {
            ScrollTrigger.update();
            setScrollVelocity(velocity || 0);
        };

        lenis.on('scroll', onLenisScroll);

        const tick = (time) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(tick);
            lenis.off('scroll', onLenisScroll);
            lenis.destroy();
        };
    }, [reducedMotion]);

    return (
        <div
            className="min-h-screen transition-colors duration-300 relative"
            style={{ backgroundColor: 'var(--sb-bg)', color: 'var(--sb-text)' }}
        >
            {/* Subtle Film Grain Overlay */}
            <div className="sb-film-grain" aria-hidden="true" />

            <Navbar
                theme={theme}
                toggleTheme={toggleTheme}
                isLoggedIn={isLoggedIn}
                onOpenDrawer={() => setDrawerOpen(true)}
            />

            <main>
                <Hero
                    mouseRef={mouseRef}
                    isMobile={isMobile}
                    reducedMotion={reducedMotion}
                    isLoggedIn={isLoggedIn}
                    theme={theme}
                    mode={mode}
                    onModeChange={handleModeChange}
                    speed={speed}
                    onSpeedChange={setSpeed}
                    morph={morph}
                    onMorphChange={setMorph}
                    isPlaying={isPlaying}
                    onTogglePlay={() => setIsPlaying((p) => !p)}
                    onResetView={handleResetView}
                    resetSignal={resetSignal}
                    onOpenDrawer={() => setDrawerOpen(true)}
                />
                <Marquee reducedMotion={reducedMotion} scrollVelocity={scrollVelocity} />
                <Features reducedMotion={reducedMotion} />
                <Method reducedMotion={reducedMotion} />
                <Demo />
                <CTA reducedMotion={reducedMotion} isLoggedIn={isLoggedIn} />
            </main>

            <footer
                className="border-t py-8 text-center text-xs font-mono"
                style={{ borderColor: 'var(--sb-border)', color: 'var(--sb-muted)' }}
            >
                <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <span>StudyBuddy — Your AI Study Companion</span>
                    <span>Designed for deeper focus &amp; calmer exam prep</span>
                </div>
            </footer>

            <StudyDrawer
                isOpen={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                onApplyPreset={handleApplyPreset}
            />
        </div>
    );
};

export default Home;
