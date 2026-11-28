import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Fibonacci spherical shell particle halo (2500 pts desktop, 800 pts mobile).
 * Adapts palette cleanly for Light (bronze/teal/emerald) and Dark (gold/cyan/pink).
 */
export default function Particles({
    count = 2500,
    speed = 1,
    isPlaying = true,
    reducedMotion = false,
    theme = 'light',
}) {
    const pointsRef = useRef(null);

    const { positions, colors } = useMemo(() => {
        const pos = new Float32Array(count * 3);
        const col = new Float32Array(count * 3);
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));

        const c1 = new THREE.Color(theme === 'light' ? '#6366f1' : '#818cf8');
        const c2 = new THREE.Color(theme === 'light' ? '#0284c7' : '#38bdf8');
        const c3 = new THREE.Color(theme === 'light' ? '#10b981' : '#34d399');

        for (let i = 0; i < count; i++) {
            const t = (i + 0.5) / count;
            const y = 1 - 2 * t;
            const rHoriz = Math.sqrt(Math.max(0, 1 - y * y));
            const theta = goldenAngle * i;
            const radius = 2.02 + ((i % 7) - 3) * 0.12;

            pos[i * 3] = Math.cos(theta) * rHoriz * radius;
            pos[i * 3 + 1] = y * radius;
            pos[i * 3 + 2] = Math.sin(theta) * rHoriz * radius;

            const pick = i % 9;
            const c = pick === 0 ? c3 : pick % 2 === 0 ? c2 : c1;
            col[i * 3] = c.r;
            col[i * 3 + 1] = c.g;
            col[i * 3 + 2] = c.b;
        }

        return { positions: pos, colors: col };
    }, [count, theme]);

    useFrame((_, delta) => {
        if (reducedMotion || !isPlaying || !pointsRef.current) return;
        const dt = Math.min(delta, 0.05) * speed;
        pointsRef.current.rotation.y += dt * 0.07;
        pointsRef.current.rotation.x += dt * 0.025;
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-color"
                    count={count}
                    array={colors}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={theme === 'light' ? 0.04 : 0.038}
                vertexColors
                transparent
                opacity={theme === 'light' ? 0.8 : 0.9}
                sizeAttenuation
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
}
