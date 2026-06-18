"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function InteractiveGrid() {
  const pointsRef = useRef<THREE.Points>(null);
  
  // Grid bounds (optimized density)
  const countX = 30;
  const countY = 18;
  const spacing = 0.65;
  const totalCount = countX * countY;

  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates to match Three.js coordinate system
      const rect = window.document.getElementById("projects")?.getBoundingClientRect();
      if (!rect) return;

      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      mouse.current.targetX = x * 10; // scale up to Three coordinates
      mouse.current.targetY = y * 6;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Set up static grid coordinates
  const positions = useMemo(() => {
    const pos = new Float32Array(totalCount * 3);
    let idx = 0;
    
    for (let x = 0; x < countX; x++) {
      for (let y = 0; y < countY; y++) {
        const posX = (x - countX / 2) * spacing;
        const posY = (y - countY / 2) * spacing;
        
        pos[idx * 3] = posX;
        pos[idx * 3 + 1] = posY;
        pos[idx * 3 + 2] = 0; // Flat Z plane
        idx++;
      }
    }
    return pos;
  }, [totalCount]);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const geo = pointsRef.current.geometry;
    const pos = geo.attributes.position;
    const time = state.clock.getElapsedTime();

    // Lerp mouse coordinate updates for inertia decay
    mouse.current.x = THREE.MathUtils.lerp(mouse.current.x, mouse.current.targetX, 0.05);
    mouse.current.y = THREE.MathUtils.lerp(mouse.current.y, mouse.current.targetY, 0.05);

    for (let i = 0; i < totalCount; i++) {
      const origX = positions[i * 3];
      const origY = positions[i * 3 + 1];

      // Distance from cursor
      const dx = origX - mouse.current.x;
      const dy = origY - mouse.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // 3D Warp Bubble calculation
      const warpRadius = 2.5;
      let targetZ = 0;
      
      if (dist < warpRadius) {
        // Warp particles closer to cursor outward in Z axis
        const factor = 1 - dist / warpRadius;
        targetZ = Math.sin(factor * Math.PI) * 1.5;
      }

      // Add a subtle perpetual heat-wave ripple
      const wave = Math.sin(origX * 0.5 + time) * Math.cos(origY * 0.5 + time) * 0.15;

      pos.setZ(i, THREE.MathUtils.lerp(pos.getZ(i), targetZ + wave, 0.1));
    }

    pos.needsUpdate = true;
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
        size={0.06}
        transparent
        opacity={0.25}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function ProjectShowcaseScene() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 select-none bg-transparent">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.5} />
        <InteractiveGrid />
      </Canvas>
    </div>
  );
}
