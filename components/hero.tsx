'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import Link from 'next/link';

const words = [
    "Private.",
    "Verifiable.",
    "Intelligence.",
    "Secure.",
    "Decentralized.",
    "Profitable."
];

export const Hero = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % words.length);
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    const getPrevIndex = (index: number) => (index - 1 + words.length) % words.length;
    const getNextIndex = (index: number) => (index + 1) % words.length;

    return (
        <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-5xl mx-auto space-y-8"
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="inline-flex items-center px-4 py-2 space-x-2 text-sm font-medium text-cyan-400 rounded-full bg-cyan-950/20 border border-cyan-900/50 backdrop-blur-sm"
                >
                    <span className="relative flex w-2 h-2">
                        <span className="absolute inline-flex w-full h-full rounded-full opacity-75 animate-ping bg-cyan-400"></span>
                        <span className="relative inline-flex w-2 h-2 rounded-full bg-cyan-500"></span>
                    </span>
                    <span>Live on Solana Blockchain</span>
                </motion.div>

                {/* Revolving Word Carousel */}
                <div className="relative h-32 sm:h-40 md:h-48 lg:h-56 flex items-center justify-center overflow-hidden">
                    <div className="relative flex items-center justify-center w-full">
                        {/* Previous Word (Left, faded) */}
                        <motion.div
                            key={`prev-${currentIndex}`}
                            initial={{ x: -200, opacity: 0 }}
                            animate={{ x: -150, opacity: 0.2, scale: 0.7 }}
                            exit={{ x: -300, opacity: 0 }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                            className="absolute text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-600 to-gray-500"
                        >
                            {words[getPrevIndex(currentIndex)]}
                        </motion.div>

                        {/* Current Word (Center, full opacity) */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ y: 50, opacity: 0, scale: 0.8 }}
                                animate={{ y: 0, opacity: 1, scale: 1 }}
                                exit={{ y: -50, opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 z-10"
                            >
                                {words[currentIndex]}
                            </motion.div>
                        </AnimatePresence>

                        {/* Next Word (Right, faded) */}
                        <motion.div
                            key={`next-${currentIndex}`}
                            initial={{ x: 200, opacity: 0 }}
                            animate={{ x: 150, opacity: 0.2, scale: 0.7 }}
                            exit={{ x: 300, opacity: 0 }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                            className="absolute text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-600 to-gray-500"
                        >
                            {words[getNextIndex(currentIndex)]}
                        </motion.div>
                    </div>
                </div>

                <p className="max-w-3xl mx-auto text-lg text-gray-400 sm:text-xl md:text-2xl font-light leading-relaxed">
                    The ZK AI network for MEV protection and trading signals on Solana.
                    <br />
                    Unlock profitable trades without ever exposing your strategy.
                </p>

                <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
                    <Link href="/login" className="group relative px-8 py-4 text-lg font-bold text-black bg-white rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 hover:shadow-xl hover:shadow-cyan-500/50">
                        <span className="relative z-10 flex items-center gap-2">
                            Start Building <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                        </span>
                    </Link>

                    <Link href="/what-is-synza" className="px-8 py-4 text-lg font-medium text-gray-300 transition-all border border-gray-800 rounded-full hover:bg-white/5 hover:border-gray-700 flex items-center justify-center">
                        Learn More
                    </Link>
                </div>
            </motion.div>
        </section>
    );
};
