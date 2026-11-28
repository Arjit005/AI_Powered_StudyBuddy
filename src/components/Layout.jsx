import React from 'react';
import FeedbackWidget from './FeedbackWidget';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-[#07070a] text-[#f5f2ec] font-sans selection:bg-emerald-500 selection:text-white relative overflow-hidden">
            {/* Subtle Editorial Film Grain */}
            <div className="sb-film-grain" aria-hidden="true" />

            {/* Refined Obsidian + Emerald + Champagne-Gold Ambient Glows (No Generic Purple) */}
            <div className="fixed top-[-10%] left-[-10%] w-[520px] h-[520px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse-glow" />
            <div className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[160px] pointer-events-none -z-10 animate-pulse-glow" style={{ animationDelay: '2s' }} />
            <div className="fixed top-[38%] right-[25%] w-[380px] h-[380px] bg-amber-400/5 rounded-full blur-[140px] pointer-events-none -z-10" />

            <div className="relative z-10 flex flex-col min-h-screen">
                {children}
            </div>

            {/* Global Feedback Floating Widget */}
            <FeedbackWidget />
        </div>
    );
};

export default Layout;
