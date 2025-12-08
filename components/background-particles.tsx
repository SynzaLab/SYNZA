'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export const BackgroundParticles = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    // Type 1: Small particles (like before) - Slow drift
    const type1 = Array.from({ length: 40 }).map((_, i) => ({
        id: `t1-${i}`,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 2,
        duration: Math.random() * 20 + 20, // Slow
        delay: Math.random() * 5,
    }));

    // Type 2: Medium circles - Slightly faster, random directions
    const type2 = Array.from({ length: 15 }).map((_, i) => ({
        id: `t2-${i}`,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 20 + 10, // 10-30px
        duration: Math.random() * 15 + 10, // Medium
        delay: Math.random() * 5,
    }));

    // Type 3: Large circles - Faster, random directions
    const type3 = Array.from({ length: 8 }).map((_, i) => ({
        id: `t3-${i}`,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 40 + 40, // 40-80px
        duration: Math.random() * 10 + 8, // Fast
        delay: Math.random() * 5,
    }));

    // Type 4: Largest circles - Very fast fly-by
    const type4 = Array.from({ length: 5 }).map((_, i) => ({
        id: `t4-${i}`,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 100 + 100, // 100-200px
        duration: Math.random() * 5 + 5, // Very Fast
        delay: Math.random() * 5,
    }));

    // Helper to generate random path
    const getRandomPath = (range: number) => {
        return [
            0,
            Math.random() * range - range / 2,
            Math.random() * range - range / 2,
            Math.random() * range - range / 2,
            0
        ];
    };

    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-black">
            {/* Type 4: Largest - Fast Fly-by */}
            {type4.map((circle) => (
                <motion.div
                    key={circle.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${circle.x}%`,
                        top: `${circle.y}%`,
                        width: circle.size,
                        height: circle.size,
                        border: '3px solid rgba(34, 211, 238, 0.4)',
                        background: 'radial-gradient(circle, rgba(34, 211, 238, 0.15) 0%, transparent 70%)',
                        boxShadow: '0 0 40px rgba(34, 211, 238, 0.2)',
                    }}
                    animate={{
                        x: ['-100vw', '100vw'], // Fly across screen
                        y: [0, Math.random() * 200 - 100],
                        opacity: [0, 0.6, 0.6, 0],
                    }}
                    transition={{
                        duration: circle.duration,
                        repeat: Infinity,
                        ease: "linear",
                        delay: circle.delay,
                        repeatDelay: Math.random() * 5, // Random pause before next fly-by
                    }}
                />
            ))}

            {/* Type 3: Large - Random Movement */}
            {type3.map((circle) => (
                <motion.div
                    key={circle.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${circle.x}%`,
                        top: `${circle.y}%`,
                        width: circle.size,
                        height: circle.size,
                        border: '2px solid rgba(34, 211, 238, 0.3)',
                        background: 'radial-gradient(circle, rgba(34, 211, 238, 0.1) 0%, transparent 70%)',
                        boxShadow: '0 0 20px rgba(34, 211, 238, 0.15)',
                    }}
                    animate={{
                        x: getRandomPath(300),
                        y: getRandomPath(300),
                        scale: [1, 1.2, 0.8, 1],
                        opacity: [0.3, 0.7, 0.3],
                    }}
                    transition={{
                        duration: circle.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: circle.delay,
                    }}
                />
            ))}

            {/* Type 2: Medium - Random Movement */}
            {type2.map((circle) => (
                <motion.div
                    key={circle.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${circle.x}%`,
                        top: `${circle.y}%`,
                        width: circle.size,
                        height: circle.size,
                        border: '1px solid rgba(34, 211, 238, 0.3)',
                        background: 'rgba(34, 211, 238, 0.05)',
                    }}
                    animate={{
                        x: getRandomPath(150),
                        y: getRandomPath(150),
                        opacity: [0.2, 0.5, 0.2],
                    }}
                    transition={{
                        duration: circle.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: circle.delay,
                    }}
                />
            ))}

            {/* Type 1: Small - Slow Drift */}
            {type1.map((particle) => (
                <motion.div
                    key={particle.id}
                    className="absolute rounded-full bg-cyan-400"
                    style={{
                        left: `${particle.x}%`,
                        top: `${particle.y}%`,
                        width: particle.size,
                        height: particle.size,
                        opacity: Math.random() * 0.4 + 0.2,
                    }}
                    animate={{
                        x: getRandomPath(50),
                        y: getRandomPath(50),
                        opacity: [0.2, 0.6, 0.2],
                    }}
                    transition={{
                        duration: particle.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: particle.delay,
                    }}
                />
            ))}

            {/* Floating orbs */}
            {[...Array(3)].map((_, i) => (
                <motion.div
                    key={`orb-${i}`}
                    className="absolute rounded-full blur-3xl"
                    style={{
                        left: `${25 + i * 25}%`,
                        top: `${20 + i * 20}%`,
                        width: 400,
                        height: 400,
                        background: 'radial-gradient(circle, rgba(34, 211, 238, 0.15) 0%, transparent 70%)',
                    }}
                    animate={{
                        x: [0, 80, 0],
                        y: [0, 50, 0],
                        scale: [1, 1.3, 1],
                    }}
                    transition={{
                        duration: 25 + i * 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60" />
        </div>
    );
};
