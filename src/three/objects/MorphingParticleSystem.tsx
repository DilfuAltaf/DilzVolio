import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getObjectTrajectory, smoothstep } from '../utils/trajectory';

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

interface MorphingParticleSystemProps {
  progressRef: React.RefObject<number>;
  mouse: React.RefObject<[number, number]>;
}

export function MorphingParticleSystem({ progressRef, mouse }: MorphingParticleSystemProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const smoothedProgress = useRef<number>(0);
  const reducedMotion = useReducedMotion();
  const { viewport } = useThree();

  const isMobile = viewport.width < 7.0;
  const count = 1000;

  // Generate target coordinates for all 5 states
  const { torusPos, spherePos, networkPos, archPos, corePos, colors } = useMemo(() => {
    const tPos = new Float32Array(count * 3);
    const sPos = new Float32Array(count * 3);
    const nPos = new Float32Array(count * 3);
    const aPos = new Float32Array(count * 3);
    const cPos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);

    const emeraldPrimary = new THREE.Color('#00E89A');
    const emeraldGlow = new THREE.Color('#00FFAA');
    const emeraldDeep = new THREE.Color('#00B878');

    // State 1: Torus Targets (Large & Volumetric: R = 4.4, r = 1.45)
    const R = 4.4;
    const r = 1.45;
    for (let i = 0; i < count; i++) {
      const u = (i / count) * Math.PI * 2 * 13;
      const v = (i / count) * Math.PI * 2 * 31;
      tPos[i * 3] = (R + r * Math.cos(v)) * Math.cos(u);
      tPos[i * 3 + 1] = (R + r * Math.cos(v)) * Math.sin(u);
      tPos[i * 3 + 2] = r * Math.sin(v);

      // State 2: Sphere Targets (Fibonacci Lattice: radius 2.6)
      const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = phi * i;
      const sphereR = 2.6;
      sPos[i * 3] = Math.cos(theta) * radius * sphereR;
      sPos[i * 3 + 1] = y * sphereR;
      sPos[i * 3 + 2] = Math.sin(theta) * radius * sphereR;

      // State 3: Digital Network (Broad Horizontal Interconnected Lattice: spans X: -5.0 to +5.0)
      const netX = ((i % 25) - 12) * 0.42;
      const netY = -2.2 + ((Math.floor(i / 25)) % 10) * 0.45;
      const netZ = (Math.sin(i * 0.3) * 1.5) - 0.5;
      nPos[i * 3] = netX;
      nPos[i * 3 + 1] = netY;
      nPos[i * 3 + 2] = netZ;

      // State 4: Digital Architecture (Isometric Nested Cube & Polyhedra Struts)
      const cubeSize = 2.5;
      const seg = i % 12; // 12 edges of a cube
      const t = ((i * 17) % 100) / 100;
      let ax = 0, ay = 0, az = 0;
      if (seg === 0) { ax = -cubeSize + t * cubeSize * 2; ay = -cubeSize; az = -cubeSize; }
      else if (seg === 1) { ax = -cubeSize + t * cubeSize * 2; ay = cubeSize; az = -cubeSize; }
      else if (seg === 2) { ax = -cubeSize + t * cubeSize * 2; ay = -cubeSize; az = cubeSize; }
      else if (seg === 3) { ax = -cubeSize + t * cubeSize * 2; ay = cubeSize; az = cubeSize; }
      else if (seg === 4) { ax = -cubeSize; ay = -cubeSize + t * cubeSize * 2; az = -cubeSize; }
      else if (seg === 5) { ax = cubeSize; ay = -cubeSize + t * cubeSize * 2; az = -cubeSize; }
      else if (seg === 6) { ax = -cubeSize; ay = -cubeSize + t * cubeSize * 2; az = cubeSize; }
      else if (seg === 7) { ax = cubeSize; ay = -cubeSize + t * cubeSize * 2; az = cubeSize; }
      else if (seg === 8) { ax = -cubeSize; ay = -cubeSize; az = -cubeSize + t * cubeSize * 2; }
      else if (seg === 9) { ax = cubeSize; ay = -cubeSize; az = -cubeSize + t * cubeSize * 2; }
      else if (seg === 10) { ax = -cubeSize; ay = cubeSize; az = -cubeSize + t * cubeSize * 2; }
      else { ax = cubeSize; ay = cubeSize; az = -cubeSize + t * cubeSize * 2; }

      if (i % 5 === 0) {
        ax *= 0.65;
        ay = ay * 0.65 + 0.9;
        az *= 0.65;
      }
      aPos[i * 3] = ax;
      aPos[i * 3 + 1] = ay;
      aPos[i * 3 + 2] = az;

      // State 5: Digital Core (Dense Singular Beacon & Accretion Halo)
      if (i < count * 0.6) {
        const cRadius = 0.2 + (pseudoRandom(i * 5 + 1) * 0.8);
        const thetaC = pseudoRandom(i * 5 + 2) * Math.PI * 2;
        const phiC = Math.acos(2 * pseudoRandom(i * 5 + 3) - 1);
        cPos[i * 3] = cRadius * Math.sin(phiC) * Math.cos(thetaC);
        cPos[i * 3 + 1] = cRadius * Math.sin(phiC) * Math.sin(thetaC);
        cPos[i * 3 + 2] = cRadius * Math.cos(phiC);
      } else {
        const haloR = 1.4 + pseudoRandom(i * 5 + 4) * 1.8;
        const haloA = pseudoRandom(i * 5 + 5) * Math.PI * 2;
        cPos[i * 3] = Math.cos(haloA) * haloR;
        cPos[i * 3 + 1] = (pseudoRandom(i * 5 + 6) - 0.5) * 0.3;
        cPos[i * 3 + 2] = Math.sin(haloA) * haloR;
      }

      // Colors
      const c = (i % 3 === 0) ? emeraldGlow : (i % 2 === 0 ? emeraldPrimary : emeraldDeep);
      cols[i * 3] = c.r;
      cols[i * 3 + 1] = c.g;
      cols[i * 3 + 2] = c.b;
    }

    return {
      torusPos: tPos,
      spherePos: sPos,
      networkPos: nPos,
      archPos: aPos,
      corePos: cPos,
      colors: cols
    };
  }, [count]);

  const currentPositions = useMemo(() => new Float32Array(torusPos), [torusPos]);

  useFrame((state) => {
    if (!pointsRef.current) return;

    // Smooth scroll interpolation
    const targetP = progressRef.current ?? 0;
    smoothedProgress.current = THREE.MathUtils.lerp(
      smoothedProgress.current,
      targetP,
      0.08
    );
    const p = Math.max(0, Math.min(1, smoothedProgress.current));

    const positionAttr = pointsRef.current.geometry.attributes.position;
    const posArr = positionAttr.array as Float32Array;

    // Morphing blend calculations between adjacent states
    let fromArr = torusPos;
    let toArr = spherePos;
    let blend = 0;

    if (p < 0.20) {
      fromArr = torusPos;
      toArr = torusPos;
      blend = 0;
    } else if (p < 0.40) {
      fromArr = torusPos;
      toArr = spherePos;
      blend = smoothstep(0.20, 0.40, p);
    } else if (p < 0.60) {
      fromArr = spherePos;
      toArr = networkPos;
      blend = smoothstep(0.40, 0.60, p);
    } else if (p < 0.80) {
      fromArr = networkPos;
      toArr = archPos;
      blend = smoothstep(0.60, 0.80, p);
    } else {
      fromArr = archPos;
      toArr = corePos;
      blend = smoothstep(0.80, 1.00, p);
    }

    const time = state.clock.getElapsedTime();

    // Reorganize all particle positions
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const x1 = fromArr[idx];
      const y1 = fromArr[idx + 1];
      const z1 = fromArr[idx + 2];

      const x2 = toArr[idx];
      const y2 = toArr[idx + 1];
      const z2 = toArr[idx + 2];

      let curX = x1 + (x2 - x1) * blend;
      let curY = y1 + (y2 - y1) * blend;
      let curZ = z1 + (z2 - z1) * blend;

      if (!reducedMotion) {
        const microNoise = Math.sin(time * 1.5 + i * 0.1) * 0.035;
        curX += microNoise;
        curY += microNoise;
      }

      posArr[idx] = curX;
      posArr[idx + 1] = curY;
      posArr[idx + 2] = curZ;
    }
    positionAttr.needsUpdate = true;

    // Synchronized multi-directional trajectory from shared calculator
    const traj = getObjectTrajectory(p, isMobile);
    const mouseX = mouse.current ? mouse.current[0] * 0.25 : 0;
    const mouseY = mouse.current ? mouse.current[1] * 0.2 : 0;

    // Smooth horizontal, vertical, and depth translation
    pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, traj.x + mouseX, 0.05);
    pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, traj.y - mouseY, 0.05);
    pointsRef.current.position.z = THREE.MathUtils.lerp(pointsRef.current.position.z, traj.z, 0.05);

    // Multi-axis diagonal rotation with delta and scroll
    if (!reducedMotion) {
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(pointsRef.current.rotation.x, traj.rotX + time * 0.08, 0.05);
      pointsRef.current.rotation.y = THREE.MathUtils.lerp(pointsRef.current.rotation.y, traj.rotY + time * 0.12, 0.05);
      pointsRef.current.rotation.z = THREE.MathUtils.lerp(pointsRef.current.rotation.z, traj.rotZ + time * 0.05, 0.05);
    } else {
      pointsRef.current.rotation.set(traj.rotX, traj.rotY, traj.rotZ);
    }

    pointsRef.current.scale.set(traj.scale, traj.scale, traj.scale);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[currentPositions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.065}
        vertexColors
        transparent
        opacity={0.88}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
