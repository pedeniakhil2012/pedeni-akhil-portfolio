import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import * as THREE from 'three';

export function Planet() {
  const planetRef = useRef();
  const cloudsRef = useRef();
  const atmosphereRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.12;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.18;
      cloudsRef.current.rotation.x += delta * 0.04;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.08;
    }
  });

  return (
    <group position={[1.8, -0.2, 0]}>
      {/* Outer Atmosphere Glow */}
      <Sphere ref={atmosphereRef} args={[2.55, 32, 32]}>
        <meshBasicMaterial
          color="#00f2fe"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Main Sci-Fi Planet Core */}
      <Sphere ref={planetRef} args={[2.2, 64, 64]}>
        <meshStandardMaterial
          color="#0b1329"
          roughness={0.4}
          metalness={0.8}
          emissive="#7928ca"
          emissiveIntensity={0.25}
          wireframe={false}
        />
      </Sphere>

      {/* Surface Tech Grid Overlay */}
      <Sphere args={[2.22, 32, 32]}>
        <meshStandardMaterial
          color="#00f2fe"
          wireframe
          transparent
          opacity={0.18}
          emissive="#00f2fe"
          emissiveIntensity={0.3}
        />
      </Sphere>

      {/* Atmospheric Cloud Layer */}
      <Sphere ref={cloudsRef} args={[2.3, 48, 48]}>
        <meshStandardMaterial
          color="#38bdf8"
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
        />
      </Sphere>

      {/* Primary Orbital Saturn Ring */}
      <group ref={ringRef} rotation={[Math.PI / 3, Math.PI / 6, 0]}>
        <mesh>
          <ringGeometry args={[3.0, 3.8, 64]} />
          <meshStandardMaterial
            color="#00f2fe"
            side={THREE.DoubleSide}
            transparent
            opacity={0.5}
            emissive="#00f2fe"
            emissiveIntensity={0.4}
            wireframe
          />
        </mesh>
        
        <mesh>
          <ringGeometry args={[4.0, 4.4, 64]} />
          <meshStandardMaterial
            color="#7928ca"
            side={THREE.DoubleSide}
            transparent
            opacity={0.35}
            emissive="#7928ca"
            emissiveIntensity={0.5}
          />
        </mesh>
      </group>
    </group>
  );
}
