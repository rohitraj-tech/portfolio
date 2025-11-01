import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Box, Torus, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShape = ({ position, color, shape = 'sphere' }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.5;
    }
  });

  const ShapeComponent = shape === 'box' ? Box : shape === 'torus' ? Torus : Sphere;

  return (
    <ShapeComponent
      ref={meshRef}
      position={position}
      args={shape === 'torus' ? [1, 0.4, 16, 32] : [1, 32, 32]}
    >
      <MeshDistortMaterial
        color={color}
        attach="material"
        distort={0.3}
        speed={2}
        roughness={0.1}
        metalness={0.8}
      />
    </ShapeComponent>
  );
};

const ParticleField = () => {
  const points = useRef();
  
  const particles = useMemo(() => {
    const temp = new Float32Array(1000 * 3);
    for (let i = 0; i < 1000; i++) {
      temp[i * 3] = (Math.random() - 0.5) * 20;
      temp[i * 3 + 1] = (Math.random() - 0.5) * 20;
      temp[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return temp;
  }, []);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.x = state.clock.elapsedTime * 0.05;
      points.current.rotation.y = state.clock.elapsedTime * 0.075;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#ffffff" transparent opacity={0.6} />
    </points>
  );
};

const Scene3D = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Ambient light for overall illumination */}
      <ambientLight intensity={0.4} />
      
      {/* Directional light for main lighting */}
      <directionalLight
        position={[10, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      
      {/* Point lights for accent lighting */}
      <pointLight position={[-10, -10, -10]} color="#007bff" intensity={0.5} />
      <pointLight position={[10, 10, 10]} color="#ff6b6b" intensity={0.5} />
      
      {/* Floating shapes */}
      <FloatingShape 
        position={[-3, 2, -2]} 
        color="#007bff" 
        shape="sphere" 
      />
      <FloatingShape 
        position={[3, -1, -3]} 
        color="#ff6b6b" 
        shape="box" 
      />
      <FloatingShape 
        position={[0, 3, -4]} 
        color="#28a745" 
        shape="torus" 
      />
      <FloatingShape 
        position={[-2, -2, -1]} 
        color="#ffc107" 
        shape="sphere" 
      />
      <FloatingShape 
        position={[4, 1, -5]} 
        color="#6f42c1" 
        shape="box" 
      />
      
      {/* Particle field */}
      <ParticleField />
    </group>
  );
};

export default Scene3D;

