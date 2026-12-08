import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function ParticleWave() {
  const pointsRef = useRef<THREE.Points>(null);
  const reducedMotion = useReducedMotion();

  // Wide particle grid spanning the lower third of the viewport
  const rows = 55;
  const cols = 55;
  const count = rows * cols;

  const { positions, originalY, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const origY = new Float32Array(count);
    const colsArr = new Float32Array(count * 3);

    const primaryColor = new THREE.Color('#00E89A');
    const deepColor = new THREE.Color('#004D33');
    const glowColor = new THREE.Color('#00FFAA');

    const spacingX = 0.55;
    const spacingZ = 0.45;

    let index = 0;
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const x = (i - rows / 2) * spacingX;
        const z = (j - cols / 2) * spacingZ - 2;
        const y = -3.1;

        pos[index * 3] = x;
        pos[index * 3 + 1] = y;
        pos[index * 3 + 2] = z;

        origY[index] = y;

        // Gradient color: brighter toward center, softer toward edges
        const distFromCenter = Math.sqrt(x * x + z * z) / 15;
        const c = distFromCenter < 0.4 ? glowColor : (distFromCenter < 0.8 ? primaryColor : deepColor);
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

    const time = state.clock.getElapsedTime();
    const positionAttr = pointsRef.current.geometry.attributes.position;
    const array = positionAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const x = array[i * 3];
      const z = array[i * 3 + 2];

      // Smooth flowing cyber tide wave equation
      const wave1 = Math.sin(x * 0.35 + time * 1.1) * 0.3;
      const wave2 = Math.cos(z * 0.4 + time * 0.8) * 0.25;
      const ripple = Math.sin((x + z) * 0.2 + time * 0.5) * 0.15;

      array[i * 3 + 1] = originalY[i] + wave1 + wave2 + ripple;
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
        size={0.045}
        vertexColors
        transparent
        opacity={0.55}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
