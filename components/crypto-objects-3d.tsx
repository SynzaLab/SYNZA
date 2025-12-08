'use client';

import { useEffect, useRef, useState } from 'react';
import type * as THREE from 'three';


export const CryptoObjects3D = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [logoFiles, setLogoFiles] = useState<string[]>([]);

    // 1. Отримуємо список файлів
    useEffect(() => {
        fetch('/api/crypto-logos')
            .then(res => res.json())
            .then(data => {
                if (data.logos && data.logos.length > 0) {
                    setLogoFiles(data.logos);
                } else {
                    console.warn('⚠️ API не повернуло логотипів.');
                }
            })
            .catch(err => console.error(err));
    }, []);

    // 2. Three.js логіка
    useEffect(() => {
        if (!containerRef.current || logoFiles.length === 0) return;

        let cleanup: (() => void) | undefined;
        let isCancelled = false;

        import('three').then((THREE) => {
            if (isCancelled) return;

            const scene = new THREE.Scene();
            // Камера
            const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 5000);
            camera.position.z = 120;

            const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

            const updateSize = () => {
                const size = Math.min(window.innerWidth * 0.4, 600);
                renderer.setSize(size, size);
            };
            updateSize();
            renderer.setClearColor(0x000000, 0);

            if (containerRef.current) {
                containerRef.current.innerHTML = '';
                containerRef.current.appendChild(renderer.domElement);
            }

            // --- НАЛАШТУВАННЯ ---
            const CONFIG = {
                particleSize: 0.18,
                scanDensity: 2,
                particlesPerPixel: 10,
                depth: 8.0,
                spread: 0.6,             // Хаотичність хмари
                particleColor: 0xffffff,
                maxParticles: 50000,
            };

            let currentLogoIndex = 0;
            let particlesMesh: THREE.Points | null = null;

            // Буфери для позицій
            const currentPositions = new Float32Array(CONFIG.maxParticles * 3);
            const targetPositions = new Float32Array(CONFIG.maxParticles * 3);
            const startPositions = new Float32Array(CONFIG.maxParticles * 3);

            // Ініціалізація (ховаємо точки далеко)
            for (let i = 0; i < CONFIG.maxParticles * 3; i += 3) {
                currentPositions[i] = 0; currentPositions[i + 1] = 0; currentPositions[i + 2] = 5000;
                targetPositions[i] = 0; targetPositions[i + 1] = 0; targetPositions[i + 2] = 5000;
            }

            let morphProgress = 0;
            let lastChangeTime = Date.now();
            let isMorphing = false;
            let animationFrameId: number;

            // --- ГЕНЕРАЦІЯ ХМАРИ ---
            const generateVolumetricCloud = (imagePath: string): Promise<{ positions: number[] }> => {
                return new Promise((resolve, reject) => {
                    const loader = new THREE.ImageLoader();
                    loader.load(imagePath, (image) => {
                        const canvas = document.createElement('canvas');
                        const ctx = canvas.getContext('2d');
                        if (!ctx) { reject('No context'); return; }

                        const maxSize = 200;
                        const aspect = image.width / image.height;
                        let drawWidth = maxSize;
                        let drawHeight = maxSize;

                        if (aspect > 1) { drawHeight = maxSize / aspect; }
                        else { drawWidth = maxSize * aspect; }

                        canvas.width = maxSize;
                        canvas.height = maxSize;

                        const offsetX = (maxSize - drawWidth) / 2;
                        const offsetY = (maxSize - drawHeight) / 2;

                        ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
                        const imgData = ctx.getImageData(0, 0, maxSize, maxSize);
                        const data = imgData.data;

                        const positions: number[] = [];
                        const scale = 0.5;

                        for (let y = 0; y < maxSize; y += CONFIG.scanDensity) {
                            for (let x = 0; x < maxSize; x += CONFIG.scanDensity) {
                                const index = (y * maxSize + x) * 4;
                                const alpha = data[index + 3];

                                if (alpha > 30) {
                                    const baseX = (x - maxSize / 2) * scale;
                                    const baseY = -(y - maxSize / 2) * scale;

                                    for (let i = 0; i < CONFIG.particlesPerPixel; i++) {
                                        const pZ = (Math.random() - 0.5) * CONFIG.depth;
                                        const jitterX = (Math.random() - 0.5) * CONFIG.spread;
                                        const jitterY = (Math.random() - 0.5) * CONFIG.spread;
                                        const jitterZ = (Math.random() - 0.5) * CONFIG.spread;

                                        positions.push(baseX + jitterX, baseY + jitterY, pZ + jitterZ);
                                    }
                                }
                            }
                        }
                        resolve({ positions });
                    }, undefined, (err) => reject(err));
                });
            };

            // --- ІНІЦІАЛІЗАЦІЯ ---
            const initSystem = async () => {
                if (isCancelled) return;

                const geometry = new THREE.BufferGeometry();
                geometry.setAttribute('position', new THREE.BufferAttribute(currentPositions, 3));

                const colors = new Float32Array(CONFIG.maxParticles * 3);
                const baseColor = new THREE.Color(CONFIG.particleColor);

                for (let i = 0; i < CONFIG.maxParticles; i++) {
                    const randomBrightness = 0.5 + (Math.random() * 0.5);
                    colors[i * 3] = baseColor.r * randomBrightness;
                    colors[i * 3 + 1] = baseColor.g * randomBrightness;
                    colors[i * 3 + 2] = baseColor.b * randomBrightness;
                }
                geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

                const material = new THREE.PointsMaterial({
                    size: CONFIG.particleSize,
                    vertexColors: true,
                    transparent: true,
                    opacity: 0.9,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false,
                });

                particlesMesh = new THREE.Points(geometry, material);
                scene.add(particlesMesh);

                await loadLogo(currentLogoIndex, true);
                animate();
            };

            const loadLogo = async (index: number, immediate = false) => {
                if (isCancelled) return;
                try {
                    const { positions } = await generateVolumetricCloud(logoFiles[index]);

                    for (let i = 0; i < CONFIG.maxParticles * 3; i++) {
                        if (i < positions.length) {
                            targetPositions[i] = positions[i];
                        } else {
                            targetPositions[i] = 0; targetPositions[i + 1] = 0; targetPositions[i + 2] = 5000;
                        }
                    }

                    for (let i = 0; i < CONFIG.maxParticles * 3; i++) {
                        startPositions[i] = currentPositions[i];
                    }

                    if (immediate) {
                        for (let i = 0; i < CONFIG.maxParticles * 3; i++) {
                            currentPositions[i] = targetPositions[i];
                        }
                        if (particlesMesh) particlesMesh.geometry.attributes.position.needsUpdate = true;
                    } else {
                        isMorphing = true;
                        morphProgress = 0;
                        lastChangeTime = Date.now();
                    }
                } catch (error) {
                    console.error('Error loading logo:', error);
                }
            };

            const animate = () => {
                animationFrameId = requestAnimationFrame(animate);
                const now = Date.now();

                // Авто-зміна логотипу (кожні 4.5 сек)
                if (!isMorphing && logoFiles.length > 1) {
                    if (now - lastChangeTime > 4500) {
                        currentLogoIndex = (currentLogoIndex + 1) % logoFiles.length;
                        loadLogo(currentLogoIndex);
                    }
                }

                if (particlesMesh) {
                    // 1. Анімація Морфінгу (плавний переліт точок)
                    if (isMorphing) {
                        const elapsed = (now - lastChangeTime) / 1000;
                        morphProgress = Math.min(elapsed / 2.0, 1);

                        const easing = morphProgress < 0.5
                            ? 2 * morphProgress * morphProgress
                            : 1 - Math.pow(-2 * morphProgress + 2, 2) / 2;

                        if (morphProgress >= 1) {
                            isMorphing = false;
                            lastChangeTime = now;
                        }

                        for (let i = 0; i < CONFIG.maxParticles * 3; i++) {
                            const start = startPositions[i];
                            const target = targetPositions[i];
                            currentPositions[i] = start + (target - start) * easing;
                        }
                        particlesMesh.geometry.attributes.position.needsUpdate = true;
                    }

                    // 2. Анімація Огляду (Обертання)
                    // Використовуємо Math.sin для маятникового руху
                    // Math.PI / 8 = 22.5 градусів (амплітуда)
                    const time = Date.now() * 0.001;

                    // Повільне погойдування вліво-вправо
                    particlesMesh.rotation.y = Math.sin(time * 0.5) * (Math.PI / 8);

                    // Дуже легке погойдування вгору-вниз (для об'єму)
                    particlesMesh.rotation.x = Math.sin(time * 0.3) * (Math.PI / 16);
                }

                renderer.render(scene, camera);
            };

            initSystem();

            window.addEventListener('resize', updateSize);

            cleanup = () => {
                window.removeEventListener('resize', updateSize);
                cancelAnimationFrame(animationFrameId);
                if (containerRef.current && renderer.domElement.parentNode === containerRef.current) {
                    containerRef.current.removeChild(renderer.domElement);
                }
                renderer.dispose();
                if (particlesMesh) {
                    particlesMesh.geometry.dispose();
                    (particlesMesh.material as THREE.Material).dispose();
                }
            };
        });

        return () => {
            isCancelled = true;
            if (cleanup) cleanup();
        };
    }, [logoFiles]);

    if (logoFiles.length === 0) return null;

    return <div ref={containerRef} className="flex items-center justify-center pointer-events-none" />;
};