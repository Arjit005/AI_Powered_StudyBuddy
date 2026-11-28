import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
    {
        num: '01',
        title: 'Drop a topic or upload notes',
        desc: 'Paste a lecture syllabus, upload PDFs into Sources, or type the exact concept that has you stuck.',
    },
    {
        num: '02',
        title: 'StudyBuddy breaks it down',
        desc: 'Complex chapters turn into crystal-clear explanations, clean summaries, and visual mind maps.',
    },
    {
        num: '03',
        title: 'Test, flip, repeat',
        desc: 'Lock concepts into long-term memory with 3D active-recall flashcards, 10-second MCQ quizzes, and Focus Timer streaks.',
    },
];

/**
 * Vertical 3-step timeline with a ScrollTrigger-scrubbed cyan progress line
 * and circle nodes that fill when reached.
 */
export default function Timeline({ reducedMotion = false }) {
    const containerRef = useRef(null);
    const lineRef = useRef(null);
    const [activeStep, setActiveStep] = useState(0);

    useEffect(() => {
        if (reducedMotion || !containerRef.current || !lineRef.current) {
            setActiveStep(2);
            return;
        }

        const ctx = gsap.context(() => {
            // Scrub the vertical cyan line from scaleY(0) to scaleY(1) as the user scrolls through the method section
            gsap.fromTo(
                lineRef.current,
                { scaleY: 0 },
                {
                    scaleY: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 65%',
                        end: 'bottom 70%',
                        scrub: 0.6,
                        onUpdate: (self) => {
                            if (self.progress >= 0.72) setActiveStep(2);
                            else if (self.progress >= 0.34) setActiveStep(1);
                            else setActiveStep(0);
                        },
                    },
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, [reducedMotion]);

    return (
        <div ref={containerRef} className="relative pl-10 sm:pl-14 space-y-14 sm:space-y-20">
            {/* Background track line */}
            <div
                className="absolute left-[15px] sm:left-[23px] top-3 bottom-3 w-[2px]"
                style={{ backgroundColor: 'var(--sb-border)' }}
            />

            {/* Animated cyan/emerald scrubbed progress line */}
            <div
                ref={lineRef}
                className="absolute left-[15px] sm:left-[23px] top-3 bottom-3 w-[2px] origin-top"
                style={{
                    background: 'linear-gradient(to bottom, var(--sb-cyan), var(--sb-emerald), var(--sb-lime))',
                    transform: reducedMotion ? 'scaleY(1)' : 'scaleY(0)',
                }}
            />

            {STEPS.map((step, index) => {
                const filled = index <= activeStep;
                return (
                    <div key={step.num} className="relative">
                        {/* Circle node */}
                        <div
                            className="absolute -left-[33px] sm:-left-[41px] top-2 w-4 h-4 rounded-full border-2 transition-all duration-300"
                            style={{
                                borderColor: filled ? 'var(--sb-cyan)' : 'var(--sb-border-strong)',
                                backgroundColor: filled ? 'var(--sb-cyan)' : 'var(--sb-bg)',
                                boxShadow: filled ? '0 0 16px var(--sb-cyan)' : 'none',
                            }}
                        />

                        {/* Giant outlined number */}
                        <div className="font-display font-extrabold text-5xl sm:text-7xl leading-none mb-3 text-outline-num select-none">
                            {step.num}
                        </div>

                        <h3 className="font-display font-bold text-xl sm:text-2xl mb-2.5" style={{ color: 'var(--sb-text)' }}>
                            {step.title}
                        </h3>
                        <p className="text-sm sm:text-base leading-relaxed max-w-md" style={{ color: 'var(--sb-muted)' }}>
                            {step.desc}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}
