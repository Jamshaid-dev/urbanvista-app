'use client';

import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function Model() {
  // Yeh aapki public/models/building.glb file ko load karega
  const { scene } = useGLTF('/models/building.glb');
  const modelRef = useRef<THREE.Group>(null);

  // Rotate model slowly
  useFrame((_, delta) => {
    if (modelRef.current) {
      modelRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={modelRef} position={[0, -0.8, 0]} scale={1.2}>
      <primitive object={scene} />
    </group>
  );
}

export default function BuildingCanvas() {
  return (
    <div className="w-full h-[500px] md:h-[600px] relative">
      <Canvas
        camera={{ position: [6, 4, 8], fov: 45 }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[10, 15, 10]} intensity={2.5} castShadow />
        <directionalLight position={[-10, 10, -5]} intensity={1} color="#a0c4ff" />
        
        <Environment preset="city" />

        <Suspense fallback={<div className="text-white text-center pt-20">Loading 3D Model...</div>}>
          <Model />
          <ContactShadows 
            position={[0, -0.81, 0]} 
            opacity={0.6} 
            scale={12} 
            blur={2} 
            far={4} 
          />
        </Suspense>

        <OrbitControls 
          enableZoom={false} 
          autoRotate={false}
          maxPolarAngle={Math.PI / 2} 
          minPolarAngle={Math.PI / 4}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload('/models/building.glb');