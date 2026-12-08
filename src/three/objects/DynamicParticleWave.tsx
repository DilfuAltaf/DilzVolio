import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface DynamicParticleWaveProps {
  progressRef: React.RefObject<number>;
}

export function DynamicParticleWave({ progressRef }: DynamicParticleWaveProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const reducedMotion = useReducedMotion();

  // Wide particle grid spanning the lower third of the viewport
  const rows = 50;
  const cols = 50;
  const count = rows * cols;

  const { positions, originalY, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const origY = new Float32Array(count);
    const colsArr = new Float32Array(count * 3);

    const primaryColor = new THREE.Color('#00E89A');
    const deepColor = new THREE.Color('#003D26');
    const glowColor = new THREE.Color('#00FFAA');

    const spacingX = 0.55;
    const spacingZ = 0.45;

    let index = 0;
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const x = (i - rows / 2) * spacingX;
        const z = (j - cols / 2) * spacingZ - 2.5;
        const y = -3.2;

        pos[index * 3] = x;
        pos[index * 3 + 1] = y;
        pos[index * 3 + 2] = z;

        origY[index] = y;

        const distFromCenter = Math.sqrt(x * x + z * z) / 14;
        const c = distFromCenter < 0.35 ? glowColor : (distFromCenter < 0.75 ? primaryColor : deepColor);
        colsArr[index * 3] = c.r;
        colsArr[index * 3 + 1] = c.g;
        colsArr[index * 3 + 2] = c.b;

        index++;
      }
    }
    return { positions: pos, originalY: origY, colors: colsArr };
  }, [rows, cols, count]);

  useFrame((state) => {
    if (!pointsRef.current || reducedMotion) return;

    const p = Math.max(0, Math.min(1, progressRef.current ?? 0));
    const time = state.clock.getElapsedTime();
    const positionAttr = pointsRef.current.geometry.attributes.position;
    const array = positionAttr.array as Float32Array;

    // Amplitude dampens as we reach Contact (State 5: minimal and serene)
    const waveAmplitude = THREE.MathUtils.lerp(0.35, 0.08, p);
    const speed = THREE.MathUtils.lerp(1.2, 0.4, p);

    for (let i = 0; i < count; i++) {
      const x = array[i * 3];
      const z = array[i * 3 + 2];

      const wave1 = Math.sin(x * 0.35 + time * speed) * waveAmplitude;
      const wave2 = Math.cos(z * 0.4 + time * speed * 0.8) * (waveAmplitude * 0.8);

      array[i * 3 + 1] = originalY[i] + wave1 + wave2;
    }

    positionAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.042}
        vertexColors
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
