import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { FloatingGeometry } from './FloatingGeometry';

interface Scene3DProps {
  className?: string;
}

export const Scene3D: React.FC<Scene3DProps> = ({ className }) => {
  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} color="#6366f1" intensity={0.5} />
          
          {/* 3D Objects */}
          <FloatingGeometry 
            position={[-2, 1, 0]} 
            color="#6366f1" 
            size={0.8} 
            speed={0.8}
            shape="sphere"
          />
          <FloatingGeometry 
            position={[2, -1, -1]} 
            color="#c084fc" 
            size={0.6} 
            speed={1.2}
            shape="box"
          />
          <FloatingGeometry 
            position={[0, 2, -2]} 
            color="#3b82f6" 
            size={0.4} 
            speed={1.5}
            shape="torus"
          />
          <FloatingGeometry 
            position={[-1.5, -2, 1]} 
            color="#8b5cf6" 
            size={0.5} 
            speed={0.9}
            shape="sphere"
          />
          
          {/* Environment */}
          <Environment preset="studio" />
          
          {/* Controls */}
          <OrbitControls 
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};