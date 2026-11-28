import React, { useRef, useState } from 'react';

/**
 * Bento card with 1px translucent border, 28px radius, and subtle 3D cursor tilt (max 6 deg).
 */
export default function BentoCard({
    children,
    className = '',
    reducedMotion = false,
    onMouseMoveExtra,
}) {
    const cardRef = useRef(null);
    const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');

    const handleMouseMove = (e) => {
        if (onMouseMoveExtra) onMouseMoveExtra(e, cardRef.current);
        if (reducedMotion || !cardRef.current || window.innerWidth < 768) return;

        const rect = cardRef.current.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;

        const rotateY = (px - 0.5) * 12; // max +/- 6 deg
        const rotateX = -(py - 0.5) * 12;

        setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(4px)`);
    };

    const handleMouseLeave = () => {
        setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                backgroundColor: 'var(--sb-surface)',
                borderColor: 'var(--sb-border)',
                boxShadow: 'var(--sb-highlight), var(--sb-shadow)',
                transform: reducedMotion ? undefined : transform,
                transition: 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease',
            }}
            className={`rounded-[28px] border p-6 sm:p-8 relative overflow-hidden hover:border-[var(--sb-border-strong)] ${className}`}
        >
            {children}
        </div>
    );
}
