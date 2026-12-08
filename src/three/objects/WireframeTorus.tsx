import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface WireframeTorusProps {
  mouse: { current: [number, number] };
}

export function WireframeTorus({ mouse }: WireframeTorusProps) {
  const groupRef = useRef<THREE.Group>(null);
  const solidTorusRef = useRef<THREE.Mesh>(null);
  const wireTorusRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const reducedMotion = useReducedMotion();
  const { viewport } = useThree();

  const isMobile = viewport.width < 7.0;

  // Procedural node points on the torus surface
  const { nodePositions, nodeColors } = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const primaryColor = new THREE.Color('#00E89A');
    const glowColor = new THREE.Color('#00FFAA');

    const R = 3.8; // Major radius of torus
    const r = 1.25; // Tube radius of torus

    for (let i = 0; i < count; i++) {
      // Golden angle distribution for uniform organic coverage
      const u = (i / count) * Math.PI * 2 * 7;
      const v = (i / count) * Math.PI * 2 * 19;

      const x = (R + r * Math.cos(v)) * Math.cos(u);
      const y = (R + r * Math.cos(v)) * Math.sin(u);
      const z = r * Math.sin(v);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const c = i % 3 === 0 ? glowColor : primaryColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    return { nodePositions: positions, nodeColors: colors };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const basePosX = isMobile ? 0 : 1.2;
    const basePosY = isMobile ? -0.4 : -0.2;
    const baseScale = isMobile ? Math.min(viewport.width / 9.0, 0.7) : 1.0;

    if (!reducedMotion) {
      // Continuous slow, majestic rotation
      groupRef.current.rotation.x += delta * 0.12;
      groupRef.current.rotation.y += delta * 0.18;
      groupRef.current.rotation.z += delta * 0.08;

      // Subtle mouse-responsive parallax (gentle damping)
      const targetX = mouse.current[1] * (isMobile ? 0.15 : 0.25);
      const targetY = mouse.current[0] * (isMobile ? 0.15 : 0.25);

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, basePosX + targetY, 0.04);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, basePosY - targetX, 0.04);

      // Subtle breath pulsing on torus
      const time = state.clock.getElapsedTime();
      const pulse = 1 + Math.sin(time * 0.8) * 0.02;
      const finalScale = baseScale * pulse;
      groupRef.current.scale.set(finalScale, finalScale, finalScale);
    } else {
      groupRef.current.position.set(basePosX, basePosY, -0.8);
      groupRef.current.scale.set(baseScale, baseScale, baseScale);
    }
  });

  return (
    <group ref={groupRef} position={[1.2, -0.2, -0.8]} rotation={[0.65, 0.35, 0.15]}>
      {/* Semi-transparent volumetric solid body to establish 3D mass, curvature, and occlusion */}
      <mesh ref={solidTorusRef}>
        <torusGeometry args={[3.8, 1.25, 36, 90]} />
        <meshPhysicalMaterial
          color="#04120B"
          emissive="#002919"
          emissiveIntensity={0.4}
          roughness={0.25}
          metalness={0.9}
          clearcoat={0.5}
          clearcoatRoughness={0.2}
          transparent
          opacity={0.65}
          depthWrite={true}
        />
      </mesh>

      {/* Primary Glowing Emerald Wireframe Torus */}
      <mesh ref={wireTorusRef}>
        <torusGeometry args={[3.82, 1.26, 28, 80]} />
        <meshStandardMaterial
          wireframe
          color="#00FFAA"
          emissive="#00E89A"
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.55}
          depthWrite={false}
        />
      </mesh>

      {/* Surface Nodes / Glowing Energy Constellation */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nodePositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[nodeColors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          vertexColors
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Equatorial Orbit Ring for dynamic depth framing */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.2, 5.25, 90]} />
        <meshBasicMaterial
          color="#00FFAA"
          transparent
          opacity={0.22}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
