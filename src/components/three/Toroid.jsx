import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

/**
 * Mode 03 — Solar Toroid:
 * Parametric twisted ribbon knot with champagne-gold / cyan specular sheen.
 */
export default function Toroid({
    speed = 0.9,
    morph = 0.52,
    isPlaying = true,
    reducedMotion = false,
    theme = 'light',
}) {
    const knotRef = useRef(null);
    const haloRef = useRef(null);
    const phaseRef = useRef(0);

    useFrame((_, delta) => {
        if (reducedMotion || !isPlaying) return;
        const dt = Math.min(delta, 0.05) * speed;
        phaseRef.current += dt;

        if (knotRef.current) {
            knotRef.current.rotation.y += dt * 0.34;
            knotRef.current.rotation.x += dt * 0.18;
            const scale = 1 + Math.sin(phaseRef.current * 2.2) * 0.06 * morph;
            knotRef.current.scale.setScalar(scale);
        }
        if (haloRef.current) {
            haloRef.current.rotation.z -= dt * 0.25;
        }
    });

    const isLight = theme === 'light';

    return (
        <group>
            <mesh ref={knotRef}>
                <torusKnotGeometry args={[1.05, 0.28 + morph * 0.09, 180, 28, 2, 3]} />
                <meshPhysicalMaterial
                    color={isLight ? '#8c6221' : '#e2c185'}
                    emissive={isLight ? '#005e73' : '#0b3b49'}
                    emissiveIntensity={0.28}
                    metalness={0.82}
                    roughness={0.16}
                    clearcoat={1}
                    clearcoatRoughness={0.08}
                />
            </mesh>

            <mesh ref={haloRef} rotation={[Math.PI / 3, 0.2, 0]}>
                <torusGeometry args={[2.15, 0.015, 16, 120]} />
                <meshBasicMaterial
                    color={isLight ? '#008ca8' : '#00e5ff'}
                    transparent
                    opacity={0.55}
                />
            </mesh>
        </group>
    );
}
