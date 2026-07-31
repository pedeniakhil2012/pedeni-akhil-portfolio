import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Planet } from './Planet';
import { Starfield } from './Starfield';
import { FloatingSkills3D } from './FloatingSkills3D';

export function SpaceCanvas() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-auto">
      <Canvas gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 7.5]} fov={50} />
        
        {/* Ambient & Directional Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#00f2fe" />
        <pointLight position={[-10, -10, -5]} intensity={0.8} color="#7928ca" />
        
        <Suspense fallback={null}>
          <Starfield />
          <Planet />
          <FloatingSkills3D />
        </Suspense>

        {/* Orbit Controls with dampening & smooth mouse movement */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          rotateSpeed={0.5}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 2.5}
        />
      </Canvas>
    </div>
  );
}
