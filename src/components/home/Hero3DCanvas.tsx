'use client';

import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// 1. 3D Building Model Component
function BuildingModel() {
  const { scene } = useGLTF('/models/building.glb');
  const modelRef = useRef<THREE.Group>(null);

  // Slow smooth auto-rotation
  useFrame((_, delta) => {
    if (modelRef.current) {
      modelRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    // Scale 1.15 (Bara kar diya) aur Position [4.5, ...] (Right side shift kar diya)
    <group ref={modelRef} position={[4.5, -2.2, -1]} scale={1.15}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload('/models/building.glb');

// 2. Main Full-Width Hero Section
export function Hero3DCanvas() {
  return (
    <section className="relative w-full min-h-[90vh] bg-[#050B14] text-white flex items-center px-6 lg:px-16 overflow-hidden border-b border-slate-800/60">
      
      {/* 3D BACKGROUND CANVAS */}
      <div className="absolute inset-0 z-0 w-full h-full pointer-events-auto">
        <Canvas
          camera={{ position: [10, 6, 14], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={1.5} />
          <directionalLight position={[12, 18, 12]} intensity={2.5} castShadow />
          <directionalLight position={[-12, 10, -5]} intensity={1.2} color="#5eead4" />
          
          <Environment preset="city" />

          <Suspense fallback={null}>
            <BuildingModel />
            <ContactShadows
              position={[4.5, -2.21, -1]}
              opacity={0.65}
              scale={18}
              blur={2.5}
              far={6}
            />
          </Suspense>

          <OrbitControls
            enableZoom={false}
            autoRotate={false}
            maxPolarAngle={Math.PI / 2.05}
            minPolarAngle={Math.PI / 4}
          />
        </Canvas>
      </div>

      {/* DARK GRADIENT OVERLAY (Guarantees Text Readability) */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#050B14] via-[#050B14]/85 to-transparent pointer-events-none" />

      {/* FOREGROUND CONTENT */}
      <div className="relative z-10 max-w-2xl space-y-6 pointer-events-auto my-auto py-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-950/90 border border-teal-500/40 text-teal-300 text-xs font-semibold tracking-wide uppercase shadow-lg backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
          Pakistan's Premier Estates Gateway
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.12]">
          Discover <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-400 to-green-300 drop-shadow-md">
            Exceptional Modern Living
          </span>
        </h1>

        <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl font-normal drop-shadow">
          Verified luxury residential plots, high-yield commercial towers, and top developer projects across Islamabad, Lahore, Karachi, and Multan.
        </p>

        <div className="pt-2 flex flex-wrap gap-4">
          <button className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-bold text-sm shadow-xl shadow-teal-950/60 transition-all hover:scale-[1.02]">
            Explore Properties
          </button>
          <button className="px-7 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 font-semibold text-sm backdrop-blur-md transition-all">
            Calculate ROI
          </button>
        </div>
      </div>

    </section>
  );
}