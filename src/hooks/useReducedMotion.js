import { useState, useEffect } from 'react';

/**
 * Tracks the user's `prefers-reduced-motion` OS/browser preference.
 * Disables continuous 3D motion, marquee loops, and heavy scroll scrubs when enabled.
 */
export function useReducedMotion() {
    const [reducedMotion, setReducedMotion] = useState(() => {
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
            return false;
        }
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });

    useEffect(() => {
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
            return;
        }
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onChange = (event) => setReducedMotion(event.matches);

        if (mediaQuery.addEventListener) {
            mediaQuery.addEventListener('change', onChange);
            return () => mediaQuery.removeEventListener('change', onChange);
        }
        mediaQuery.addListener(onChange);
        return () => mediaQuery.removeListener(onChange);
    }, []);

    return reducedMotion;
}
