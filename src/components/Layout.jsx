import React from 'react';
import FeedbackWidget from './FeedbackWidget';

const Layout = ({ children }) => {
    return (
        <div 
            className="min-h-screen font-sans selection:bg-emerald-500 selection:text-white relative overflow-hidden transition-colors duration-300"
            style={{
                backgroundColor: 'var(--sb-bg)',
                color: 'var(--sb-text)',
            }}
        >
            {/* Subtle Editorial Film Grain */}
            <div className="sb-film-grain" aria-hidden="true" />

            {/* Architectural Ambient Lighting Mesh adapted to CSS tokens */}
            <div 
                className="fixed top-[-10%] left-[-10%] w-[520px] h-[520px] rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse-glow"
                style={{ backgroundColor: 'var(--sb-gold-soft)' }}
            />
            <div 
                className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[160px] pointer-events-none -z-10 animate-pulse-glow" 
                style={{ backgroundColor: 'rgba(0, 140, 168, 0.08)', animationDelay: '2s' }} 
            />
            <div 
                className="fixed top-[38%] right-[25%] w-[380px] h-[380px] rounded-full blur-[140px] pointer-events-none -z-10" 
                style={{ backgroundColor: 'rgba(5, 150, 105, 0.05)' }}
            />

            <div className="relative z-10 flex flex-col min-h-screen">
                {children}
            </div>

            {/* Global Feedback Floating Widget */}
            <FeedbackWidget />
        </div>
    );
};

export default Layout;
