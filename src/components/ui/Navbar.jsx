import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon, ArrowUpRight, Sparkles, HelpCircle, Menu, X } from 'lucide-react';

/**
 * Sticky blurred editorial Navbar with shortcuts popover, light/dark toggle, and Study Lab CTA.
 */
export default function Navbar({ theme, toggleTheme, isLoggedIn, onOpenDrawer }) {
    const [shortcutsOpen, setShortcutsOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const shortcuts = [
        { label: 'Rotate 3D view', kbd: 'Drag' },
        { label: 'Switch study mood', kbd: '1 · 2 · 3' },
        { label: 'Pause / Resume', kbd: 'Space' },
        { label: 'Light / Dark theme', kbd: 'T' },
        { label: 'Reset angle', kbd: 'R' },
    ];

    return (
        <header
            className="sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300"
            style={{
                backgroundColor: 'var(--sb-surface-elevated)',
                borderColor: 'var(--sb-border)',
                boxShadow: 'var(--sb-highlight)',
            }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 relative">
                {/* Brand Lockup */}
                <Link to="/" className="flex items-center gap-2.5 group">
                    <span
                        className="w-9 h-9 rounded-xl flex items-center justify-center border transition-all duration-300 group-hover:rotate-[-4deg]"
                        style={{
                            background: 'var(--sb-gold-soft)',
                            borderColor: 'var(--sb-border-strong)',
                        }}
                    >
                        <Sparkles className="w-4 h-4" style={{ color: 'var(--sb-gold)' }} />
                    </span>
                    <span className="font-display font-extrabold text-xl tracking-tight" style={{ color: 'var(--sb-text)' }}>
                        Study<span className="hero-gradient-text ml-0.5">Buddy</span>
                    </span>
                </Link>

                {/* Center Navigation Links */}
                <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
                    <button
                        type="button"
                        onClick={() => scrollToSection('features')}
                        className="sb-underline-wipe cursor-pointer"
                        style={{ color: 'var(--sb-text)' }}
                    >
                        Features
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollToSection('method')}
                        className="sb-underline-wipe cursor-pointer"
                        style={{ color: 'var(--sb-text)' }}
                    >
                        Method
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollToSection('demo')}
                        className="sb-underline-wipe cursor-pointer"
                        style={{ color: 'var(--sb-text)' }}
                    >
                        Live demo
                    </button>
                    {onOpenDrawer && (
                        <button
                            type="button"
                            onClick={onOpenDrawer}
                            className="sb-underline-wipe cursor-pointer"
                            style={{ color: 'var(--sb-gold)' }}
                        >
                            Modules
                        </button>
                    )}
                </nav>

                {/* Right Controls */}
                <div className="flex items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => setMobileOpen(value => !value)}
                        aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
                        aria-expanded={mobileOpen}
                        className="lg:hidden w-10 h-10 rounded-full border flex items-center justify-center"
                        style={{ borderColor: 'var(--sb-border)', color: 'var(--sb-text)' }}
                    >
                        {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                    </button>
                    <button
                        type="button"
                        onClick={() => setShortcutsOpen((v) => !v)}
                        aria-expanded={shortcutsOpen}
                        aria-label="Toggle keyboard shortcuts"
                        title="Keyboard shortcuts"
                        className="hidden sm:flex w-10 h-10 rounded-full border items-center justify-center transition-all hover:scale-105 cursor-pointer"
                        style={{
                            backgroundColor: shortcutsOpen ? 'var(--sb-gold-soft)' : 'var(--sb-surface)',
                            borderColor: shortcutsOpen ? 'var(--sb-gold-border)' : 'var(--sb-border)',
                            color: shortcutsOpen ? 'var(--sb-gold)' : 'var(--sb-text)',
                        }}
                    >
                        <HelpCircle className="w-4 h-4" />
                    </button>

                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                        title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                        className="w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
                        style={{
                            backgroundColor: 'var(--sb-surface)',
                            borderColor: 'var(--sb-border)',
                            color: 'var(--sb-text)',
                            boxShadow: 'var(--sb-highlight)',
                        }}
                    >
                        {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-300" />}
                    </button>

                    <Link
                        to={isLoggedIn ? '/chat' : '/login'}
                        className="sb-cta-btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold"
                    >
                        <span>Study Lab</span>
                        <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>

                {mobileOpen && (
                    <nav className="lg:hidden absolute left-4 right-4 top-[calc(100%+0.5rem)] rounded-2xl border p-3 grid grid-cols-2 gap-2 shadow-xl" style={{ backgroundColor: 'var(--sb-surface-solid)', borderColor: 'var(--sb-border)' }} aria-label="Page navigation">
                        {[
                            { label: 'Features', id: 'features' },
                            { label: 'Method', id: 'method' },
                            { label: 'Live demo', id: 'demo' },
                        ].map(item => (
                            <button key={item.id} type="button" onClick={() => { scrollToSection(item.id); setMobileOpen(false); }} className="text-left rounded-xl px-3 py-2.5 text-sm" style={{ color: 'var(--sb-text)', backgroundColor: 'var(--sb-control)' }}>{item.label}</button>
                        ))}
                        {onOpenDrawer && <button type="button" onClick={() => { onOpenDrawer(); setMobileOpen(false); }} className="text-left rounded-xl px-3 py-2.5 text-sm" style={{ color: 'var(--sb-text)', backgroundColor: 'var(--sb-control)' }}>Explore modules</button>}
                    </nav>
                )}

                {/* Shortcuts Popover */}
                {shortcutsOpen && (
                    <aside
                        className="absolute right-4 sm:right-8 top-20 w-72 rounded-2xl border p-4 backdrop-blur-xl z-50"
                        style={{
                            backgroundColor: 'var(--sb-surface-solid)',
                            borderColor: 'var(--sb-border-strong)',
                            boxShadow: 'var(--sb-highlight), var(--sb-shadow)',
                        }}
                    >
                        <div className="font-mono text-[11px] uppercase tracking-[0.12em] mb-3" style={{ color: 'var(--sb-gold)' }}>
                            Stage Shortcuts
                        </div>
                        <ul className="space-y-2 text-xs">
                            {shortcuts.map((s) => (
                                <li key={s.label} className="flex items-center justify-between gap-2">
                                    <span style={{ color: 'var(--sb-text-secondary)' }}>{s.label}</span>
                                    <span
                                        className="font-mono px-2 py-0.5 rounded border text-[11px]"
                                        style={{
                                            backgroundColor: 'var(--sb-control)',
                                            borderColor: 'var(--sb-border)',
                                            color: 'var(--sb-text)',
                                        }}
                                    >
                                        {s.kbd}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </aside>
                )}
            </div>
        </header>
    );
}
