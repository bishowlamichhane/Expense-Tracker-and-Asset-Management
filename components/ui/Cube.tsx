"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const SimpleCubeWithParticles = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // SCENE, CAMERA, RENDERER
    const scene = new THREE.Scene();
    scene.background = null; 
    const camera = new THREE.PerspectiveCamera(30, currentMount.clientWidth / currentMount.clientHeight, 1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); 
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    currentMount.appendChild(renderer.domElement);

    // CUBE
    const cubeGeometry = new THREE.BoxGeometry(2, 2, 2);
    const cubeMaterial = new THREE.MeshBasicMaterial({
      color: 0x808080, // Gray color for the cube
      wireframe: true,
    });
    const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
    scene.add(cube);

    // PARTICLES
    const particleCount = 2000;
    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 10;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
      color: 0xcccccc, // Light gray/white for particles
      size: 0.05,
      blending: THREE.AdditiveBlending,
      transparent: true,
      sizeAttenuation: true
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // ANIMATION
    let frameId: number;
    const animate = () => {
      // Rotate the cube
      cube.rotation.x += 0.005;
      cube.rotation.y += 0.005;
      
      // Rotate the particles
      particles.rotation.y += 0.0005;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      const width = currentMount.clientWidth;
      const height = currentMount.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
      if (currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      cube.geometry.dispose();
      particlesGeometry.dispose();
      if (Array.isArray(cube.material)) {
        cube.material.forEach(material => material.dispose());
      } else {
        cube.material.dispose();
      }
      particlesMaterial.dispose();
      scene.clear();
    };

  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        width: '70px',
        height: '70px',
        position: 'absolute',
        top: '50%',
        
        left: '50%',
        transform: 'translate(-50%, -50%)',
      }}
    />
  );
};

export default SimpleCubeWithParticles;