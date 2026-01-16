/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Stars, Environment, Torus, Line, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const TacticalGlobe = () => {
  const globeRef = useRef<THREE.Group>(null);
  const arcsRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (globeRef.current) globeRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    if (arcsRef.current) arcsRef.current.rotation.y = -state.clock.getElapsedTime() * 0.05;
  });

  return (
    <group>
      <group ref={globeRef}>
        {/* Core Wireframe Globe */}
        <Sphere args={[2.5, 40, 40]}>
          <meshStandardMaterial color="#0ea5e9" wireframe transparent opacity={0.1} />
        </Sphere>
        {/* Particle Shell */}
        <Points limit={1000} range={1000}>
          <PointMaterial transparent color="#06b6d4" size={0.03} sizeAttenuation={true} depthWrite={false} />
          {Array.from({ length: 500 }).map((_, i) => (
            <primitive key={i} object={new THREE.Vector3().setFromSphericalCoords(2.5, Math.random() * Math.PI, Math.random() * 2 * Math.PI)} />
          ))}
        </Points>
      </group>

      <group ref={arcsRef}>
        {/* Data Transfer Arcs */}
        {Array.from({ length: 5 }).map((_, i) => (
          <Torus key={i} args={[2.6, 0.005, 16, 100]} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}>
            <meshBasicMaterial color="#06b6d4" transparent opacity={0.3} />
          </Torus>
        ))}
      </group>

      <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
    </group>
  );
};

export const HeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-b from-tactical-bg via-transparent to-tactical-bg z-10" />
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#06b6d4" />
        <TacticalGlobe />
      </Canvas>
    </div>
  );
};

export const NodeVisualizer: React.FC = () => {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={1} />
        <Environment preset="night" />
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
          <group>
             <Sphere args={[1, 64, 64]}>
                <meshStandardMaterial color="#06b6d4" metalness={1} roughness={0.1} emissive="#06b6d4" emissiveIntensity={0.2} />
             </Sphere>
             <Torus args={[1.5, 0.02, 16, 100]} rotation={[Math.PI/2, 0, 0]}>
                <meshBasicMaterial color="#06b6d4" />
             </Torus>
             <Torus args={[1.8, 0.01, 16, 100]} rotation={[0, Math.PI/2, 0]}>
                <meshBasicMaterial color="#f59e0b" />
             </Torus>
          </group>
        </Float>
      </Canvas>
    </div>
  );
};
