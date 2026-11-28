import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

/**
 * Cute orbiting StudyBot mascot built from clean Three.js primitives.
 */
export default function Robot({ speed = 1, isPlaying = true, reducedMotion = false }) {
    const orbitRef = useRef(null);
    const angleRef = useRef(0);

    useFrame((_, delta) => {
        if (reducedMotion || !isPlaying || !orbitRef.current) return;
        angleRef.current += Math.min(delta, 0.05) * speed * 0.62;
        const t = angleRef.current;
        const radius = 2.22;
        const x = Math.cos(t) * radius;
        const z = Math.sin(t) * radius;
        const y = Math.sin(t) * radius * Math.sin(0.35);

        orbitRef.current.position.set(x, y, z);
        orbitRef.current.rotation.y = -t + Math.PI / 2;
    });

    return (
        <group ref={orbitRef} position={[2.22, 0, 0]}>
            <Float
                speed={reducedMotion || !isPlaying ? 0 : 2.4}
                rotationIntensity={reducedMotion || !isPlaying ? 0 : 0.3}
                floatIntensity={reducedMotion || !isPlaying ? 0 : 0.45}
            >
                <group scale={0.58}>
                    <mesh>
                        <boxGeometry args={[0.72, 0.58, 0.58]} />
                        <meshStandardMaterial color="#faf8f3" roughness={0.2} metalness={0.12} />
                    </mesh>
                    <mesh position={[0, 0.02, 0.295]}>
                        <boxGeometry args={[0.54, 0.3, 0.04]} />
                        <meshStandardMaterial color="#141210" roughness={0.1} metalness={0.65} />
                    </mesh>
                    <mesh position={[-0.12, 0.03, 0.32]}>
                        <sphereGeometry args={[0.055, 16, 16]} />
                        <meshBasicMaterial color="#00e5ff" />
                    </mesh>
                    <mesh position={[0.12, 0.03, 0.32]}>
                        <sphereGeometry args={[0.055, 16, 16]} />
                        <meshBasicMaterial color="#00e5ff" />
                    </mesh>
                    <mesh position={[-0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                        <cylinderGeometry args={[0.12, 0.12, 0.1, 20]} />
                        <meshStandardMaterial color="#e2c185" roughness={0.22} metalness={0.5} />
                    </mesh>
                    <mesh position={[0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                        <cylinderGeometry args={[0.12, 0.12, 0.1, 20]} />
                        <meshStandardMaterial color="#e2c185" roughness={0.22} metalness={0.5} />
                    </mesh>
                    <mesh position={[0, 0.4, 0]}>
                        <cylinderGeometry args={[0.025, 0.025, 0.24, 12]} />
                        <meshStandardMaterial color="#10b981" />
                    </mesh>
                    <mesh position={[0, 0.54, 0]}>
                        <sphereGeometry args={[0.07, 16, 16]} />
                        <meshBasicMaterial color="#c6ff3d" />
                    </mesh>
                </group>
            </Float>
        </group>
    );
}
