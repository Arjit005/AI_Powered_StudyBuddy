import React, { useState } from 'react';
import { SlidersHorizontal, Play, Pause, RotateCcw } from 'lucide-react';

const STAGE_MODES = [
    { id: 'core', num: '01', label: 'Study Sphere' },
    { id: 'lattice', num: '02', label: 'Memory Grid' },
    { id: 'toroid', num: '03', label: 'Flow Loop' },
];

/**
 * Floating glass pill dock for switching 3D modes and opening the live Tune popover.
 */
export default function StageDock({
    mode,
    onModeChange,
    speed,
    onSpeedChange,
    morph,
    onMorphChange,
    isPlaying,
    onTogglePlay,
    onResetView,
}) {
    const [tuneOpen, setTuneOpen] = useState(false);

    return (
        <div className="relative flex flex-col items-center gap-3 w-full">
            {/* Tune Popover */}
            {tuneOpen && (
                <div
                    className="w-full max-w-[400px] rounded-2xl border p-4 space-y-4 backdrop-blur-xl transition-all"
                    style={{
                        backgroundColor: 'var(--sb-surface-solid)',
                        borderColor: 'var(--sb-border-strong)',
                        boxShadow: 'var(--sb-highlight), var(--sb-shadow)',
                    }}
                >
                    <div className="grid grid-cols-2 gap-4">
                        <label className="flex flex-col gap-2">
                            <span className="flex items-center justify-between text-xs font-medium" style={{ color: 'var(--sb-text-secondary)' }}>
                                <span>Flow Speed</span>
                                <span className="font-mono text-[11px]" style={{ color: 'var(--sb-gold)' }}>
                                    {speed.toFixed(1)}×
                                </span>
                            </span>
                            <input
                                type="range"
                                min="0"
                                max="2.5"
                                step="0.05"
                                value={speed}
                                onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
                                className="sb-range"
                            />
                        </label>

                        <label className="flex flex-col gap-2">
                            <span className="flex items-center justify-between text-xs font-medium" style={{ color: 'var(--sb-text-secondary)' }}>
                                <span>Wave Depth</span>
                                <span className="font-mono text-[11px]" style={{ color: 'var(--sb-gold)' }}>
                                    {Math.round(morph * 100)}%
                                </span>
                            </span>
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.01"
                                value={morph}
                                onChange={(e) => onMorphChange(parseFloat(e.target.value))}
                                className="sb-range"
                            />
                        </label>
                    </div>

                    <div
                        className="flex items-center justify-between gap-2 pt-3 border-t"
                        style={{ borderColor: 'var(--sb-border)' }}
                    >
                        <button
                            type="button"
                            onClick={onTogglePlay}
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer"
                            style={{
                                backgroundColor: 'var(--sb-control)',
                                borderColor: 'var(--sb-border)',
                                color: 'var(--sb-text)',
                            }}
                        >
                            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                            <span>{isPlaying ? 'Pause' : 'Play'}</span>
                        </button>

                        <button
                            type="button"
                            onClick={onResetView}
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer"
                            style={{
                                backgroundColor: 'var(--sb-control)',
                                borderColor: 'var(--sb-border)',
                                color: 'var(--sb-text)',
                            }}
                        >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Reset View</span>
                        </button>
                    </div>
                </div>
            )}

            {/* Main Pill Bar */}
            <div
                className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full border backdrop-blur-xl max-w-full"
                style={{
                    backgroundColor: 'var(--sb-surface)',
                    borderColor: 'var(--sb-border)',
                    boxShadow: 'var(--sb-highlight), var(--sb-shadow)',
                }}
            >
                <div role="radiogroup" aria-label="3D Study Stage" className="flex items-center gap-1">
                    {STAGE_MODES.map((m) => {
                        const active = mode === m.id;
                        return (
                            <button
                                key={m.id}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                onClick={() => onModeChange(m.id)}
                                className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer"
                                style={{
                                    backgroundColor: active ? 'var(--sb-gold-soft)' : 'transparent',
                                    borderColor: active ? 'var(--sb-gold-border)' : 'transparent',
                                    color: active ? 'var(--sb-text)' : 'var(--sb-text-secondary)',
                                }}
                            >
                                <span className="font-mono text-[11px]" style={{ color: 'var(--sb-gold)' }}>
                                    {m.num}
                                </span>
                                <span className="hidden sm:inline">{m.label}</span>
                            </button>
                        );
                    })}
                </div>

                <span className="w-px h-5 mx-0.5" style={{ backgroundColor: 'var(--sb-border)' }} aria-hidden="true" />

                <button
                    type="button"
                    aria-expanded={tuneOpen}
                    onClick={() => setTuneOpen((o) => !o)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer"
                    style={{
                        backgroundColor: tuneOpen ? 'var(--sb-gold-soft)' : 'var(--sb-control)',
                        borderColor: tuneOpen ? 'var(--sb-gold-border)' : 'transparent',
                        color: tuneOpen ? 'var(--sb-gold)' : 'var(--sb-text)',
                    }}
                >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Tune</span>
                </button>
            </div>
        </div>
    );
}
