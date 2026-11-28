import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Final CTA Section:
 * Scales from 0.92 -> 1 and animates border-radius on scroll via GSAP ScrollTrigger.
 */
export default function CTA({ reducedMotion = false, isLoggedIn = false }) {
    const cardRef = useRef(null);

    useEffect(() => {
        if (reducedMotion || !cardRef.current) return;

        const ctx = gsap.context(() => {
            // Animate scale and corner radius as the CTA enters the center viewport
            gsap.fromTo(
                cardRef.current,
                { scale: 0.92, borderRadius: '44px' },
                {
                    scale: 1,
                    borderRadius: '28px',
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: cardRef.current,
                        start: 'top 90%',
                        end: 'top 40%',
                        scrub: 0.7,
                    },
                }
            );
        }, cardRef);

        return () => ctx.revert();
    }, [reducedMotion]);

    return (
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div
                    ref={cardRef}
                    className="relative overflow-hidden rounded-[28px] border px-6 py-20 sm:px-14 sm:py-28 text-center shadow-2xl"
                    style={{
                        borderColor: 'var(--sb-border-strong)',
                        background:
                            'radial-gradient(circle at 15% 15%, color-mix(in srgb, var(--sb-emerald) 28%, transparent), transparent 52%), radial-gradient(circle at 88% 80%, color-mix(in srgb, var(--sb-gold) 24%, transparent), transparent 55%), var(--sb-surface-solid)',
                    }}
                >
                    {/* Subtle architectural grid overlay */}
                    <div className="absolute inset-0 hero-grid-bg opacity-45 pointer-events-none" />

                    <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs uppercase tracking-[0.12em]" style={{ backgroundColor: 'var(--sb-control)', color: 'var(--sb-text-secondary)', borderColor: 'var(--sb-border)' }}>
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--sb-emerald)' }} />
                            <span>READY WHEN YOU ARE</span>
                        </div>

                        <h2 className="font-display font-bold text-4xl sm:text-6xl tracking-tight leading-[1.06]" style={{ color: 'var(--sb-text)' }}>
                            Your next exam just got a{' '}
                            <span className="hero-gradient-text font-black">
                                study buddy.
                            </span>
                        </h2>

                        <div>
                            <Link
                                to={isLoggedIn ? '/chat' : '/signup'}
                                className="sb-cta-btn inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm sm:text-base"
                            >
                                <span>Open the Study Lab</span>
                                <ArrowUpRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
