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
                    color={isLight ? '#008ca8' : '#00e5ff'}
                    emissive={isLight ? '#007088' : '#00b4cc'}
                    emissiveIntensity={isLight ? 0.95 : 1.4}
                    roughness={0.1}
                    metalness={0.8}
                    wireframe={false}
                />
            </mesh>

            {/* Hyper-glossy physical translucent outer shell */}
            <mesh ref={coreRef}>
                <sphereGeometry args={[1.24, 64, 64]} />
                <meshPhysicalMaterial
                    color={isLight ? '#faf8f3' : '#14121a'}
                    emissive={isLight ? '#008ca8' : '#e2c185'}
                    emissiveIntensity={isLight ? 0.18 : 0.32}
                    roughness={isLight ? 0.04 : 0.08}
                    metalness={isLight ? 0.05 : 0.25}
                    clearcoat={1.0}
                    clearcoatRoughness={0.03}
                    transmission={isLight ? 0.88 : 0.72}
                    thickness={2.4}
                    ior={1.52}
                    attenuationColor={isLight ? '#008ca8' : '#ff2e7e'}
                    attenuationDistance={1.4}
                    transparent
                    opacity={0.96}
                />
            </mesh>

            {/* Sacred Geometry wireframe cage */}
            <mesh ref={wireRef}>
                <icosahedronGeometry args={[1, 1]} />
                <meshStandardMaterial
                    color={isLight ? '#8c6221' : '#00e5ff'}
                    emissive={isLight ? '#8c6221' : '#00e5ff'}
                    emissiveIntensity={isLight ? 0.2 : 0.4}
                    wireframe
                    transparent
                    opacity={isLight ? 0.45 : 0.55}
                />
            </mesh>

            {/* Primary glowing orbit ring */}
            <mesh ref={outerRingRef} rotation={[Math.PI / 2 - 0.38, 0.22, 0]}>
                <torusGeometry args={[2.28, 0.024, 24, 160]} />
                <meshStandardMaterial
                    color={isLight ? '#059669' : '#c6ff3d'}
                    emissive={isLight ? '#059669' : '#c6ff3d'}
                    emissiveIntensity={isLight ? 0.85 : 1.3}
                    roughness={0.2}
                    metalness={0.6}
                />
            </mesh>

            {/* Counter-tilted secondary luxury bronze/cyan ring */}
            <mesh ref={innerRingRef} rotation={[Math.PI / 2 + 0.32, -0.35, 0]}>
                <torusGeometry args={[2.58, 0.012, 16, 140]} />
                <meshStandardMaterial
                    color={isLight ? '#8c6221' : '#ff2e7e'}
                    emissive={isLight ? '#8c6221' : '#ff2e7e'}
                    emissiveIntensity={isLight ? 0.4 : 0.7}
                    transparent
                    opacity={0.8}
                />
            </mesh>
        </group>
    );
}
