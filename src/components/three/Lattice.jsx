import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Mode 02 — Kinetic Lattice:
 * 252 (7 x 6 x 6) instanced faceted octahedral prisms catching light
 * in a continuous spatial wave driven by `speed` and `morph`.
 */
export default function Lattice({
    speed = 1.15,
    morph = 0.65,
    isPlaying = true,
    reducedMotion = false,
    theme = 'light',
}) {
    const meshRef = useRef(null);
    const phaseRef = useRef(0);
    const dummy = useMemo(() => new THREE.Object3D(), []);

    const instances = useMemo(() => {
        const list = [];
        const nx = 7;
        const ny = 6;
        const nz = 6;
        let idx = 0;

        for (let ix = 0; ix < nx; ix++) {
            for (let iy = 0; iy < ny; iy++) {
                for (let iz = 0; iz < nz; iz++) {
                    const x = (ix - (nx - 1) * 0.5) * 0.42;
                    const y = (iy - (ny - 1) * 0.5) * 0.42;
                    const z = (iz - (nz - 1) * 0.5) * 0.42;
                    const dist = Math.hypot(x, y, z);
                    const seed = (ix * 13 + iy * 7 + iz * 19) * 0.17 + idx * 0.025;
                    list.push({ x, y, z, dist, seed });
                    idx++;
                }
            }
        }
        return list;
    }, []);

    useFrame((_, delta) => {
        if (!meshRef.current) return;
        if (!reducedMotion && isPlaying) {
            phaseRef.current += Math.min(delta, 0.05) * speed;
        }
        const t = phaseRef.current;

        for (let i = 0; i < instances.length; i++) {
            const item = instances[i];
            const wave = Math.sin(item.dist * 3.1 - t * 2.0 + item.seed * 0.35);
            const scale = THREE.MathUtils.lerp(0.06, 0.15, 0.5 + 0.5 * wave) * (0.72 + 0.44 * morph);
            const expand = 1 + wave * 0.14 * morph;

            dummy.position.set(item.x * expand, item.y * expand, item.z * expand);
            dummy.rotation.set(t * 0.65 + wave, t * 0.95 + item.seed, 0);
            dummy.scale.setScalar(scale);
            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);
        }
        meshRef.current.instanceMatrix.needsUpdate = true;

        if (!reducedMotion && isPlaying) {
            meshRef.current.rotation.y += Math.min(delta, 0.05) * speed * 0.16;
        }
    });

    const isLight = theme === 'light';

    return (
        <instancedMesh ref={meshRef} args={[null, null, instances.length]}>
            <octahedronGeometry args={[1, 0]} />
            <meshPhysicalMaterial
                color={isLight ? '#221f1c' : '#e2c185'}
                emissive={isLight ? '#8c6221' : '#006d84'}
                emissiveIntensity={isLight ? 0.15 : 0.24}
                metalness={0.78}
                roughness={0.18}
                clearcoat={0.9}
            />
        </instancedMesh>
    );
}
