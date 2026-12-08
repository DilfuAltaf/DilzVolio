import * as THREE from 'three';

export interface ObjectSpatialState {
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  opacity: number;
}

export interface CameraSpatialState {
  posX: number;
  posY: number;
  posZ: number;
  lookX: number;
  lookY: number;
  lookZ: number;
}

// Smooth cubic easing
export function smoothstep(min: number, max: number, val: number): number {
  const x = Math.max(0, Math.min(1, (val - min) / (max - min)));
  return x * x * (3 - 2 * x);
}

/**
 * Editorial Spatial Choreography:
 * - HERO (0.0 - 0.22): Dramatic introduction, positioned right-center, rich metallic glints.
 * - ABOUT (0.22 - 0.45): Horizontal sweep to left flank, tilting to frame editorial text.
 * - PROJECTS (0.45 - 0.72): Recedes deep into the background, low opacity, projects take center stage.
 * - CAPABILITIES (0.72 - 0.88): Minimal centered background presence.
 * - CONTACT (0.88 - 1.00): Settles into a serene, elegant resting pose.
 */
export function getObjectTrajectory(p: number, isMobile: boolean): ObjectSpatialState {
  let x = isMobile ? 0.0 : 1.4;
  let y = isMobile ? -0.3 : 0.0;
  let z = isMobile ? -1.2 : -0.2;
  let rotX = 0.45;
  let rotY = 0.35;
  let rotZ = 0.2;
  let scale = isMobile ? 0.75 : 1.2;
  let opacity = 0.95;

  if (p < 0.22) {
    // 1. HERO
    x = isMobile ? 0.0 : 1.4;
    y = isMobile ? -0.3 : 0.0;
    z = isMobile ? -1.2 : -0.2;
    rotX = 0.45;
    rotY = 0.35;
    rotZ = 0.2;
    scale = isMobile ? 0.75 : 1.2;
    opacity = 0.95;
  } else if (p < 0.45) {
    // 2. ABOUT: Horizontal sweep from right to left, framing editorial text on right
    const t = smoothstep(0.22, 0.45, p);
    const startX = isMobile ? 0.0 : 1.4;
    const endX = isMobile ? -0.2 : -2.3;
    
    // Parabolic depth dip
    const arcZ = Math.sin(t * Math.PI) * 0.8;
    x = THREE.MathUtils.lerp(startX, endX, t);
    y = THREE.MathUtils.lerp(isMobile ? -0.3 : 0.0, 0.15, t);
    z = THREE.MathUtils.lerp(-0.2, -0.7, t) - (isMobile ? 0 : arcZ);

    rotX = THREE.MathUtils.lerp(0.45, 0.25, t);
    rotY = THREE.MathUtils.lerp(0.35, 2.1, t);
    rotZ = THREE.MathUtils.lerp(0.2, 0.6, t);
    scale = isMobile ? 0.72 : THREE.MathUtils.lerp(1.2, 1.15, t);
    opacity = 0.9;
  } else if (p < 0.72) {
    // 3. PROJECTS: Recedes deep into background at low opacity. Projects command the foreground!
    const t = smoothstep(0.45, 0.72, p);
    const startX = isMobile ? -0.2 : -2.3;
    const endX = isMobile ? 0.3 : 2.5;
    
    x = THREE.MathUtils.lerp(startX, endX, t);
    y = THREE.MathUtils.lerp(0.15, 0.3, t);
    z = THREE.MathUtils.lerp(-0.7, -3.8, t); // Pushed deep into background

    rotX = THREE.MathUtils.lerp(0.25, 1.2, t);
    rotY = THREE.MathUtils.lerp(2.1, 3.8, t);
    rotZ = THREE.MathUtils.lerp(0.6, 0.4, t);
    scale = isMobile ? 0.55 : THREE.MathUtils.lerp(1.15, 0.75, t);
    opacity = THREE.MathUtils.lerp(0.9, 0.25, t); // Subtle supporting presence
  } else if (p < 0.88) {
    // 4. CAPABILITIES: Soft centered presence in deep background
    const t = smoothstep(0.72, 0.88, p);
    const startX = isMobile ? 0.3 : 2.5;
    
    x = THREE.MathUtils.lerp(startX, 0.0, t);
    y = THREE.MathUtils.lerp(0.3, -0.1, t);
    z = THREE.MathUtils.lerp(-3.8, -2.6, t);

    rotX = THREE.MathUtils.lerp(1.2, 0.6, t);
    rotY = THREE.MathUtils.lerp(3.8, 4.8, t);
    rotZ = THREE.MathUtils.lerp(0.4, 0.15, t);
    scale = isMobile ? 0.65 : THREE.MathUtils.lerp(0.75, 0.9, t);
    opacity = THREE.MathUtils.lerp(0.25, 0.35, t);
  } else {
    // 5. CONTACT: Settles into a serene, elegant resting pose
    const t = smoothstep(0.88, 1.00, p);
    
    x = 0.0;
    y = THREE.MathUtils.lerp(-0.1, -0.05, t);
    z = THREE.MathUtils.lerp(-2.6, -1.2, t); // Moves forward gracefully

    rotX = THREE.MathUtils.lerp(0.6, 1.8, t);
    rotY = THREE.MathUtils.lerp(4.8, 6.28, t);
    rotZ = THREE.MathUtils.lerp(0.15, 0.0, t);
    scale = isMobile ? 0.75 : THREE.MathUtils.lerp(0.9, 1.15, t);
    opacity = THREE.MathUtils.lerp(0.35, 0.7, t);
  }

  return { x, y, z, rotX, rotY, rotZ, scale, opacity };
}

