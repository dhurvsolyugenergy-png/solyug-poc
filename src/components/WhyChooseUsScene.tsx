"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function ParticleVortex() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 800;
  
  // Track scroll velocity for spin acceleration (optimized via ref to prevent re-renders)
  const scrollVelocity = useRef(0);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let velocityTimer: NodeJS.Timeout;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const diff = Math.abs(currentScrollY - lastScrollY);
      
      // Map scroll speed to vortex speed
      scrollVelocity.current = Math.min(12, diff * 0.15);
      lastScrollY = currentScrollY;

      // Dampen velocity back to 0 when scrolling stops
      clearTimeout(velocityTimer);
      velocityTimer = setTimeout(() => {
        scrollVelocity.current = 0;
      }, 150);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(velocityTimer);
    };
  }, []);

  // Initialize spiral particle coordinates
  const { positions, randomFactors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const randomFactors = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Create double-cone spiral geometry
      const angle = (i / count) * Math.PI * 40; // many rotations
      const height = (Math.random() - 0.5) * 8; // vertical range
      
      // Radius increases with distance from center
      const radius = 0.5 + Math.abs(height) * 0.8 + Math.random() * 0.4;
      
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = height;
      positions[i * 3 + 2] = Math.sin(angle) * radius;

      randomFactors[i] = Math.random() * 0.5 + 0.5;
    }

    return { positions, randomFactors };
  }, [count]);

  const velocityLerp = useRef(0);

  useFrame((state) => {
    if (!pointsRef.current) return;

    // Smoothly interpolate scroll speed values
    velocityLerp.current = THREE.MathUtils.lerp(velocityLerp.current, scrollVelocity.current, 0.08);

    const time = state.clock.getElapsedTime();
    const pos = pointsRef.current.geometry.attributes.position;
    
    // Core spin speed base + scroll-velocity boost
    const baseSpeed = 0.15 + velocityLerp.current * 0.3;

    for (let i = 0; i < count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = pos.getY(i);

      // Rotate particles around Y-axis
      const dist = Math.sqrt(x * x + z * z);
      const angleOffset = baseSpeed * (1 / (dist + 0.2)) * randomFactors[i] * 0.05;

      const cos = Math.cos(angleOffset);
      const sin = Math.sin(angleOffset);

      const nextX = x * cos - z * sin;
      const nextZ = x * sin + z * cos;

      // Add subtle breathing vertical motion
      const breathing = Math.sin(time * 2 + i) * 0.003;

      pos.setXYZ(i, nextX, y + breathing, nextZ);
    }

    pos.needsUpdate = true;

    // Parallax rotate entire system slightly under mouse tracking
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(pointsRef.current.rotation.x, mouse.current.y * 0.15, 0.05);
    pointsRef.current.rotation.z = THREE.MathUtils.lerp(pointsRef.current.rotation.z, mouse.current.x * 0.15, 0.05);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#FFA726"
        size={0.07}
        transparent
        opacity={0.55}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function WhyChooseUsScene() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 select-none bg-transparent">
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[0, 0, 0]} intensity={4} color="#FFA726" />
        <ParticleVortex />
      </Canvas>
    </div>
  );
}
