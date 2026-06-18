"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

// Individual 3D Solar Panel Component
function SolarPanel({ 
  position, 
  rotation, 
  speed 
}: { 
  position: [number, number, number]; 
  rotation: [number, number, number]; 
  speed: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [deployed, setDeployed] = useState(false);

  useEffect(() => {
    // Delay deployment to sync with loading screen fade out
    const timer = setTimeout(() => setDeployed(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Initialize folded coords
  const currentPos = useRef(new THREE.Vector3(0, 0, -15));
  const spinOffset = useRef({ x: 0, y: 0 });

  useFrame(() => {
    if (!groupRef.current) return;

    // Smoothly assemble to target positions
    const targetX = deployed ? position[0] : 0;
    const targetY = deployed ? position[1] : 0;
    const targetZ = deployed ? position[2] : -18;

    currentPos.current.x = THREE.MathUtils.lerp(currentPos.current.x, targetX, 0.025);
    currentPos.current.y = THREE.MathUtils.lerp(currentPos.current.y, targetY, 0.025);
    currentPos.current.z = THREE.MathUtils.lerp(currentPos.current.z, targetZ, 0.025);

    groupRef.current.position.copy(currentPos.current);

    // Apply continuous float rotation after assembling
    if (deployed) {
      spinOffset.current.x += 0.001 * speed;
      spinOffset.current.y += 0.0015 * speed;

      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, rotation[0] + spinOffset.current.x, 0.03);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, rotation[1] + spinOffset.current.y, 0.03);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, rotation[2], 0.03);
    } else {
      groupRef.current.rotation.set(0, 0, 0);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Aluminum support border frame */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[4.2, 2.2, 0.1]} />
        <meshStandardMaterial color="#222222" roughness={0.4} metalness={0.8} />
      </mesh>
      
      {/* Silicon Solar Panel face */}
      <mesh position={[0, 0, 0.051]}>
        <boxGeometry args={[4.0, 2.0, 0.02]} />
        <meshStandardMaterial 
          color="#0d1f3d" 
          roughness={0.1} 
          metalness={0.9} 
          emissive="#040d1a"
        />
      </mesh>

      {/* Programmatic Grid lines for solar cells */}
      {Array.from({ length: 7 }).map((_, i) => (
        <mesh key={`grid-v-${i}`} position={[-2.0 + (i * 4.0) / 6, 0, 0.063]}>
          <boxGeometry args={[0.015, 2.0, 0.01]} />
          <meshBasicMaterial color="#ffffff" opacity={0.3} transparent />
        </mesh>
      ))}

      {Array.from({ length: 4 }).map((_, i) => (
        <mesh key={`grid-h-${i}`} position={[0, -1.0 + (i * 2.0) / 3, 0.063]}>
          <boxGeometry args={[4.0, 0.015, 0.01]} />
          <meshBasicMaterial color="#ffffff" opacity={0.3} transparent />
        </mesh>
      ))}
    </group>
  );
}

// Glowing Sun Corona Flare particles
function SolarCorona({ count = 1200 }) {
  const pointsRef = useRef<THREE.Points>(null);
  
  const particles = useRef(
    Array.from({ length: count }).map(() => {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const radius = 6.2 + Math.random() * 10;
      
      return {
        radius,
        theta,
        phi,
        speed: 0.2 + Math.random() * 0.4,
      };
    })
  );

  const positions = new Float32Array(count * 3);
  particles.current.forEach((p, i) => {
    positions[i * 3] = p.radius * Math.sin(p.phi) * Math.cos(p.theta);
    positions[i * 3 + 1] = p.radius * Math.sin(p.phi) * Math.sin(p.theta);
    positions[i * 3 + 2] = p.radius * Math.cos(p.phi);
  });

  useFrame((state) => {
    if (!pointsRef.current) return;
    
    const geo = pointsRef.current.geometry;
    const pos = geo.attributes.position;
    const time = state.clock.getElapsedTime();
    
    for (let i = 0; i < count; i++) {
      const p = particles.current[i];
      p.theta += 0.001 * p.speed;
      
      // Add subtle breathing radial movement
      const breath = Math.sin(time * p.speed + p.radius) * 0.1;
      const r = p.radius + breath;

      const x = r * Math.sin(p.phi) * Math.cos(p.theta);
      const y = r * Math.sin(p.phi) * Math.sin(p.theta);
      const z = r * Math.cos(p.phi);
      
      pos.setXYZ(i, x, y, z);
    }
    
    pos.needsUpdate = true;
    pointsRef.current.rotation.y += 0.0005;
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
        size={0.12}
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// Glowing core of the Sun
function GlowingSun() {
  const sunRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (sunRef.current) {
      sunRef.current.rotation.y = state.clock.getElapsedTime() * 0.03;
    }
  });

  return (
    <group position={[0, 0, -28]}>
      {/* Intense solar illumination */}
      <pointLight color="#FFA726" intensity={20} distance={150} decay={1.3} castShadow />
      
      {/* Sun Sphere */}
      <mesh ref={sunRef}>
        <sphereGeometry args={[6, 16, 16]} />
        <meshBasicMaterial color="#FFA726" />
      </mesh>
      
      {/* Orbiting Solar Flares */}
      <SolarCorona count={600} />
    </group>
  );
}

// Dynamic Scroll & Mouse Parallax Scene Controller
function SceneController() {
  const { camera } = useThree();
  const scrollY = useRef(0);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      scrollY.current = window.scrollY;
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
    };
  }, []);

  useFrame(() => {
    // Map scroll vertical scroll percentage
    // Total flight occurs in the first 1200px of scrolling
    const scrollPercent = Math.min(1, scrollY.current / 1400);
    
    // Zoom/Move camera closer to the Sun as scroll progresses
    const targetZ = 12 - scrollPercent * 25; 
    
    // Mouse parallax shifts
    const targetX = mouse.current.x * 2.0;
    const targetY = mouse.current.y * 1.5;

    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    
    camera.lookAt(0, 0, -28);
  });

  return null;
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 w-full h-full -z-10 bg-[#020202]">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 1.5]}
      >
        <color attach="background" args={["#030303"]} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />

        {/* Ambient starfield background */}
        <Stars radius={100} depth={50} count={1200} factor={4} saturation={0.5} fade speed={1} />
        
        {/* Glowing solar emitter */}
        <GlowingSun />

        {/* Solar Panels distributed in space at varying depths */}
        <SolarPanel position={[-4, 2.5, 2]} rotation={[0.2, 0.4, -0.1]} speed={1} />
        <SolarPanel position={[4.5, -2, -3]} rotation={[-0.3, -0.5, 0.2]} speed={1.2} />
        <SolarPanel position={[-5.5, -3, -10]} rotation={[0.4, -0.3, -0.3]} speed={0.8} />
        <SolarPanel position={[5.2, 3, -16]} rotation={[-0.2, 0.5, 0.4]} speed={1.5} />
        
        {/* Dynamic camera scrolling controller */}
        <SceneController />
      </Canvas>
    </div>
  );
}
