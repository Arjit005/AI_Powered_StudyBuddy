import React from 'react';
import ChatPanel from '../components/ui/ChatPanel';

/**
 * Live Demo Section ("Go on, ask it something hard.")
 */
export default function Demo() {
    return (
        <section id="demo" className="py-20 sm:py-28">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] font-mono uppercase tracking-[0.18em] mb-4"
                        style={{
                            backgroundColor: 'var(--sb-surface)',
                            borderColor: 'var(--sb-border)',
                            color: 'var(--sb-muted)',
                        }}
                    >
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--sb-lime)' }} />
                        <span>TRY IT LIVE</span>
                    </div>

                    <h2
                        className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.08]"
                        style={{ color: 'var(--sb-text)' }}
                    >
                        Go on,{' '}
                        <span className="font-serif-italic font-normal text-[1.12em]" style={{ color: 'var(--sb-cyan)' }}>
                            ask
                        </span>{' '}
                        it something hard.
                    </h2>
                </div>

                <ChatPanel />
            </div>
        </section>
    );
}
