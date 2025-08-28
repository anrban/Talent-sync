import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, MeshDistortMaterial, Sphere, Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';

interface AnimatedMeshProps {
  position: [number, number, number];
  color: string;
  type: 'sphere' | 'cube' | 'torus' | 'cone';
  scale?: number;
}

const AnimatedMesh: React.FC<AnimatedMeshProps> = ({ position, color, type, scale = 1 }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    
    // Subtle floating animation
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.2;
  });

  const geometries = {
    sphere: <sphereGeometry args={[0.8 * scale, 32, 32]} />,
    cube: <boxGeometry args={[1.2 * scale, 1.2 * scale, 1.2 * scale]} />,
    torus: <torusGeometry args={[0.6 * scale, 0.3 * scale, 16, 32]} />,
    cone: <coneGeometry args={[0.6 * scale, 1.2 * scale, 8]} />
  };

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        {geometries[type]}
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
};

const ParticleField: React.FC = () => {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particles = React.useMemo(() => {
    const temp = [];
    for (let i = 0; i < 100; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 20;
      temp.push(x, y, z);
    }
    return new Float32Array(temp);
  }, []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    particlesRef.current.rotation.x = state.clock.elapsedTime * 0.05;
    particlesRef.current.rotation.y = state.clock.elapsedTime * 0.1;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#6366f1" opacity={0.6} transparent />
    </points>
  );
};

interface EnhancedScene3DProps {
  className?: string;
  variant?: 'hero' | 'features' | 'minimal';
}

export const EnhancedScene3D: React.FC<EnhancedScene3DProps> = ({ 
  className, 
  variant = 'hero' 
}) => {
  const sceneConfigs = {
    hero: {
      camera: { position: [0, 0, 8] as [number, number, number], fov: 50 },
      objects: [
        { position: [-3, 2, 0] as [number, number, number], color: '#6366f1', type: 'sphere' as const, scale: 1.2 },
        { position: [3, -1, -2] as [number, number, number], color: '#c084fc', type: 'cube' as const, scale: 0.8 },
        { position: [0, 3, -3] as [number, number, number], color: '#3b82f6', type: 'torus' as const, scale: 1 },
        { position: [-2, -2, 1] as [number, number, number], color: '#8b5cf6', type: 'cone' as const, scale: 0.9 },
        { position: [4, 1, 2] as [number, number, number], color: '#06b6d4', type: 'sphere' as const, scale: 0.7 },
      ]
    },
    features: {
      camera: { position: [0, 0, 6] as [number, number, number], fov: 60 },
      objects: [
        { position: [-2, 0, 0] as [number, number, number], color: '#10b981', type: 'sphere' as const, scale: 0.8 },
        { position: [2, 1, -1] as [number, number, number], color: '#f59e0b', type: 'cube' as const, scale: 0.6 },
        { position: [0, -2, 1] as [number, number, number], color: '#ef4444', type: 'torus' as const, scale: 0.7 },
      ]
    },
    minimal: {
      camera: { position: [0, 0, 5] as [number, number, number], fov: 70 },
      objects: [
        { position: [0, 0, 0] as [number, number, number], color: '#6366f1', type: 'sphere' as const, scale: 1 },
      ]
    }
  };

  const config = sceneConfigs[variant];

  return (
    <div className={className}>
      <Canvas camera={config.camera}>
        <Suspense fallback={null}>
          {/* Enhanced Lighting */}
          <ambientLight intensity={0.3} />
          <directionalLight position={[10, 10, 5]} intensity={0.8} color="#ffffff" />
          <directionalLight position={[-10, -10, -5]} intensity={0.3} color="#6366f1" />
          <pointLight position={[0, 0, 10]} intensity={0.5} color="#c084fc" />
          
          {/* Particle Field for Hero */}
          {variant === 'hero' && <ParticleField />}
          
          {/* 3D Objects */}
          {config.objects.map((obj, index) => (
            <AnimatedMesh
              key={index}
              position={obj.position}
              color={obj.color}
              type={obj.type}
              scale={obj.scale}
            />
          ))}
          
          {/* Environment */}
          <Environment preset="studio" />
          
          {/* Controls */}
          <OrbitControls 
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={variant === 'hero' ? 0.5 : 1}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};