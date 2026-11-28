import React, { useRef, useState } from 'react';

/**
 * Bento card with 1px translucent border, 28px radius, specular shine, and interactive 3D cursor tilt.
 */
export default function BentoCard({
    children,
    className = '',
    reducedMotion = false,
    onMouseMoveExtra,
}) {
    const cardRef = useRef(null);
    const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
    const [shinePos, setShinePos] = useState({ x: 50, y: 50 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e) => {
        if (onMouseMoveExtra) onMouseMoveExtra(e, cardRef.current);
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        setShinePos({ x: px * 100, y: py * 100 });

        if (reducedMotion || window.innerWidth < 768) return;

        const rotateY = (px - 0.5) * 12; // max +/- 6 deg
        const rotateX = -(py - 0.5) * 12;

        setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`);
    };

    const handleMouseEnter = () => {
        setIsHovered(true);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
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
                boxShadow: isHovered 
                    ? '0 24px 50px -12px rgba(99, 102, 241, 0.2), var(--sb-highlight)' 
                    : 'var(--sb-highlight), var(--sb-shadow)',
                transform: reducedMotion ? undefined : transform,
                transition: 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease',
            }}
            className={`rounded-[28px] border p-6 sm:p-8 relative overflow-hidden backdrop-blur-xl ${className}`}
        >
            {/* 3D Dynamic Specular Shine */}
            <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                    opacity: isHovered ? 0.6 : 0,
                    background: `radial-gradient(500px circle at ${shinePos.x}% ${shinePos.y}%, rgba(255, 255, 255, 0.12), transparent 70%)`,
                }}
            />

            <div className="relative z-10 h-full">
                {children}
            </div>
        </div>
    );
}
