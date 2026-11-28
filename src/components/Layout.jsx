import React from 'react';
import FeedbackWidget from './FeedbackWidget';

const Layout = ({ children }) => {
    return (
        <div 
            className="min-h-screen font-sans selection:bg-emerald-700 selection:text-white relative transition-colors duration-300"
            style={{
                backgroundColor: 'var(--sb-bg)',
                color: 'var(--sb-text)',
            }}
        >
            <div className="sb-film-grain" aria-hidden="true" />
            <div className="study-atmosphere" aria-hidden="true" />

            <div className="relative z-10 flex flex-col min-h-screen">
                {children}
            </div>

            {/* Global Feedback Floating Widget */}
            <FeedbackWidget />
        </div>
    );
};

export default Layout;
