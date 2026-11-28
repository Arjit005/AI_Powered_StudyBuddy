import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowUpRight, RotateCw, Focus } from 'lucide-react';
import BentoCard from '../components/ui/BentoCard';

/**
 * 5-card Bento Grid ("Five ways to actually remember it.")
 * Top row: 2 wide cards. Bottom row: 3 cards.
 * Each card has its own viewport-triggered micro-animation + 3D cursor tilt.
 */
export default function Features({ reducedMotion = false }) {
    const sectionRef = useRef(null);
    const [inView, setInView] = useState(false);

    // Card b: 3D flashcard flip state
    const [isFlipped, setIsFlipped] = useState(false);

    // Card c: quiz option auto-selection
    const [quizSelected, setQuizSelected] = useState(false);

    // Card d: dual bar emphasis swap
    const [emphasisFirst, setEmphasisFirst] = useState(true);

    // Card e: cursor spotlight position
    const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });

    useEffect(() => {
        if (!sectionRef.current || typeof IntersectionObserver === 'undefined') {
            setInView(true);
            return;
        }
        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                }
            },
            { threshold: 0.18 }
        );
        obs.observe(sectionRef.current);
        return () => obs.disconnect();
    }, []);

    useEffect(() => {
        if (!inView) return;
        const quizTimer = setTimeout(() => setQuizSelected(true), reducedMotion ? 0 : 700);
        const barTimer = reducedMotion
            ? null
            : setInterval(() => setEmphasisFirst((prev) => !prev), 2400);

        return () => {
            clearTimeout(quizTimer);
            if (barTimer) clearInterval(barTimer);
        };
    }, [inView, reducedMotion]);

    const handleFocusMouse = (e, cardEl) => {
        if (!cardEl || reducedMotion) return;
        const rect = cardEl.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setSpotlight({ x, y });
    };

    const quizOptions = [
        { id: 'A', label: 'Stores genetic DNA', correct: false },
        { id: 'B', label: 'Synthesizes ATP energy', correct: true },
        { id: 'C', label: 'Digests cellular waste', correct: false },
        { id: 'D', label: 'Produces chlorophyll', correct: false },
    ];

    return (
        <section id="features" ref={sectionRef} className="py-20 sm:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mb-14 max-w-3xl">
                    <div
                        className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] font-mono uppercase tracking-[0.18em] mb-4"
                        style={{
                            backgroundColor: 'var(--sb-surface)',
                            borderColor: 'var(--sb-border)',
                            color: 'var(--sb-muted)',
                        }}
                    >
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--sb-cyan)' }} />
                        <span>LEARNING ENGINE</span>
                    </div>
                    <h2
                        className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.08]"
                        style={{ color: 'var(--sb-text)' }}
                    >
                        Five ways to{' '}
                        <span className="font-serif-italic font-normal text-[1.12em]" style={{ color: 'var(--sb-pink)' }}>
                            actually
                        </span>{' '}
                        remember it.
                    </h2>
                </div>

                {/* 5-Card Bento Grid: 2 wide on top (3+3 cols), 3 below (2+2+2 cols) */}
                <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
                    {/* Card A: A tutor that talks back */}
                    <BentoCard reducedMotion={reducedMotion} className="lg:col-span-3 flex flex-col justify-between min-h-[320px]">
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--sb-cyan)' }}>
                                    01 / SMART TUTOR
                                </span>
                                <Link to="/chat" className="text-xs font-mono inline-flex items-center gap-1 hover:underline" style={{ color: 'var(--sb-muted)' }}>
                                    Open <ArrowUpRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                            <h3 className="font-display font-bold text-xl sm:text-2xl mb-2" style={{ color: 'var(--sb-text)' }}>
                                A tutor that talks back
                            </h3>
                            <p className="text-sm mb-6" style={{ color: 'var(--sb-muted)' }}>
                                Ask follow-ups, paste formulas, or talk out loud in the Voice Room.
                            </p>
                        </div>

                        {/* Sequential popping chat bubbles */}
                        <div
                            className="rounded-2xl border p-4 space-y-3"
                            style={{ backgroundColor: 'var(--sb-bg)', borderColor: 'var(--sb-border)' }}
                        >
                            <div
                                className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-500"
                                style={{
                                    backgroundColor: 'var(--sb-cyan)',
                                    color: '#0a0a0f',
                                    opacity: inView ? 1 : 0,
                                    transform: inView ? 'translateY(0)' : 'translateY(12px)',
                                }}
                            >
                                Why is the sky blue?
                            </div>
                            <div
                                className="mr-auto max-w-[88%] rounded-2xl rounded-bl-sm px-4 py-2.5 text-xs sm:text-sm border transition-all duration-500 delay-300"
                                style={{
                                    backgroundColor: 'var(--sb-surface)',
                                    borderColor: 'var(--sb-border)',
                                    color: 'var(--sb-text)',
                                    opacity: inView ? 1 : 0,
                                    transform: inView ? 'translateY(0)' : 'translateY(12px)',
                                }}
                            >
                                Short blue wavelengths scatter ~10x more than red light in Earth&apos;s atmosphere (Rayleigh scattering).
                            </div>
                        </div>
                    </BentoCard>

                    {/* Card B: Instant flashcards (3D rotateY flip) */}
                    <BentoCard reducedMotion={reducedMotion} className="lg:col-span-3 flex flex-col justify-between min-h-[320px]">
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--sb-pink)' }}>
                                    02 / ACTIVE RECALL
                                </span>
                                <Link to="/flashcards" className="text-xs font-mono inline-flex items-center gap-1 hover:underline" style={{ color: 'var(--sb-muted)' }}>
                                    Decks <ArrowUpRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                            <h3 className="font-display font-bold text-xl sm:text-2xl mb-2" style={{ color: 'var(--sb-text)' }}>
                                Instant flashcards
                            </h3>
                            <p className="text-sm mb-6" style={{ color: 'var(--sb-muted)' }}>
                                Click or hover the card to flip between prompt and answer in 3D.
                            </p>
                        </div>

                        <div
                            className="relative h-36 cursor-pointer select-none"
                            style={{ perspective: '1000px' }}
                            onClick={() => setIsFlipped((f) => !f)}
                            onMouseEnter={() => !reducedMotion && setIsFlipped(true)}
                            onMouseLeave={() => !reducedMotion && setIsFlipped(false)}
                        >
                            <div
                                className="w-full h-full relative transition-transform duration-700"
                                style={{
                                    transformStyle: 'preserve-3d',
                                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                                }}
                            >
                                {/* Front */}
                                <div
                                    className="absolute inset-0 rounded-2xl bg-white text-[#0a0a0f] p-5 flex items-center justify-between shadow-xl"
                                    style={{ backfaceVisibility: 'hidden' }}
                                >
                                    <div>
                                        <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
                                            BIOLOGY • TAP TO FLIP
                                        </span>
                                        <div className="font-display font-extrabold text-xl sm:text-2xl mt-1">
                                            What is mitosis?
                                        </div>
                                    </div>
                                    <RotateCw className="w-5 h-5 text-slate-400 shrink-0" />
                                </div>

                                {/* Back */}
                                <div
                                    className="absolute inset-0 rounded-2xl p-5 flex items-center justify-between border shadow-xl"
                                    style={{
                                        backfaceVisibility: 'hidden',
                                        transform: 'rotateY(180deg)',
                                        backgroundColor: 'var(--sb-bg)',
                                        borderColor: 'var(--sb-cyan)',
                                        color: 'var(--sb-text)',
                                    }}
                                >
                                    <p className="text-sm font-medium leading-relaxed">
                                        Cell division yielding two genetically identical daughter cells with the same chromosome count.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </BentoCard>

                    {/* Card C: Quizzes that teach */}
                    <BentoCard reducedMotion={reducedMotion} className="lg:col-span-2 flex flex-col justify-between">
                        <div>
                            <span className="text-[11px] font-mono uppercase tracking-wider block mb-2" style={{ color: 'var(--sb-lime)' }}>
                                03 / QUIZ STUDIO
                            </span>
                            <h3 className="font-display font-bold text-xl mb-2" style={{ color: 'var(--sb-text)' }}>
                                Quizzes that teach
                            </h3>
                            <p className="text-xs sm:text-sm mb-5" style={{ color: 'var(--sb-muted)' }}>
                                Instant MCQ grading with clear answer rationales.
                            </p>
                        </div>

                        <div className="space-y-2">
                            {quizOptions.map((opt) => {
                                const highlighted = quizSelected && opt.correct;
                                return (
                                    <div
                                        key={opt.id}
                                        className="px-3.5 py-2.5 rounded-xl border text-xs font-medium flex items-center justify-between transition-all duration-300"
                                        style={{
                                            backgroundColor: highlighted ? 'var(--sb-lime)' : 'var(--sb-bg)',
                                            borderColor: highlighted ? 'var(--sb-lime)' : 'var(--sb-border)',
                                            color: highlighted ? '#0a0a0f' : 'var(--sb-text)',
                                            fontWeight: highlighted ? 700 : 500,
                                        }}
                                    >
                                        <span>
                                            {opt.id}. {opt.label}
                                        </span>
                                        {highlighted && <Check className="w-4 h-4 shrink-0" />}
                                    </div>
                                );
                            })}
                        </div>
                    </BentoCard>

                    {/* Card D: Two minds, one buddy */}
                    <BentoCard reducedMotion={reducedMotion} className="lg:col-span-2 flex flex-col justify-between">
                        <div>
                            <span className="text-[11px] font-mono uppercase tracking-wider block mb-2" style={{ color: 'var(--sb-cyan)' }}>
                                04 / TWO WAYS TO LEARN
                            </span>
                            <h3 className="font-display font-bold text-xl mb-2" style={{ color: 'var(--sb-text)' }}>
                                Tutor + Your Notes
                            </h3>
                            <p className="text-xs sm:text-sm mb-6" style={{ color: 'var(--sb-muted)' }}>
                                Clear explanations paired with answers grounded in your own uploaded study files.
                            </p>
                        </div>

                        <div
                            className="rounded-2xl border p-5 flex items-end justify-center gap-8 h-44"
                            style={{ backgroundColor: 'var(--sb-bg)', borderColor: 'var(--sb-border)' }}
                        >
                            <div className="flex flex-col items-center gap-2 h-full justify-end w-20">
                                <div
                                    className="w-full rounded-t-xl origin-bottom transition-all duration-700"
                                    style={{
                                        backgroundColor: 'var(--sb-cyan)',
                                        height: inView ? (emphasisFirst ? '82%' : '56%') : '8%',
                                        opacity: emphasisFirst ? 1 : 0.65,
                                    }}
                                />
                                <span className="text-xs font-mono font-bold" style={{ color: 'var(--sb-text)' }}>
                                    Tutor
                                </span>
                            </div>
                            <div className="flex flex-col items-center gap-2 h-full justify-end w-20">
                                <div
                                    className="w-full rounded-t-xl origin-bottom transition-all duration-700"
                                    style={{
                                        backgroundColor: 'var(--sb-pink)',
                                        height: inView ? (emphasisFirst ? '58%' : '86%') : '8%',
                                        opacity: emphasisFirst ? 0.65 : 1,
                                    }}
                                />
                                <span className="text-xs font-mono font-bold" style={{ color: 'var(--sb-text)' }}>
                                    Notes
                                </span>
                            </div>
                        </div>
                    </BentoCard>

                    {/* Card E: Built for deep focus (cursor spotlight mask + parallax) */}
                    <BentoCard
                        reducedMotion={reducedMotion}
                        onMouseMoveExtra={handleFocusMouse}
                        className="lg:col-span-2 flex flex-col justify-between"
                    >
                        {/* Cursor-tracking radial spotlight */}
                        <div
                            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                            style={{
                                background: `radial-gradient(240px circle at ${spotlight.x}% ${spotlight.y}%, rgba(0, 229, 255, 0.18), transparent 70%)`,
                            }}
                        />

                        <div className="relative z-10">
                            <span className="text-[11px] font-mono uppercase tracking-wider block mb-2" style={{ color: 'var(--sb-lime)' }}>
                                05 / FOCUS ROOM
                            </span>
                            <h3 className="font-display font-bold text-xl mb-2" style={{ color: 'var(--sb-text)' }}>
                                Built for deep focus
                            </h3>
                            <p className="text-xs sm:text-sm mb-6" style={{ color: 'var(--sb-muted)' }}>
                                Distraction-free Pomodoro timer, Concept Maps, and Canvas Studio.
                            </p>
                        </div>

                        <Link
                            to="/timer"
                            className="relative z-10 rounded-2xl border p-5 flex items-center justify-between group"
                            style={{ backgroundColor: 'var(--sb-bg)', borderColor: 'var(--sb-border)' }}
                        >
                            <div>
                                <div className="font-display font-extrabold text-3xl" style={{ color: 'var(--sb-text)' }}>
                                    25:00
                                </div>
                                <div className="text-[11px] font-mono mt-0.5" style={{ color: 'var(--sb-muted)' }}>
                                    POMODORO SESSION
                                </div>
                            </div>
                            <div
                                className="w-11 h-11 rounded-full flex items-center justify-center transition-transform group-hover:scale-110"
                                style={{ backgroundColor: 'rgba(198,255,61,0.16)', color: 'var(--sb-lime)' }}
                            >
                                <Focus className="w-5 h-5" />
                            </div>
                        </Link>
                    </BentoCard>
                </div>
            </div>
        </section>
    );
}
