import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

interface FloatingGeometryProps {
  position: [number, number, number];
  color: string;
  size?: number;
  speed?: number;
  shape?: 'sphere' | 'box' | 'torus';
}

export const FloatingGeometry: React.FC<FloatingGeometryProps> = ({
  position,
  color,
  size = 1,
  speed = 1,
  shape = 'sphere'
}) => {
  const meshRef = useRef<Mesh>(null!);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01 * speed;
      meshRef.current.rotation.y += 0.01 * speed;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3;
    }
  });

  const renderGeometry = () => {
    switch (shape) {
      case 'box':
        return <boxGeometry args={[size, size, size]} />;
      case 'torus':
        return <torusGeometry args={[size, size * 0.4, 16, 100]} />;
      default:
        return <sphereGeometry args={[size, 32, 32]} />;
    }
  };

  return (
    <mesh ref={meshRef} position={position}>
      {renderGeometry()}
      <meshStandardMaterial 
        color={color} 
        metalness={0.5}
        roughness={0.2}
        emissive={color}
        emissiveIntensity={0.1}
      />
    </mesh>
  );
};