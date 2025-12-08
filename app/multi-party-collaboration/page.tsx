'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ThreeBackground } from '@/components/three-background';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { NetworkGraph } from '@/components/encryption-visualizer';
import { Users, Upload, Network, Share2, Shield, Globe, Scale, Building2, EyeOff, Lock } from 'lucide-react';

export default function MultiPartyCollaborationPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

    return (
        <main ref={containerRef} className="min-h-screen bg-black text-white selection:bg-cyan-500/30 overflow-x-hidden">
            <ThreeBackground />
            <Header />

            {/* --- HERO SECTION --- */}
            <section className="relative h-screen flex flex-col items-center justify-center px-4">
                <motion.div
                    style={{ opacity: heroOpacity, scale: heroScale }}
                    className="text-center z-10 max-w-5xl"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="mb-8"
                    >
                        <div className="w-24 h-24 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-purple-500/50 shadow-[0_0_50px_rgba(168,85,247,0.3)]">
                            <Users className="w-12 h-12 text-purple-400" />
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-5xl md:text-8xl font-black tracking-tighter mb-6"
                    >
                        COLLABORATE WITHOUT <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-500">REVEALING</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10 font-light"
                    >
                        Train powerful AI models on combined datasets from multiple organizations.
                        <span className="text-white font-bold"> Zero raw data sharing.</span> 100% privacy preservation.
                    </motion.p>
                </motion.div>
            </section>

            {/* --- NETWORK GRAPH VISUALIZATION --- */}
            <section className="py-32 px-4 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold mb-8">The <span className="text-purple-400">Blind</span> Compute Hub</h2>
                            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                Traditional collaboration requires a trusted third party or complex legal agreements.
                                SYNZA replaces trust with cryptography.
                            </p>
                            <ul className="space-y-6">
                                {[
                                    { title: "Input Privacy", desc: "Inputs are encrypted before they leave your server.", icon: <Lock /> },
                                    { title: "Output Privacy", desc: "Only the final model weights are revealed to authorized parties.", icon: <EyeOff /> },
                                    { title: "No Single Point of Failure", desc: "MPC protocols distribute computation across multiple nodes.", icon: <Network /> }
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-4">
                                        <div className="mt-1 bg-purple-500/10 p-2 rounded-lg h-fit">
                                            <div className="text-purple-400 w-5 h-5">{item.icon}</div>
                                        </div>
                                        <div>
                                            <h4 className="text-white font-bold text-lg">{item.title}</h4>
                                            <p className="text-gray-500">{item.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-black/50 rounded-3xl border border-white/10 p-8 relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-purple-500/5 blur-[80px]" />
                            <NetworkGraph />
                            <div className="text-center mt-8 text-sm text-gray-500">
                                Real-time visualization of active MPC nodes
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* --- CASE STUDY --- */}
            <section className="py-32 bg-white/5 border-y border-white/10">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Case Study: Oncology Consortium</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            How 5 competing hospitals trained a breakthrough cancer detection model without sharing a single patient record.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { step: "01", title: "The Problem", desc: "Hospitals couldn't share MRI scans due to HIPAA and competitive concerns, limiting dataset size." },
                            { step: "02", title: "The Solution", desc: "Each hospital ran a local SYNZA node. Weights were aggregated securely using MPC." },
                            { step: "03", title: "The Result", desc: "A model with 99.8% accuracy, trained on 5x more data than any single hospital possessed." }
                        ].map((card, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="bg-black/40 p-8 rounded-3xl border border-white/10 relative overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 p-20 bg-cyan-500/5 rounded-full blur-[50px] group-hover:bg-cyan-500/10 transition-colors" />
                                <div className="text-6xl font-black text-white/5 mb-4">{card.step}</div>
                                <h3 className="text-2xl font-bold text-white mb-4 relative z-10">{card.title}</h3>
                                <p className="text-gray-400 relative z-10">{card.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- USE CASES GRID --- */}
            <section className="py-32 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">Ideal For</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "Healthcare", desc: "Hospital consortiums", icon: <Shield /> },
                            { title: "Finance", desc: "Fraud detection pools", icon: <Building2 /> },
                            { title: "Research", desc: "Global data pooling", icon: <Globe /> },
                            { title: "Government", desc: "Intelligence sharing", icon: <Scale /> }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.05 }}
                                className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
                            >
                                <div className="text-purple-400 mb-4 w-10 h-10 flex items-center justify-center bg-purple-500/10 rounded-lg">
                                    {item.icon}
                                </div>
                                <h3 className="font-bold text-white text-lg mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-400">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
