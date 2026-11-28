import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Mode 01 — Neural Core:
 * Ultra-high-end physical glass orb with iridescent transmission, chromatic refraction,
 * dynamic pulsing internal energy lattice, and dual tilted orbital light rings.
 */
export default function Orb({
    speed = 1,
    morph = 0.55,
    isPlaying = true,
    reducedMotion = false,
    theme = 'light',
}) {
    const coreRef = useRef(null);
    const innerGemRef = useRef(null);
    const wireRef = useRef(null);
    const outerRingRef = useRef(null);
    const innerRingRef = useRef(null);
    const phaseRef = useRef(0);

    useFrame((_, delta) => {
        if (reducedMotion || !isPlaying) return;
        const dt = Math.min(delta, 0.05) * speed;
        phaseRef.current += dt;

        if (coreRef.current) {
            coreRef.current.rotation.y += dt * 0.24;
            coreRef.current.rotation.x += dt * 0.12;
            const pulse = 1 + Math.sin(phaseRef.current * 2.2) * 0.045 * morph;
            coreRef.current.scale.set(pulse, pulse * 1.02, pulse);
        }
        if (innerGemRef.current) {
            innerGemRef.current.rotation.y -= dt * 0.42;
            innerGemRef.current.rotation.z += dt * 0.28;
            const innerPulse = 1 + Math.cos(phaseRef.current * 3.1) * 0.08 * morph;
            innerGemRef.current.scale.setScalar(innerPulse);
        }
        if (wireRef.current) {
            wireRef.current.rotation.y -= dt * 0.18;
            wireRef.current.rotation.z -= dt * 0.12;
            const wireScale = 1.62 + Math.sin(phaseRef.current * 1.6) * 0.06 * morph;
            wireRef.current.scale.setScalar(wireScale);
        }
        if (outerRingRef.current) {
            outerRingRef.current.rotation.z += dt * 0.22;
        }
        if (innerRingRef.current) {
            innerRingRef.current.rotation.z -= dt * 0.3;
        }
    });

    const isLight = theme === 'light';

    return (
        <group>
            {/* Ultra-luminous internal prism nucleus */}
            <mesh ref={innerGemRef}>
                <octahedronGeometry args={[0.72, 2]} />
                <meshStandardMaterial
                    color={isLight ? '#4f46e5' : '#818cf8'}
                    emissive={isLight ? '#4338ca' : '#6366f1'}
                    emissiveIntensity={isLight ? 1.1 : 1.5}
                    roughness={0.1}
                    metalness={0.8}
                    wireframe={false}
                />
            </mesh>

            {/* Hyper-glossy physical translucent outer shell */}
            <mesh ref={coreRef}>
                <sphereGeometry args={[1.24, 64, 64]} />
                <meshPhysicalMaterial
                    color={isLight ? '#ffffff' : '#0f172a'}
                    emissive={isLight ? '#6366f1' : '#38bdf8'}
                    emissiveIntensity={isLight ? 0.2 : 0.35}
                    roughness={isLight ? 0.05 : 0.08}
                    metalness={isLight ? 0.05 : 0.25}
                    clearcoat={1.0}
                    clearcoatRoughness={0.03}
                    transmission={isLight ? 0.9 : 0.75}
                    thickness={2.4}
                    ior={1.52}
                    attenuationColor={isLight ? '#38bdf8' : '#818cf8'}
                    attenuationDistance={1.4}
                    transparent
                    opacity={0.96}
                />
            </mesh>

            {/* Sacred Geometry wireframe cage */}
            <mesh ref={wireRef}>
                <icosahedronGeometry args={[1, 1]} />
                <meshStandardMaterial
                    color={isLight ? '#6366f1' : '#38bdf8'}
                    emissive={isLight ? '#6366f1' : '#38bdf8'}
                    emissiveIntensity={isLight ? 0.35 : 0.55}
                    wireframe
                    transparent
                    opacity={isLight ? 0.5 : 0.65}
                />
            </mesh>

            {/* Primary glowing orbit ring */}
            <mesh ref={outerRingRef} rotation={[Math.PI / 2 - 0.38, 0.22, 0]}>
                <torusGeometry args={[2.28, 0.024, 24, 160]} />
                <meshStandardMaterial
                    color={isLight ? '#10b981' : '#34d399'}
                    emissive={isLight ? '#10b981' : '#34d399'}
                    emissiveIntensity={isLight ? 0.95 : 1.4}
                    roughness={0.2}
                    metalness={0.6}
                />
            </mesh>

            {/* Counter-tilted secondary luxury indigo/cyan ring */}
            <mesh ref={innerRingRef} rotation={[Math.PI / 2 + 0.32, -0.35, 0]}>
                <torusGeometry args={[2.58, 0.012, 16, 140]} />
                <meshStandardMaterial
                    color={isLight ? '#6366f1' : '#818cf8'}
                    emissive={isLight ? '#6366f1' : '#818cf8'}
                    emissiveIntensity={isLight ? 0.6 : 0.9}
                    transparent
                    opacity={0.85}
                />
            </mesh>
        </group>
    );
}
