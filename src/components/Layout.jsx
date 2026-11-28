import React, { useState, useEffect } from 'react';
import FeedbackWidget from './FeedbackWidget';

const Layout = ({ children }) => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 40;
            const y = (e.clientY / window.innerHeight - 0.5) * 40;
            setMousePos({ x, y });
        };
        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div 
            className="min-h-screen font-sans selection:bg-indigo-500 selection:text-white relative overflow-hidden transition-colors duration-300"
            style={{
                backgroundColor: 'var(--sb-bg)',
                color: 'var(--sb-text)',
            }}
        >
            {/* Subtle High-Tech Film Grain */}
            <div className="sb-film-grain" aria-hidden="true" />

            {/* Interactive 3D Ambient Lighting Mesh that responds smoothly to mouse */}
            <div 
                className="fixed top-[-8%] left-[-8%] w-[580px] h-[580px] rounded-full blur-[160px] pointer-events-none -z-10 animate-pulse-aura transition-transform duration-700 ease-out"
                style={{ 
                    backgroundColor: 'var(--sb-gold-soft)',
                    transform: `translate3d(${mousePos.x * 0.8}px, ${mousePos.y * 0.8}px, 0)`,
                }}
            />
            <div 
                className="fixed bottom-[-8%] right-[-8%] w-[640px] h-[640px] rounded-full blur-[170px] pointer-events-none -z-10 animate-pulse-aura transition-transform duration-700 ease-out" 
                style={{ 
                    backgroundColor: 'rgba(56, 189, 248, 0.08)',
                    animationDelay: '2s',
                    transform: `translate3d(${-mousePos.x * 0.6}px, ${-mousePos.y * 0.6}px, 0)`,
                }} 
            />
            <div 
                className="fixed top-[40%] right-[20%] w-[420px] h-[420px] rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse-aura transition-transform duration-700 ease-out" 
                style={{ 
                    backgroundColor: 'rgba(16, 185, 129, 0.06)',
                    animationDelay: '1s',
                    transform: `translate3d(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px, 0)`,
                }}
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