/**
 * Camera trajectory tailored for cinematic perspective:
 */
export function getCameraTrajectory(p: number, isMobile: boolean): CameraSpatialState {
  let posX = isMobile ? 0.0 : 0.3;
  let posY = 0.0;
  let posZ = isMobile ? 9.2 : 8.2;
  let lookX = isMobile ? 0.0 : 0.6;
  let lookY = 0.0;
  let lookZ = 0.0;

  if (p < 0.22) {
    // Hero
    posX = isMobile ? 0.0 : 0.3;
    posY = 0.0;
    posZ = isMobile ? 9.2 : 8.2;
    lookX = isMobile ? 0.0 : 0.6;
    lookY = 0.0;
    lookZ = 0.0;
  } else if (p < 0.45) {
    // About
    const t = smoothstep(0.22, 0.45, p);
    posX = THREE.MathUtils.lerp(isMobile ? 0.0 : 0.3, isMobile ? 0.0 : -0.8, t);
    posY = THREE.MathUtils.lerp(0.0, 0.1, t);
    posZ = THREE.MathUtils.lerp(isMobile ? 9.2 : 8.2, isMobile ? 8.6 : 7.6, t);
    lookX = THREE.MathUtils.lerp(isMobile ? 0.0 : 0.6, isMobile ? 0.0 : -1.0, t);
    lookY = 0.0;
    lookZ = -0.3;
  } else if (p < 0.72) {
    // Projects
    const t = smoothstep(0.45, 0.72, p);
    posX = THREE.MathUtils.lerp(isMobile ? 0.0 : -0.8, isMobile ? 0.0 : 0.8, t);
    posY = THREE.MathUtils.lerp(0.1, 0.15, t);
    posZ = THREE.MathUtils.lerp(isMobile ? 8.6 : 7.6, isMobile ? 9.0 : 8.4, t);
    lookX = THREE.MathUtils.lerp(isMobile ? 0.0 : -1.0, isMobile ? 0.0 : 1.0, t);
    lookY = 0.1;
    lookZ = -0.5;
  } else {
    // Capabilities & Contact
    const t = smoothstep(0.72, 1.00, p);
    posX = THREE.MathUtils.lerp(isMobile ? 0.0 : 0.8, 0.0, t);
    posY = THREE.MathUtils.lerp(0.15, 0.0, t);
    posZ = THREE.MathUtils.lerp(isMobile ? 9.0 : 8.4, isMobile ? 8.5 : 7.8, t);
    lookX = 0.0;
    lookY = 0.0;
    lookZ = 0.0;
  }

  return { posX, posY, posZ, lookX, lookY, lookZ };
}
