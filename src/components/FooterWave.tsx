"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function WaveGrid() {
  const pointsRef = useRef<THREE.Points>(null);
  
  // Grid configuration (optimized density)
  const countX = 35;
  const countZ = 35;
  const spacing = 0.6;
  const totalCount = countX * countZ;

  // Initialize buffer positions
  const positions = useMemo(() => {
    const positions = new Float32Array(totalCount * 3);

    let idx = 0;
    for (let x = 0; x < countX; x++) {
      for (let z = 0; z < countZ; z++) {
        // Center the grid around origin
        const posX = (x - countX / 2) * spacing;
        const posZ = (z - countZ / 2) * spacing;

        positions[idx * 3] = posX;
        positions[idx * 3 + 1] = 0; // Height will be computed in useFrame
        positions[idx * 3 + 2] = posZ;
        idx++;
      }
    }

    return positions;
  }, [totalCount]);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const geo = pointsRef.current.geometry;
    const pos = geo.attributes.position;
    const time = state.clock.getElapsedTime() * 0.9;

    for (let i = 0; i < totalCount; i++) {
      const posX = pos.getX(i);
      const posZ = pos.getZ(i);

      // Multi-frequency wave calculation simulating solar fluid dynamics
      const wave1 = Math.sin(posX * 0.4 + time) * 0.6;
      const wave2 = Math.cos(posZ * 0.35 + time * 1.2) * 0.4;
      const wave3 = Math.sin((posX + posZ) * 0.2 + time * 0.8) * 0.3;
      
      const height = wave1 + wave2 + wave3;
      pos.setY(i, height);
    }

    pos.needsUpdate = true;
    
    // Rotate the entire particle grid slightly
    pointsRef.current.rotation.y = time * 0.02;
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
        size={0.08}
        transparent
        opacity={0.45}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function FooterWave() {
  return (
    <div className="absolute inset-0 w-full h-full -z-10 bg-transparent pointer-events-none select-none">
      <Canvas
        camera={{ position: [0, 4.5, 9], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.5} />
        <WaveGrid />
      </Canvas>
    </div>
  );
}
