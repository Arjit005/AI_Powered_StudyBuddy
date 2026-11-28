import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import Orb from './Orb';
import Lattice from './Lattice';
import Toroid from './Toroid';
import Particles from './Particles';
import Robot from './Robot';

function InteractiveRig({
    mouseRef,
    isMobile,
    reducedMotion,
    mode,
    speed,
    morph,
    isPlaying,
    theme,
}) {
    const groupRef = useRef(null);
    const maxTilt = 0.18;

    useFrame((_, delta) => {
        if (!groupRef.current) return;
        const dt = Math.min(delta, 0.05);
        const targetX = isMobile || reducedMotion ? 0 : -mouseRef.current.y * maxTilt;
        const targetY = isMobile || reducedMotion ? 0 : mouseRef.current.x * maxTilt;

        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, dt * 4);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, dt * 4);
    });

    return (
        <group ref={groupRef}>
            {mode === 'core' && (
                <>
                    <Orb speed={speed} morph={morph} isPlaying={isPlaying} reducedMotion={reducedMotion} theme={theme} />
                    <Robot speed={speed} isPlaying={isPlaying} reducedMotion={reducedMotion} />
                </>
            )}
            {mode === 'lattice' && (
                <Lattice speed={speed} morph={morph} isPlaying={isPlaying} reducedMotion={reducedMotion} theme={theme} />
            )}
            {mode === 'toroid' && (
                <Toroid speed={speed} morph={morph} isPlaying={isPlaying} reducedMotion={reducedMotion} theme={theme} />
            )}
            <Particles
                count={isMobile ? 800 : 2500}
                speed={speed}
                isPlaying={isPlaying}
                reducedMotion={reducedMotion}
                theme={theme}
            />
        </group>
    );
}

function CameraController({ resetSignal }) {
    const controlsRef = useRef(null);
    const { camera, invalidate } = useThree();

    useEffect(() => {
        if (resetSignal === 0) return;
        camera.position.set(0, 0.25, 6.2);
        if (controlsRef.current) {
            controlsRef.current.target.set(0, 0, 0);
            controlsRef.current.update();
        }
        invalidate();
    }, [resetSignal, camera, invalidate]);

    return (
        <OrbitControls
            ref={controlsRef}
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
            rotateSpeed={0.7}
            onChange={() => invalidate()}
        />
    );
}

/**
 * Interactive 3-Mode React Three Fiber Stage.
 * - Camera: FOV 42 at [0, 0.25, 6.2] with drag-to-orbit + reset support.
 * - Lighting: Studio softbox key + champagne/emerald/cyan rim lights adapted for Light & Dark themes.
 * - Performance: DPR capped at [1, 2], pauses frameloop when off-screen, paused, or reducedMotion.
 */
export default function Scene({
    mouseRef,
    isMobile,
    reducedMotion,
    isVisible = true,
    mode = 'core',
    speed = 1,
    morph = 0.55,
    isPlaying = true,
    theme = 'light',
    resetSignal = 0,
}) {
    const isLight = theme === 'light';

    return (
        <Canvas
            dpr={[1, 2]}
            frameloop={isVisible && !reducedMotion && isPlaying ? 'always' : 'demand'}
            camera={{ position: [0, 0.25, 6.2], fov: 42, near: 0.1, far: 50 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            style={{ width: '100%', height: '100%', cursor: 'grab' }}
        >
            <ambientLight intensity={isLight ? 1.4 : 0.9} />
            <directionalLight position={[6, 8, 6]} intensity={isLight ? 3.4 : 2.8} color="#fffcf5" castShadow />
            <directionalLight position={[-6, -4, -4]} intensity={isLight ? 1.2 : 1.6} color={isLight ? '#008ca8' : '#00e5ff'} />
            <pointLight position={[-4, -3, 3]} intensity={isLight ? 3.6 : 3.2} color={isLight ? '#8c6221' : '#e2c185'} distance={16} />
            <pointLight position={[4, 2, -2]} intensity={isLight ? 3.2 : 3.0} color={isLight ? '#008ca8' : '#00e5ff'} distance={16} />
            <pointLight position={[0, 5, -3]} intensity={isLight ? 2.4 : 2.2} color={isLight ? '#059669' : '#c6ff3d'} distance={14} />

            <InteractiveRig
                mouseRef={mouseRef}
                isMobile={isMobile}
                reducedMotion={reducedMotion}
                mode={mode}
                speed={speed}
                morph={morph}
                isPlaying={isPlaying}
                theme={theme}
            />
            <CameraController resetSignal={resetSignal} />
        </Canvas>
    );
}
