import { useEffect, useRef, useState } from 'react';

/**
 * Tracks normalized pointer coordinates in [-1, 1] for subtle 3D tilt.
 * Automatically disables pointer tracking on mobile viewports or when reduced motion is active.
 */
export function useMouse(disabled = false) {
    const mouseRef = useRef({ x: 0, y: 0 });
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== 'undefined' ? window.innerWidth < 768 : false
    );

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const handleResize = () => {
            const mobile = window.innerWidth < 768;
            setIsMobile(mobile);
            if (mobile) {
                mouseRef.current = { x: 0, y: 0 };
            }
        };

        const handleMouseMove = (e) => {
            if (disabled || window.innerWidth < 768) return;
            mouseRef.current = {
                x: (e.clientX / window.innerWidth) * 2 - 1,
                y: -((e.clientY / window.innerHeight) * 2 - 1),
            };
        };

        window.addEventListener('resize', handleResize, { passive: true });
        window.addEventListener('mousemove', handleMouseMove, { passive: true });

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, [disabled]);

    return { mouseRef, isMobile };
}
