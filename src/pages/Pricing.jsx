import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
    return (
        <div className="pt-12 sm:pt-16 pb-16 min-h-screen study-page-enter" style={{ backgroundColor: 'var(--sb-bg)', color: 'var(--sb-text)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold mb-4" style={{ backgroundColor: 'var(--sb-control)', borderColor: 'var(--sb-border)', color: 'var(--sb-emerald)' }}>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Simple Student Plans</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-display font-bold mb-3 tracking-tight" style={{ color: 'var(--sb-text)' }}>
                        Room to learn, at your pace
                    </h1>
                    <p className="text-base max-w-xl mx-auto leading-relaxed" style={{ color: 'var(--sb-text-secondary)' }}>
                        Choose the set of study tools that fits how you learn. Change plans whenever your needs change.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Free Plan */}
                    <div className="page-surface p-7 sm:p-8 rounded-[1.75rem] flex flex-col justify-between card-motion-3d">
                        <div>
                            <h3 className="text-xl font-bold text-white mb-1">Scholar Basic</h3>
                            <p className="text-slate-400 text-xs mb-6">Essential study tools for every student.</p>
                            <div className="text-4xl font-extrabold text-white mb-6">$0<span className="text-sm font-normal text-slate-400">/forever</span></div>
                            <button className="w-full py-3 px-4 bg-slate-800 text-slate-300 font-semibold rounded-xl text-xs hover:bg-slate-700 transition-colors mb-6 border border-white/5">
                                Current Plan
                            </button>
                            <ul className="space-y-3.5 text-xs text-slate-300">
                                {['10 AI Tutoring Sessions / day', 'Basic Summaries with Audio TTS', '3 MCQ Quizzes / day', 'Active Recall Flashcards', 'Pomodoro Focus Timer'].map(feat => (
                                    <li key={feat} className="flex items-center gap-2.5">
                                        <Check className="w-4 h-4 text-emerald-400 shrink-0" /> {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Pro Plan */}
                    <div className="page-surface p-7 sm:p-8 rounded-[1.75rem] relative transform md:-translate-y-3 flex flex-col justify-between border-2 card-motion-3d" style={{ borderColor: 'var(--sb-emerald)' }}>
                        <div className="absolute top-0 right-0 text-white text-xs font-bold px-3 py-1.5 rounded-bl-xl rounded-tr-3xl uppercase tracking-wider" style={{ backgroundColor: 'var(--sb-emerald)' }}>
                            POPULAR
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-1">Pro Scholar</h3>
                            <p className="text-emerald-400/90 text-xs mb-6">Unlimited AI tutoring & visual learning.</p>
                            <div className="text-4xl font-extrabold text-white mb-6">$9<span className="text-sm font-normal text-slate-400">/mo</span></div>
                            <Link 
                                to="/chat" 
                                className="sb-cta-btn block text-center w-full py-3 px-4 text-white font-bold rounded-xl text-sm mb-6"
                            >
                                Start Pro Access
                            </Link>
                            <ul className="space-y-3.5 text-xs text-slate-200">
                                {[
                                    'Unlimited AI Tutor with smart session memory',
                                    'Visual Canvas Studio & Mind Maps',
                                    'Desktop & Note-Taking Integrations',
                                    'Unlimited Study Library & Saved Notes',
                                    'Instant Visual Flowcharts & Diagrams',
                                    'Interactive 3D Spaced-Repetition Flashcards',
                                    'Priority Fast AI Response Time'
                                ].map(feat => (
                                    <li key={feat} className="flex items-center gap-2.5">
                                        <Check className="w-4 h-4 text-emerald-400 shrink-0" /> {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Team Plan */}
                    <div className="page-surface p-7 sm:p-8 rounded-[1.75rem] flex flex-col justify-between card-motion-3d">
                        <div>
                            <h3 className="text-xl font-bold text-white mb-1">Study Cohort</h3>
                            <p className="text-slate-400 text-xs mb-6">Designed for study groups & classrooms.</p>
                            <div className="text-4xl font-extrabold text-white mb-6">$29<span className="text-sm font-normal text-slate-400">/mo</span></div>
                            <a 
                                href="mailto:support@studybuddy.ai?subject=Inquiry%20about%20Study%20Cohort%20Plan" 
                                className="w-full block text-center py-3 px-4 bg-slate-800 text-slate-300 font-semibold rounded-xl text-xs hover:bg-slate-700 hover:text-white transition-colors mb-6 border border-white/5"
                            >
                                Contact Team
                            </a>
                            <ul className="space-y-3.5 text-xs text-slate-300">
                                {[
                                    'Up to 10 Team Members',
                                    'Shared Study Library & Decks',
                                    'Collaborative Study Sessions',
                                    'Centralized Analytics Dashboard',
                                    'Custom Study Group Integrations'
                                ].map(feat => (
                                    <li key={feat} className="flex items-center gap-2.5">
                                        <Check className="w-4 h-4 text-emerald-400 shrink-0" /> {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Pricing;
