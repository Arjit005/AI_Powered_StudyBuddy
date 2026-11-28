import React from 'react';
import { Sparkles, Layers, GitFork } from 'lucide-react';
import Timeline from '../components/ui/Timeline';

/**
 * Sticky two-column Method section ("From confused to confident in three moves.")
 */
export default function Method({ reducedMotion = false }) {
    return (
        <section id="method" className="py-20 sm:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    {/* Sticky Left Column */}
                    <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                        <div
                            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] font-mono uppercase tracking-[0.18em]"
                            style={{
                                backgroundColor: 'var(--sb-surface)',
                                borderColor: 'var(--sb-border)',
                                color: 'var(--sb-muted)',
                            }}
                        >
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--sb-pink)' }} />
                            <span>THE METHOD</span>
                        </div>

                        <h2
                            className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.08]"
                            style={{ color: 'var(--sb-text)' }}
                        >
                            From{' '}
                            <span className="font-serif-italic font-normal text-[1.12em]" style={{ color: 'var(--sb-cyan)' }}>
                                confused
                            </span>{' '}
                            to confident in three moves.
                        </h2>

                        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--sb-muted)' }}>
                            No passive re-reading. StudyBuddy turns raw material into active recall loops built for real retention.
                        </p>

                        {/* Styled Visual Card */}
                        <div
                            className="rounded-[28px] border p-6 overflow-hidden relative"
                            style={{
                                backgroundColor: 'var(--sb-surface)',
                                borderColor: 'var(--sb-border)',
                            }}
                        >
                            <div className="grid grid-cols-3 gap-3">
                                <div className="rounded-2xl p-4 border" style={{ backgroundColor: 'var(--sb-bg)', borderColor: 'var(--sb-border)' }}>
                                    <Sparkles className="w-5 h-5 mb-2" style={{ color: 'var(--sb-cyan)' }} />
                                    <div className="text-xs font-bold" style={{ color: 'var(--sb-text)' }}>Ask</div>
                                    <div className="text-[11px]" style={{ color: 'var(--sb-muted)' }}>Smart Tutor</div>
                                </div>
                                <div className="rounded-2xl p-4 border" style={{ backgroundColor: 'var(--sb-bg)', borderColor: 'var(--sb-border)' }}>
                                    <GitFork className="w-5 h-5 mb-2" style={{ color: 'var(--sb-pink)' }} />
                                    <div className="text-xs font-bold" style={{ color: 'var(--sb-text)' }}>Map</div>
                                    <div className="text-[11px]" style={{ color: 'var(--sb-muted)' }}>Visual Graph</div>
                                </div>
                                <div className="rounded-2xl p-4 border" style={{ backgroundColor: 'var(--sb-bg)', borderColor: 'var(--sb-border)' }}>
                                    <Layers className="w-5 h-5 mb-2" style={{ color: 'var(--sb-lime)' }} />
                                    <div className="text-xs font-bold" style={{ color: 'var(--sb-text)' }}>Recall</div>
                                    <div className="text-[11px]" style={{ color: 'var(--sb-muted)' }}>3D Decks</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Scroll-Scrubbed Timeline Column */}
                    <div className="lg:col-span-7 pt-2">
                        <Timeline reducedMotion={reducedMotion} />
                    </div>
                </div>
            </div>
        </section>
    );
}
