import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getObjectTrajectory } from '../utils/trajectory';

interface BlendedWireframesProps {
  progressRef: React.RefObject<number>;
  mouse: React.RefObject<[number, number]>;
}

export function BlendedWireframes({ progressRef, mouse }: BlendedWireframesProps) {
  const masterGroupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);

  const reducedMotion = useReducedMotion();
  const { viewport } = useThree();
  const isMobile = viewport.width < 7.0;

  useFrame((state, delta) => {
    const p = Math.max(0, Math.min(1, progressRef.current ?? 0));
    const time = state.clock.getElapsedTime();
    const traj = getObjectTrajectory(p, isMobile);

    // Subtle natural rotation on its axis
    if (!reducedMotion && meshRef.current) {
      meshRef.current.rotation.x += delta * 0.08;
      meshRef.current.rotation.y += delta * 0.12;
    }

    // Dynamic opacity matching the trajectory
    if (materialRef.current) {
      materialRef.current.opacity = THREE.MathUtils.lerp(
        materialRef.current.opacity,
        traj.opacity,
        0.05
      );
    }

    // Trajectory position, rotation, and scale
    if (masterGroupRef.current) {
      const mouseX = mouse.current ? mouse.current[0] * 0.18 : 0;
      const mouseY = mouse.current ? mouse.current[1] * 0.14 : 0;

      masterGroupRef.current.position.x = THREE.MathUtils.lerp(
        masterGroupRef.current.position.x,
        traj.x + mouseX,
        0.04
      );
      masterGroupRef.current.position.y = THREE.MathUtils.lerp(
        masterGroupRef.current.position.y,
        traj.y - mouseY,
        0.04
      );
      masterGroupRef.current.position.z = THREE.MathUtils.lerp(
        masterGroupRef.current.position.z,
        traj.z,
        0.04
      );

      if (!reducedMotion) {
        masterGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          masterGroupRef.current.rotation.x,
          traj.rotX + time * 0.04,
          0.04
        );
        masterGroupRef.current.rotation.y = THREE.MathUtils.lerp(
          masterGroupRef.current.rotation.y,
          traj.rotY + time * 0.06,
          0.04
        );
        masterGroupRef.current.rotation.z = THREE.MathUtils.lerp(
          masterGroupRef.current.rotation.z,
          traj.rotZ,
          0.04
        );
      } else {
        masterGroupRef.current.rotation.set(traj.rotX, traj.rotY, traj.rotZ);
      }

      masterGroupRef.current.scale.set(traj.scale, traj.scale, traj.scale);
    }
  });

  return (
    <group ref={masterGroupRef} position={[1.4, 0.0, -0.2]}>
      {/* A single, magnificent organic metallic sculpture with realistic material & lighting */}
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.5, 0.44, 112, 28, 2, 3]} />
        <meshPhysicalMaterial
          ref={materialRef}
          color="#161514"
          emissive="#0a0908"
          emissiveIntensity={0.15}
          roughness={0.22}
          metalness={0.95}
          clearcoat={0.9}
          clearcoatRoughness={0.12}
          reflectivity={1.0}
          transparent
          opacity={0.95}
        />
      </mesh>
    </group>
  );
}
