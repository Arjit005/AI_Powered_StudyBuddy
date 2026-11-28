import { useState, useEffect, useCallback } from 'react';

const THEME_STORAGE_KEY = 'studybuddy_theme';

/**
 * Manages Light-first theme (Architectural Alabaster #f4f1ea default)
 * with optional Dark mode toggle (Velvet Obsidian #07070a) via `data-theme` on <html>.
 */
export function useTheme() {
    const [theme, setTheme] = useState(() => {
        if (typeof window === 'undefined') return 'light';
        try {
            const saved = localStorage.getItem(THEME_STORAGE_KEY)
                || localStorage.getItem('studybuddy_landing_theme');
            return saved === 'dark' ? 'dark' : 'light';
        } catch {
            return 'light';
        }
    });

    useEffect(() => {
        if (typeof document !== 'undefined') {
            document.documentElement.setAttribute('data-theme', theme);
            document.documentElement.classList.toggle('dark', theme === 'dark');
        }
        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch {
            // Ignore storage quota errors
        }
    }, [theme]);

    const toggleTheme = useCallback(() => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    }, []);

    return { theme, setTheme, toggleTheme };
}
