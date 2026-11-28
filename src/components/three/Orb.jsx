import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

/**
 * Mode 01 — Neural Core:
 * Glossy physical sphere + counter-rotating wireframe icosahedron + tilted orbit ring.
 * Responds to live `speed`, `morph`, `isPlaying`, and `theme`.
 */
export default function Orb({
    speed = 1,
    morph = 0.55,
    isPlaying = true,
    reducedMotion = false,
    theme = 'light',
}) {
    const coreRef = useRef(null);
    const wireRef = useRef(null);
    const phaseRef = useRef(0);

    useFrame((_, delta) => {
        if (reducedMotion || !isPlaying) return;
        const dt = Math.min(delta, 0.05) * speed;
        phaseRef.current += dt;

        if (coreRef.current) {
            coreRef.current.rotation.y += dt * 0.28;
            coreRef.current.rotation.x += dt * 0.12;
            const pulse = 1 + Math.sin(phaseRef.current * 2.1) * 0.055 * morph;
            coreRef.current.scale.set(pulse, 1 / Math.sqrt(pulse), pulse);
        }
        if (wireRef.current) {
            wireRef.current.rotation.y -= dt * 0.2;
            wireRef.current.rotation.z -= dt * 0.14;
            const wireScale = 1 + morph * 0.12;
            wireRef.current.scale.setScalar(wireScale);
        }
    });

    const isLight = theme === 'light';

    return (
        <group>
            {/* Glossy physical core */}
            <mesh ref={coreRef}>
                <sphereGeometry args={[1.12, 64, 64]} />
                <meshPhysicalMaterial
                    color={isLight ? '#18181b' : '#d4b06f'}
                    emissive={isLight ? '#006d84' : '#6b4c14'}
                    emissiveIntensity={isLight ? 0.22 : 0.35}
                    roughness={0.14}
                    metalness={0.35}
                    clearcoat={1}
                    clearcoatRoughness={0.08}
                    transmission={isLight ? 0.12 : 0.28}
                    thickness={1.2}
                    ior={1.45}
                />
            </mesh>

            {/* Inner luminous core */}
            <mesh>
                <sphereGeometry args={[0.78, 32, 32]} />
                <meshBasicMaterial
                    color={isLight ? '#008ca8' : '#00e5ff'}
                    transparent
                    opacity={isLight ? 0.22 : 0.28}
                />
            </mesh>

            {/* Counter-rotating wireframe icosahedron */}
            <mesh ref={wireRef}>
                <icosahedronGeometry args={[1.58, 1]} />
                <meshBasicMaterial
                    color={isLight ? '#8c6221' : '#00e5ff'}
                    wireframe
                    transparent
                    opacity={isLight ? 0.36 : 0.42}
                />
            </mesh>

            {/* Tilted orbit ring (~20 degrees) */}
            <mesh rotation={[Math.PI / 2 - 0.35, 0.18, 0]}>
                <torusGeometry args={[2.22, 0.018, 16, 120]} />
                <meshBasicMaterial
                    color={isLight ? '#059669' : '#c6ff3d'}
                    transparent
                    opacity={0.85}
                />
            </mesh>

            {/* Secondary orbital accent */}
            <mesh rotation={[Math.PI / 2 + 0.24, -0.26, 0]}>
                <torusGeometry args={[2.5, 0.01, 12, 100]} />
                <meshBasicMaterial
                    color={isLight ? '#008ca8' : '#e2c185'}
                    transparent
                    opacity={0.35}
                />
            </mesh>
        </group>
    );
}
