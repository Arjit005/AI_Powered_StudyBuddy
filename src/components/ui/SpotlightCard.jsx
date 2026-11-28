import React, { useRef, useState } from 'react';

/**
 * Enhanced 3D SpotlightCard
 * Combines cursor-following spotlight glow with smooth 3D tilt physics,
 * glassmorphism backdrop, and dynamic theme tokens.
 */
const SpotlightCard = ({
    children,
    className = '',
    spotlightColor = 'rgba(99, 102, 241, 0.16)',
    borderColor = 'var(--sb-border-strong)',
    tiltIntensity = 6,
    ...props
}) => {
    const cardRef = useRef(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        setMousePos({ x: px, y: py });

        if (window.innerWidth >= 768) {
            const normalizedX = (px / rect.width - 0.5) * 2;
            const normalizedY = (py / rect.height - 0.5) * 2;
            setTilt({
                x: -normalizedY * tiltIntensity,
                y: normalizedX * tiltIntensity,
            });
        }
    };

    const handleMouseEnter = (e) => {
        setIsHovered(true);
        handleMouseMove(e);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        setTilt({ x: 0, y: 0 });
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
                backgroundColor: 'var(--sb-surface)',
                borderColor: isHovered ? 'var(--sb-border-strong)' : 'var(--sb-border)',
                transform: `perspective(1000px) rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg) translateZ(${isHovered ? 6 : 0}px)`,
                transition: isHovered 
                    ? 'transform 0.15s ease-out, border-color 0.25s ease' 
                    : 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease',
            }}
            className={`relative overflow-hidden rounded-2xl border backdrop-blur-xl transition-colors duration-300 ${className}`}
            {...props}
        >
            {/* Dynamic Spotlight Glow (Follows Cursor) */}
            <div
                className="pointer-events-none absolute -inset-px transition-opacity duration-300"
                style={{
                    opacity: isHovered ? 1 : 0,
                    background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, ${spotlightColor}, transparent 70%)`,
                }}
            />

            {/* Dynamic Border Highlight */}
            <div
                className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 border"
                style={{
                    opacity: isHovered ? 1 : 0,
                    borderColor: borderColor,
                }}
            />

            {/* Card Content Container */}
            <div className="relative z-10 h-full">
                {children}
            </div>
        </div>
    );
};

export default SpotlightCard;
