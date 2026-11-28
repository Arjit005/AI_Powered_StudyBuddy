import React, { useState, useEffect, useRef } from 'react';
import { 
    Brain, 
    LogOut, 
    ChevronDown, 
    Search,
    Sparkles,
    FolderKanban,
    GraduationCap,
    HelpCircle,
    Layers,
    FileText,
    GitFork,
    Clock,
    FileSpreadsheet,
    Palette,
    Bookmark,
    Sun,
    Moon,
    Menu,
    X,
} from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { theme, toggleTheme } = useTheme();
    const [user, setUser] = useState(null);
    const [openMenu, setOpenMenu] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const openMenuRef = useRef(openMenu);
    const toolsOpen = openMenu?.name === 'tools' && openMenu.locationKey === location.key;
    const workspaceOpen = openMenu?.name === 'workspace' && openMenu.locationKey === location.key;
    const toolsRef = useRef(null);
    const workspaceRef = useRef(null);

    useEffect(() => {
        openMenuRef.current = openMenu;
    }, [openMenu]);

    useEffect(() => {
        const syncUser = () => {
            try {
                const token = localStorage.getItem('auth_token');
                const isAuth = localStorage.getItem('isAuthenticated') === 'true';
                const rawUser = localStorage.getItem('user');
                
                if (token && isAuth && rawUser) {
                    const parsed = JSON.parse(rawUser);
                    if (parsed && typeof parsed === 'object') {
                        setUser(parsed);
                        return;
                    }
                }
                setUser(null);
            } catch (e) {
                console.error(e);
                setUser(null);
            }
        };
        syncUser();
        window.addEventListener('storage', syncUser);
        window.addEventListener('auth-change', syncUser);

        const handleClickOutside = (e) => {
            const target = e.target;
            const insideTools = toolsRef.current && target instanceof Node && toolsRef.current.contains(target);
            const insideWorkspace = workspaceRef.current && target instanceof Node && workspaceRef.current.contains(target);

            if (!insideTools && !insideWorkspace) {
                setOpenMenu(null);
                return;
            }

            if (openMenuRef.current?.name === 'tools' && !insideTools) {
                setOpenMenu(null);
            }

            if (openMenuRef.current?.name === 'workspace' && !insideWorkspace) {
                setOpenMenu(null);
            }
        };

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setOpenMenu(null);
            }
        };

        window.addEventListener('click', handleClickOutside);
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('storage', syncUser);
            window.removeEventListener('auth-change', syncUser);
            window.removeEventListener('click', handleClickOutside);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('user');
        setUser(null);
        window.dispatchEvent(new Event('auth-change'));
        navigate('/login');
    };

    const studyTools = [
        { path: '/quiz', label: 'Quiz', desc: 'Test knowledge with 10-Q MCQs', icon: HelpCircle },
        { path: '/flashcards', label: 'Flashcards', desc: 'Active recall & flip decks', icon: Layers },
        { path: '/summarize', label: 'Summarizer', desc: 'Instant key takeaways', icon: FileText },
        { path: '/maps', label: 'Concept Map', desc: 'Visual relation diagrams', icon: GitFork },
        { path: '/timer', label: 'Focus Timer', desc: 'Pomodoro study sessions', icon: Clock },
    ];

    const workspaceItems = [
        { path: '/sources', label: 'Sources', desc: 'Upload study files & notes', icon: FileSpreadsheet },
        { path: '/canvas', label: 'Canvas Studio', desc: 'Visual whiteboard & notes', icon: Palette },
        { path: '/library', label: 'Saved Library', desc: 'Bookmarks & archived decks', icon: Bookmark },
    ];

    const isToolsActive = studyTools.some(t => location.pathname === t.path);
    const isWorkspaceActive = workspaceItems.some(w => location.pathname === w.path);

    return (
        <header 
            className="sticky top-0 z-40 backdrop-blur-xl border-b transition-colors duration-200"
            style={{
                backgroundColor: 'var(--sb-surface)',
                borderColor: 'var(--sb-border)',
                color: 'var(--sb-text)',
            }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center min-h-16">
                    {/* Brand Logo */}
                    <div className="flex items-center gap-8">
                        <Link to="/" className="flex items-center gap-3 group focus-visible:ring-2 focus-visible:ring-emerald-500/70 rounded-xl p-1">
                            <div 
                                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all border"
                                style={{
                                    backgroundColor: 'var(--sb-control)',
                                    borderColor: 'var(--sb-border-strong)',
                                }}
                            >
                                <Brain className="h-5 w-5 text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform" />
                            </div>
                            <span className="text-base sm:text-lg font-display font-bold tracking-tight" style={{ color: 'var(--sb-text)' }}>
                                Study Buddy
                            </span>
                        </Link>

                        {/* Navigation Links */}
                        <nav className="hidden lg:flex items-center gap-1.5 text-sm font-medium">
                            <Link
                                to="/chat"
                                className="flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all relative border border-transparent hover:border-[var(--sb-border)]"
                                style={{
                                    backgroundColor: location.pathname === '/chat' ? 'var(--sb-control-hover)' : 'transparent',
                                    color: location.pathname === '/chat' ? 'var(--sb-text)' : 'var(--sb-muted)',
                                    fontWeight: location.pathname === '/chat' ? 600 : 500,
                                }}
                            >
                                <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                                <span>AI Tutor</span>
                                {location.pathname === '/chat' && (
                                    <span className="absolute bottom-[-10px] left-3 right-3 h-[2px] bg-emerald-500 rounded-full" />
                                )}
                            </Link>

                            {/* Study Tools Dropdown */}
                            <div className="relative" ref={toolsRef}>
                                <button
                                    onClick={() => {
                                        setOpenMenu(toolsOpen ? null : { name: 'tools', locationKey: location.key });
                                    }}
                                    aria-expanded={toolsOpen}
                                    aria-haspopup="true"
                                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all relative border border-transparent hover:border-[var(--sb-border)]"
                                    style={{
                                        backgroundColor: (isToolsActive || toolsOpen) ? 'var(--sb-control-hover)' : 'transparent',
                                        color: (isToolsActive || toolsOpen) ? 'var(--sb-text)' : 'var(--sb-muted)',
                                        fontWeight: isToolsActive ? 600 : 500,
                                    }}
                                >
                                    <GraduationCap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                    <span>Study Tools</span>
                                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${toolsOpen ? 'rotate-180 text-emerald-500' : 'text-stone-400'}`} />
                                    {isToolsActive && (
                                        <span className="absolute bottom-[-10px] left-3 right-3 h-[2px] bg-emerald-500 rounded-full" />
                                    )}
                                </button>

                                {toolsOpen && (
                                    <div 
                                        className="absolute top-11 left-0 w-64 p-2 rounded-2xl shadow-xl z-50 backdrop-blur-xl border"
                                        style={{
                                            backgroundColor: 'var(--sb-surface-solid)',
                                            borderColor: 'var(--sb-border)',
                                        }}
                                        role="menu"
                                    >
                                        <div className="px-3 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider" style={{ color: 'var(--sb-muted)' }}>
                                            Practice & Memorize
                                        </div>
                                        <div className="space-y-1">
                                            {studyTools.map((tool) => {
                                                const Icon = tool.icon;
                                                const active = location.pathname === tool.path;
                                                return (
                                                    <Link
                                                        key={tool.path}
                                                        to={tool.path}
                                                        role="menuitem"
                                                        className="flex items-start gap-3 p-2 rounded-xl transition-all"
                                                        style={{
                                                            backgroundColor: active ? 'var(--sb-control-hover)' : 'transparent',
                                                            color: active ? 'var(--sb-text)' : 'var(--sb-muted)',
                                                        }}
                                                    >
                                                        <div 
                                                            className="p-1.5 rounded-lg shrink-0"
                                                            style={{
                                                                backgroundColor: active ? 'var(--sb-gold-soft)' : 'var(--sb-control)',
                                                                color: active ? 'var(--sb-gold)' : 'var(--sb-muted)',
                                                            }}
                                                        >
                                                            <Icon className="w-4 h-4" />
                                                        </div>
                                                        <div>
                                                            <div className="text-xs font-semibold" style={{ color: 'var(--sb-text)' }}>{tool.label}</div>
                                                            <div className="text-xs leading-tight" style={{ color: 'var(--sb-muted)' }}>{tool.desc}</div>
                                                        </div>
                                                    </Link>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Workspace Dropdown */}
                            <div className="relative" ref={workspaceRef}>
                                <button
                                    onClick={() => {
                                        setOpenMenu(workspaceOpen ? null : { name: 'workspace', locationKey: location.key });
                                    }}
                                    aria-expanded={workspaceOpen}
                                    aria-haspopup="true"
                                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all relative border border-transparent hover:border-[var(--sb-border)]"
                                    style={{
                                        backgroundColor: (isWorkspaceActive || workspaceOpen) ? 'var(--sb-control-hover)' : 'transparent',
                                        color: (isWorkspaceActive || workspaceOpen) ? 'var(--sb-text)' : 'var(--sb-muted)',
                                        fontWeight: isWorkspaceActive ? 600 : 500,
                                    }}
                                >
                                    <FolderKanban className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                                    <span>Workspace</span>
                                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${workspaceOpen ? 'rotate-180 text-amber-500' : 'text-stone-400'}`} />
                                    {isWorkspaceActive && (
                                        <span className="absolute bottom-[-10px] left-3 right-3 h-[2px] bg-amber-500 rounded-full" />
                                    )}
                                </button>

                                {workspaceOpen && (
                                    <div 
                                        className="absolute top-11 left-0 w-64 p-2 rounded-2xl shadow-xl z-50 backdrop-blur-xl border"
                                        style={{
                                            backgroundColor: 'var(--sb-surface-solid)',
                                            borderColor: 'var(--sb-border)',
                                        }}
                                        role="menu"
                                    >
                                        <div className="px-3 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider" style={{ color: 'var(--sb-muted)' }}>
                                            Content & Notes
                                        </div>
                                        <div className="space-y-1">
                                            {workspaceItems.map((item) => {
                                                const Icon = item.icon;
                                                const active = location.pathname === item.path;
                                                return (
                                                    <Link
                                                        key={item.path}
                                                        to={item.path}
                                                        className="flex items-start gap-3 p-2 rounded-xl transition-all"
                                                        style={{
                                                            backgroundColor: active ? 'var(--sb-control-hover)' : 'transparent',
                                                            color: active ? 'var(--sb-text)' : 'var(--sb-muted)',
                                                        }}
                                                    >
                                                        <div 
                                                            className="p-1.5 rounded-lg shrink-0"
                                                            style={{
                                                                backgroundColor: active ? 'var(--sb-gold-soft)' : 'var(--sb-control)',
                                                                color: active ? 'var(--sb-gold)' : 'var(--sb-muted)',
                                                            }}
                                                        >
                                                            <Icon className="w-4 h-4" />
                                                        </div>
                                                        <div>
                                                            <div className="text-xs font-semibold" style={{ color: 'var(--sb-text)' }}>{item.label}</div>
                                                            <div className="text-xs leading-tight" style={{ color: 'var(--sb-muted)' }}>{item.desc}</div>
                                                        </div>
                                                    </Link>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <Link
                                to="/progress"
                                className="px-3 py-1.5 rounded-xl transition-all relative border border-transparent hover:border-[var(--sb-border)]"
                                style={{
                                    backgroundColor: location.pathname === '/progress' ? 'var(--sb-control-hover)' : 'transparent',
                                    color: location.pathname === '/progress' ? 'var(--sb-text)' : 'var(--sb-muted)',
                                    fontWeight: location.pathname === '/progress' ? 600 : 500,
                                }}
                            >
                                <span>Analytics</span>
                                {location.pathname === '/progress' && (
                                    <span className="absolute bottom-[-10px] left-3 right-3 h-[2px] bg-emerald-500 rounded-full" />
                                )}
                            </Link>
                        </nav>
                    </div>

                    {/* Right Side: Quick Search, Dark/Light Mode, Profile / Auth */}
                    <div className="flex items-center gap-2.5">
                        <button
                            type="button"
                            onClick={() => setMobileOpen(value => !value)}
                            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
                            aria-expanded={mobileOpen}
                            className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-xl border"
                            style={{ borderColor: 'var(--sb-border)', color: 'var(--sb-text)' }}
                        >
                            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                        {/* Theme Toggle Button */}
                        <button
                            onClick={toggleTheme}
                            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                            className="w-8 h-8 rounded-xl flex items-center justify-center border transition-all hover:scale-105"
                            style={{
                                backgroundColor: 'var(--sb-control)',
                                borderColor: 'var(--sb-border)',
                                color: 'var(--sb-text)',
                            }}
                        >
                            {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                        </button>

                        {/* Command Palette Trigger */}
                        <button
                            onClick={() => window.dispatchEvent(new CustomEvent('study-buddy:open-palette'))}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs transition-all hover:border-[var(--sb-border-strong)]"
                            style={{
                                backgroundColor: 'var(--sb-control)',
                                borderColor: 'var(--sb-border)',
                                color: 'var(--sb-muted)',
                            }}
                            title="Quick Search (Ctrl+K)"
                        >
                            <Search className="w-3.5 h-3.5 text-emerald-500" />
                            <span className="hidden sm:inline text-xs">Search</span>
                            <kbd className="hidden sm:inline px-1.5 py-0.5 rounded text-xs font-mono border" style={{ backgroundColor: 'var(--sb-surface-solid)', borderColor: 'var(--sb-border)' }}>⌘K</kbd>
                        </button>

                        {user ? (
                            <div className="flex items-center gap-2">
                                <div 
                                    className="flex items-center gap-2 pl-2.5 py-1 pr-1 border rounded-xl"
                                    style={{
                                        backgroundColor: 'var(--sb-control)',
                                        borderColor: 'var(--sb-border)',
                                    }}
                                >
                                    <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs uppercase">
                                        {typeof user.username === 'string' && user.username ? user.username.slice(0, 2) : 'SB'}
                                    </div>
                                    <span className="text-xs max-w-[90px] truncate hidden sm:inline" style={{ color: 'var(--sb-text)' }}>
                                        {typeof user.username === 'string' ? user.username : (typeof user.email === 'string' ? user.email.split('@')[0] : 'Student')}
                                    </span>
                                </div>

                                <button
                                    onClick={handleLogout}
                                    className="p-2 rounded-xl text-stone-400 hover:text-rose-500 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/30 transition-all"
                                    title="Log out"
                                >
                                    <LogOut className="w-4 h-4" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link
                                    to="/login"
                                    className="text-xs font-medium px-3 py-1.5 rounded-xl border transition-all hover:border-[var(--sb-border-strong)]"
                                    style={{
                                        backgroundColor: 'var(--sb-control)',
                                        borderColor: 'var(--sb-border)',
                                        color: 'var(--sb-text)',
                                    }}
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/signup"
                                    className="text-xs font-bold px-3.5 py-1.5 rounded-xl transition-all shadow-md"
                                    style={{
                                        background: 'var(--sb-cta-bg)',
                                        color: 'var(--sb-cta-text)',
                                        border: '1px solid var(--sb-cta-border)',
                                    }}
                                >
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
                {mobileOpen && (
                    <nav className="lg:hidden grid grid-cols-2 gap-2 pb-4" aria-label="Study navigation">
                        {[
                            { path: '/chat', label: 'AI Tutor' },
                            ...studyTools.map(({ path, label }) => ({ path, label })),
                            ...workspaceItems.map(({ path, label }) => ({ path, label })),
                            { path: '/progress', label: 'Progress' },
                        ].map(item => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setMobileOpen(false)}
                                className="rounded-xl px-3 py-2.5 text-sm font-medium"
                                style={{
                                    backgroundColor: location.pathname === item.path ? 'var(--sb-control-hover)' : 'var(--sb-control)',
                                    color: 'var(--sb-text)',
                                }}
                            >{item.label}</Link>
                        ))}
                    </nav>
                )}
            </div>
        </header>
    );
};

export default Header;
