"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useMemo, useRef } from "react";
import { OrbitControls } from "@react-three/drei";

function Particles() {
  const pointsRef = useRef<THREE.Points>(null!);

  // Generate random particle positions
  const positions = useMemo(() => {
    const numParticles = 500;
    const arr = [];
    for (let i = 0; i < numParticles; i++) {
      arr.push(
        (Math.random() - 0.5) * 6, // x
        (Math.random() - 0.5) * 6, // y
        (Math.random() - 0.5) * 6  // z
      );
    }
    return new Float32Array(arr);
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  // Animate rotation
  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.0015;
      pointsRef.current.rotation.x += 0.001;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial size={0.05} color="black" />
    </points>
  );
}

function CubeWireframe() {
  const cubeRef = useRef<THREE.LineSegments>(null!);

  useFrame(() => {
    if (cubeRef.current) {
      cubeRef.current.rotation.y += 0.001;
    }
  });

  return (
    <lineSegments ref={cubeRef}>
      <edgesGeometry args={[new THREE.BoxGeometry(3, 3, 3)]} />
      <lineBasicMaterial color="gray" linewidth={1} />
    </lineSegments>
  );
}

export default function ThreeDObject() {
  return (
    <div className="w-28 h-28">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }} className="rounded-lg">
        <ambientLight intensity={0.5} />
        <Particles />
        <CubeWireframe />
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}
