"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

// Glowing connection curve from solar hotspots
function ConnectionArc({ start, end, speed = 1 }: { start: THREE.Vector3; end: THREE.Vector3; speed?: number }) {
  const lineRef = useRef<THREE.Line>(null);

  // Compute mid point and lift it to create an arching curve
  const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
  const dist = start.distanceTo(end);
  mid.normalize().multiplyScalar(3.0 + dist * 0.25); // Push outward for arc height

  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  const points = curve.getPoints(20);
  const geometry = new THREE.BufferGeometry().setFromPoints(points);

  useFrame((state) => {
    if (lineRef.current) {
      const material = lineRef.current.material as THREE.LineBasicMaterial;
      // Animate the line opacity or color mapping
      material.opacity = 0.3 + Math.sin(state.clock.getElapsedTime() * 3 * speed) * 0.25;
    }
  });

  return (
    // @ts-expect-error - React/TS JSX element type conflict for R3F 'line' tag
    <line ref={lineRef} geometry={geometry}>
      <lineBasicMaterial color="#FFA726" transparent opacity={0.5} />
    </line>
  );
}

function Earth() {
  const earthRef = useRef<THREE.Group>(null);
  const R = 2.8;

  // Define some vertices on the sphere for solar energy lines
  const points = [
    new THREE.Vector3(0, R, 0), // North Pole
    new THREE.Vector3(R * Math.cos(0.4) * Math.sin(0.5), R * Math.sin(0.4), R * Math.cos(0.4) * Math.cos(0.5)),
    new THREE.Vector3(R * Math.cos(-0.2) * Math.sin(-1.5), R * Math.sin(-0.2), R * Math.cos(-0.2) * Math.cos(-1.5)),
    new THREE.Vector3(R * Math.cos(0.1) * Math.sin(2.2), R * Math.sin(0.1), R * Math.cos(0.1) * Math.cos(2.2)),
    new THREE.Vector3(R * Math.cos(-0.5) * Math.sin(0.8), R * Math.sin(-0.5), R * Math.cos(-0.5) * Math.cos(0.8)),
  ];

  useFrame((state) => {
    if (earthRef.current) {
      earthRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      earthRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.02) * 0.1;
    }
  });

  return (
    <group ref={earthRef}>
      {/* Central Solid Glossy sphere */}
      <mesh>
        <sphereGeometry args={[R, 20, 20]} />
        <meshStandardMaterial 
          color="#080808" 
          roughness={0.15} 
          metalness={0.8} 
        />
      </mesh>

      {/* Atmospheric glow glow rim */}
      <mesh>
        <sphereGeometry args={[R + 0.03, 16, 16]} />
        <meshStandardMaterial 
          color="#FFA726" 
          wireframe 
          transparent 
          opacity={0.08} 
        />
      </mesh>

      {/* Solar Grid Grid coordinates */}
      <mesh>
        <sphereGeometry args={[R + 0.01, 24, 12]} />
        <meshStandardMaterial 
          color="#333333" 
          wireframe 
          transparent 
          opacity={0.25} 
        />
      </mesh>

      {/* Connection lines representing solar grids */}
      <ConnectionArc start={points[0]} end={points[1]} speed={1.2} />
      <ConnectionArc start={points[1]} end={points[2]} speed={0.9} />
      <ConnectionArc start={points[2]} end={points[3]} speed={1.5} />
      <ConnectionArc start={points[3]} end={points[4]} speed={0.8} />
      <ConnectionArc start={points[4]} end={points[0]} speed={1.1} />

      {/* Energy core points floating just above the surface */}
      {points.map((pt, idx) => (
        <group key={`energy-node-${idx}`} position={pt}>
          <mesh>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshBasicMaterial color="#FFA726" />
          </mesh>
          <pointLight color="#FFA726" intensity={0.5} distance={2} />
        </group>
      ))}
    </group>
  );
}

export default function ContactEarth() {
  return (
    <div className="w-full h-[350px] sm:h-[450px] md:h-[550px] relative select-none cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 7.5], fov: 45 }} gl={{ antialias: true, alpha: true }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#FFA726" />
        <directionalLight position={[-10, 5, -5]} intensity={0.4} />

        <Earth />

        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={false}
        />
      </Canvas>
    </div>
  );
}
