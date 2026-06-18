"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

// Coordinates of key global projects (lat, lon mapped to spherical coords)
const projectLocations = [
  { lat: 0.6, lon: 0.5, name: "US Desert Solar" },
  { lat: -0.4, lon: -0.8, name: "Australia Solar Farm" },
  { lat: 0.8, lon: 2.2, name: "Europe Eco Grid" },
  { lat: 0.2, lon: 1.8, name: "India Mega Array" },
  { lat: -0.6, lon: -1.2, name: "South America Solar" },
  { lat: 0.1, lon: -2.5, name: "Pacific Array" },
];

function Globe() {
  const globeRef = useRef<THREE.Group>(null);
  const R = 3.0; // Globe radius

  useFrame((state) => {
    if (globeRef.current) {
      // Rotate the globe slowly
      globeRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
    }
  });

  return (
    <group ref={globeRef}>
      {/* Central Solid dark body */}
      <mesh>
        <sphereGeometry args={[R, 18, 18]} />
        <meshStandardMaterial 
          color="#0a0a0a" 
          roughness={0.7} 
          metalness={0.9} 
          transparent 
          opacity={0.85} 
        />
      </mesh>

      {/* Grid Wireframe overlay for high-tech aesthetic */}
      <mesh>
        <sphereGeometry args={[R + 0.01, 24, 12]} />
        <meshStandardMaterial 
          color="#222222" 
          wireframe 
          transparent 
          opacity={0.3} 
        />
      </mesh>

      {/* Glowing Project Pins */}
      {projectLocations.map((loc, idx) => {
        // Convert polar coordinates to Cartesian
        const cosLat = Math.cos(loc.lat);
        const sinLat = Math.sin(loc.lat);
        const cosLon = Math.cos(loc.lon);
        const sinLon = Math.sin(loc.lon);

        const x = R * cosLat * sinLon;
        const y = R * sinLat;
        const z = R * cosLat * cosLon;

        return (
          <group key={`pin-${idx}`} position={[x, y, z]}>
            {/* Spot dot */}
            <mesh>
              <sphereGeometry args={[0.08, 8, 8]} />
              <meshBasicMaterial color="#FFA726" />
            </mesh>
            {/* Pulsing ring indicator */}
            <mesh rotation-x={Math.PI / 2}>
              <ringGeometry args={[0.1, 0.2, 8]} />
              <meshBasicMaterial color="#FFA726" transparent opacity={0.6} side={THREE.DoubleSide} />
            </mesh>
            {/* Light beam pointing outward */}
            <mesh position={[0, 0.3, 0]} rotation-x={Math.PI / 2}>
              <cylinderGeometry args={[0.02, 0.08, 0.6, 8]} />
              <meshBasicMaterial color="#FFA726" transparent opacity={0.3} />
            </mesh>
          </group>
        );
      })}

      {/* High-tech equatorial orbital ring */}
      <mesh rotation={[Math.PI / 2, 0.2, 0]}>
        <ringGeometry args={[R + 0.6, R + 0.62, 32]} />
        <meshBasicMaterial color="#FFA726" opacity={0.2} transparent side={THREE.DoubleSide} />
      </mesh>
      
      {/* Secondary slow ring */}
      <mesh rotation={[Math.PI / 3, -0.4, 0.2]}>
        <ringGeometry args={[R + 0.8, R + 0.81, 32]} />
        <meshBasicMaterial color="#ffffff" opacity={0.1} transparent side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export default function AboutGlobe() {
  return (
    <div className="w-full h-[350px] sm:h-[450px] md:h-[550px] relative select-none cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }} gl={{ antialias: true, alpha: true }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#FFA726" />
        <directionalLight position={[-10, -10, -10]} intensity={0.5} />

        <Globe />

        {/* OrbitControls allows dragging to rotate */}
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={false}
          maxPolarAngle={Math.PI / 2 + 0.3}
          minPolarAngle={Math.PI / 2 - 0.3}
        />
      </Canvas>
    </div>
  );
}
