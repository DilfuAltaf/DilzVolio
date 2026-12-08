import { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { BlendedWireframes } from '../objects/BlendedWireframes';
import { SceneFallback } from './SceneFallback';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getCameraTrajectory } from '../utils/trajectory';

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

interface ScrollCameraRigProps {
  progressRef: React.RefObject<number>;
  mouse: React.RefObject<[number, number]>;
}

function ScrollCameraRig({ progressRef, mouse }: ScrollCameraRigProps) {
  const reducedMotion = useReducedMotion();
  const currentLookAt = useRef<THREE.Vector3>(new THREE.Vector3(0.5, 0, 0));
  const { viewport } = useThree();
  const isMobile = viewport.width < 7.0;

  useFrame((state) => {
    const p = Math.max(0, Math.min(1, progressRef.current ?? 0));
    const cam = getCameraTrajectory(p, isMobile);

    let targetX = cam.posX;
    let targetY = cam.posY;
    let targetZ = cam.posZ;

    // Subtle restrained mouse parallax
    if (!reducedMotion && mouse.current) {
      targetX += mouse.current[0] * 0.15;
      targetY += mouse.current[1] * 0.1;
    }

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.04);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.04);

    currentLookAt.current.x = THREE.MathUtils.lerp(currentLookAt.current.x, cam.lookX, 0.04);
    currentLookAt.current.y = THREE.MathUtils.lerp(currentLookAt.current.y, cam.lookY, 0.04);
    currentLookAt.current.z = THREE.MathUtils.lerp(currentLookAt.current.z, cam.lookZ, 0.04);
    state.camera.lookAt(currentLookAt.current);
  });

  return null;
}

interface PersistentCanvasProps {
  progressRef: React.RefObject<number>;
  paused?: boolean;
}

export function PersistentCanvas({ progressRef, paused = false }: PersistentCanvasProps) {
  const [hasWebGL] = useState<boolean>(() => isWebGLAvailable());
  const mouse = useRef<[number, number]>([0, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth) * 2 - 1;
      const y = -(e.clientY / innerHeight) * 2 + 1;
      mouse.current = [x, y];
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (!hasWebGL) {
    return (
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
        <SceneFallback />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
      <Suspense fallback={<div className="absolute inset-0 w-full h-full"><SceneFallback /></div>}>
        <Canvas
          frameloop={paused ? 'demand' : 'always'}
          camera={{ position: [0.3, 0.0, 8.2], fov: 45 }}
          dpr={[1, Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 1.25)]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            stencil: false,
            depth: true,
          }}
          className="w-full h-full"
        >
          {/* Depth fog matching deep background */}
          <fog attach="fog" args={['#070707', 8, 28]} />

          {/* Dramatic Studio Lighting */}
          <ambientLight intensity={0.9} color="#0f0e0d" />
          <directionalLight position={[6, 9, 5]} intensity={3.4} color="#fff6eb" />
          <pointLight position={[-6, -4, -4]} intensity={2.2} color="#c89b65" />
          <pointLight position={[2, 3, 5]} intensity={0.8} color="#94a3b8" />

          {/* Camera Rig Orbiting & Tracking the Object's Spatial Path */}
          <ScrollCameraRig progressRef={progressRef} mouse={mouse} />

          {/* A Single, Distinctive Metallic Sculpture */}
          <BlendedWireframes progressRef={progressRef} mouse={mouse} />
        </Canvas>
      </Suspense>
    </div>
  );
}
