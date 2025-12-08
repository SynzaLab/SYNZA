'use client';

import { useEffect, useRef } from 'react';
import type * as THREE from 'three';


export const ThreeBackground = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // Dynamically import Three.js
        import('three').then((THREE) => {
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setClearColor(0x000000, 0);
            containerRef.current?.appendChild(renderer.domElement);

            camera.position.z = 5;

            // Particle system
            const particleCount = 800;
            const particles = new THREE.BufferGeometry();
            const positions = new Float32Array(particleCount * 3);
            const colors = new Float32Array(particleCount * 3);
            const velocities = new Float32Array(particleCount * 3);

            for (let i = 0; i < particleCount * 3; i += 3) {
                positions[i] = (Math.random() - 0.5) * 20;
                positions[i + 1] = (Math.random() - 0.5) * 20;
                positions[i + 2] = (Math.random() - 0.5) * 20;

                // Cyan/Blue color scheme
                const colorVariant = Math.random();
                if (colorVariant < 0.5) {
                    colors[i] = 0.0;
                    colors[i + 1] = 0.8 + Math.random() * 0.2;
                    colors[i + 2] = 1.0;
                } else {
                    colors[i] = 0.5 + Math.random() * 0.5;
                    colors[i + 1] = 0.0 + Math.random() * 0.3;
                    colors[i + 2] = 1.0;
                }

                velocities[i] = (Math.random() - 0.5) * 0.02;
                velocities[i + 1] = (Math.random() - 0.5) * 0.02;
                velocities[i + 2] = (Math.random() - 0.5) * 0.02;
            }

            particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));

            const particleMaterial = new THREE.PointsMaterial({
                size: 0.03,
                vertexColors: true,
                transparent: true,
                opacity: 0.4,
                blending: THREE.AdditiveBlending,
            });

            const particleSystem = new THREE.Points(particles, particleMaterial);
            scene.add(particleSystem);

            // Animation
            let time = 0;
            const animate = () => {
                requestAnimationFrame(animate);
                time += 0.001;

                const positions = particleSystem.geometry.attributes.position.array as Float32Array;

                for (let i = 0; i < particleCount * 3; i += 3) {
                    positions[i] += velocities[i];
                    positions[i + 1] += velocities[i + 1];
                    positions[i + 2] += velocities[i + 2];

                    // Wave effect
                    positions[i + 1] += Math.sin(time + positions[i]) * 0.001;

                    // Boundaries
                    if (Math.abs(positions[i]) > 10) velocities[i] *= -1;
                    if (Math.abs(positions[i + 1]) > 10) velocities[i + 1] *= -1;
                    if (Math.abs(positions[i + 2]) > 10) velocities[i + 2] *= -1;
                }

                particleSystem.geometry.attributes.position.needsUpdate = true;
                particleSystem.rotation.y += 0.0005;

                renderer.render(scene, camera);
            };

            animate();

            // Handle resize
            const handleResize = () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            };

            window.addEventListener('resize', handleResize);

            return () => {
                window.removeEventListener('resize', handleResize);
                containerRef.current?.removeChild(renderer.domElement);
                renderer.dispose();
            };
        });
    }, []);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, rgba(0,30,60,0.3) 0%, rgba(0,0,0,1) 100%)' }}
        />
    );
};
