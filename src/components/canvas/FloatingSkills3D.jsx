import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text, Icosahedron } from '@react-three/drei';

const SKILL_NODES = [
  { name: 'REACT 18', pos: [-3.2, 1.8, 1.0], color: '#00f2fe' },
  { name: 'THREE.JS', pos: [-2.5, -1.8, 1.5], color: '#7928ca' },
  { name: 'NEXT.JS', pos: [3.8, 2.5, -1.0], color: '#38bdf8' },
  { name: 'WEBGL', pos: [4.2, -1.5, 0.5], color: '#ff007f' },
  { name: 'PYTHON', pos: [0.5, 3.2, -1.5], color: '#f59e0b' }
];

export function FloatingSkills3D() {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {SKILL_NODES.map((node, index) => (
        <Float
          key={index}
          speed={2}
          rotationIntensity={1.5}
          floatIntensity={2}
          position={node.pos}
        >
          {/* Glowing 3D Crystal Node */}
          <mesh>
            <icosahedronGeometry args={[0.35, 0]} />
            <meshStandardMaterial
              color={node.color}
              wireframe
              emissive={node.color}
              emissiveIntensity={0.6}
            />
          </mesh>

          {/* Text Badge */}
          <Text
            position={[0, -0.6, 0]}
            fontSize={0.25}
            color="#ffffff"
            font="https://fonts.gstatic.com/s/outfit/v11/Q1dbZX3hMd8yIom0Xb4.woff"
            anchorX="center"
            anchorY="middle"
          >
            {node.name}
          </Text>
        </Float>
      ))}
    </group>
  );
}
