'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ThreeBackground } from '@/components/three-background';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { BlackBoxVisualizer, FHEProcessTimeline } from '@/components/encryption-visualizer';
import { Shield, Lock, Cpu, Server, CheckCircle, Zap, TrendingUp, Globe, ChevronDown, Database } from 'lucide-react';

export default function EncryptedTrainingPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

    return (
        <main ref={containerRef} className="min-h-screen bg-black text-white selection:bg-cyan-500/30 overflow-x-hidden">
            <ThreeBackground />
            <Header />

            {/* --- IMMERSIVE HERO --- */}
            <section className="relative h-screen flex flex-col items-center justify-center px-4">
                <motion.div
                    style={{ opacity: heroOpacity, scale: heroScale }}
                    className="text-center z-10 max-w-5xl"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="mb-8 relative inline-block"
                    >
                        <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-cyan-100 to-cyan-900 filter drop-shadow-[0_0_30px_rgba(6,182,212,0.5)]">
                            ENCRYPTED<br />TRAINING
                        </h1>
                        {/* Glitch Effect Layers */}
                        <div className="absolute inset-0 text-6xl md:text-9xl font-black tracking-tighter text-cyan-500 opacity-30 animate-pulse translate-x-1 translate-y-1 -z-10">
                            ENCRYPTED<br />TRAINING
                        </div>
                        <div className="absolute inset-0 text-6xl md:text-9xl font-black tracking-tighter text-purple-500 opacity-30 animate-pulse -translate-x-1 -translate-y-1 -z-10">
                            ENCRYPTED<br />TRAINING
                        </div>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-light leading-relaxed"
                    >
                        Train AI models on <span className="text-cyan-400 font-semibold">ciphertext</span>.
                        Zero decryption. Zero exposure.
                        The future of secure computation is here.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="flex flex-col md:flex-row gap-6 justify-center"
                    >
                        <button className="px-8 py-4 bg-cyan-500 text-black font-bold text-lg rounded-full hover:bg-cyan-400 transition-all shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:shadow-[0_0_50px_rgba(6,182,212,0.6)]">
                            Start Training Now
                        </button>
                        <button className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold text-lg rounded-full hover:bg-white/10 transition-all backdrop-blur-sm">
                            Read Technical Paper
                        </button>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cyan-500/50"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <ChevronDown className="w-10 h-10" />
                </motion.div>
            </section>

            {/* --- THE BLACK BOX VISUALIZATION --- */}
            <section className="py-32 px-4 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">The Black Box <span className="text-cyan-400">Paradox</span></h2>
                            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                Traditional AI training requires decrypting data, exposing it to the cloud provider.
                                SYNZA changes the paradigm. We treat the computation environment as a true black box.
                            </p>
                            <ul className="space-y-6">
                                {[
                                    { title: "Homomorphic Encryption", desc: "Mathematical operations on encrypted data produce encrypted results." },
                                    { title: "Verifiable Privacy", desc: "Mathematically proven that no data leakage occurred." },
                                    { title: "Hardware Agnostic", desc: "Run on any GPU cluster without trusting the hardware owner." }
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-4">
                                        <div className="mt-1 bg-cyan-500/10 p-2 rounded-lg h-fit">
                                            <Shield className="w-5 h-5 text-cyan-400" />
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
                        >
                            <BlackBoxVisualizer />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* --- INTERACTIVE PROCESS --- */}
            <section className="py-32 bg-gradient-to-b from-black via-cyan-950/10 to-black border-y border-white/5">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">How It Works</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            A seamless pipeline that ensures your data remains your data, from start to finish.
                        </p>
                    </motion.div>

                    <FHEProcessTimeline />
                </div>
            </section>

            {/* --- PERFORMANCE METRICS --- */}
            <section className="py-32 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-32 bg-cyan-500/10 blur-[100px] rounded-full" />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold mb-6">Breaking the Speed Barrier</h2>
                                <p className="text-gray-400 mb-8">
                                    Historically, FHE was too slow for practical AI. SYNZA's proprietary acceleration layer and ZK-rollups reduce overhead to negligible levels.
                                </p>

                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-white font-bold">Standard FHE</span>
                                            <span className="text-red-400">100x Slower</span>
                                        </div>
                                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: "10%" }}
                                                transition={{ duration: 1.5 }}
                                                className="h-full bg-red-500/50"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-white font-bold">SYNZA Accelerated</span>
                                            <span className="text-cyan-400">1.2x Overhead</span>
                                        </div>
                                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: "85%" }}
                                                transition={{ duration: 1.5 }}
                                                className="h-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { label: "Training Speed", val: "98%", icon: <Zap className="text-yellow-400" /> },
                                    { label: "Accuracy Loss", val: "0.0%", icon: <TrendingUp className="text-green-400" /> },
                                    { label: "Model Size", val: "Unlimited", icon: <Database className="text-purple-400" /> },
                                    { label: "Nodes Active", val: "1,240+", icon: <Globe className="text-blue-400" /> }
                                ].map((stat, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ scale: 1.05 }}
                                        className="bg-black/40 p-6 rounded-2xl border border-white/10 backdrop-blur-sm"
                                    >
                                        <div className="mb-3">{stat.icon}</div>
                                        <div className="text-3xl font-bold text-white mb-1">{stat.val}</div>
                                        <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- EXPANDED USE CASES --- */}
            <section className="py-32 px-4 bg-black">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">Industry Applications</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Healthcare",
                                desc: "Train diagnostic models on patient records across multiple hospitals without ever sharing the raw data.",
                                tags: ["HIPAA Compliant", "Multi-Hospital"],
                                color: "from-green-500/20 to-emerald-900/20"
                            },
                            {
                                title: "Finance",
                                desc: "Detect fraud patterns by pooling transaction data from competing banks while keeping customer identities secret.",
                                tags: ["Anti-Fraud", "Zero-Knowledge"],
                                color: "from-blue-500/20 to-indigo-900/20"
                            },
                            {
                                title: "Defense",
                                desc: "Analyze satellite imagery and intelligence feeds on untrusted public cloud infrastructure securely.",
                                tags: ["Top Secret", "Cloud Agnostic"],
                                color: "from-red-500/20 to-orange-900/20"
                            }
                        ].map((card, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="group relative h-[400px] rounded-3xl border border-white/10 overflow-hidden"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
                                    <div className="mb-auto">
                                        <div className="flex gap-2 mb-4">
                                            {card.tags.map(tag => (
                                                <span key={tag} className="text-xs font-bold px-2 py-1 bg-white/10 rounded-md text-white/80">{tag}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <h3 className="text-3xl font-bold text-white mb-4 group-hover:translate-y-[-10px] transition-transform duration-300">{card.title}</h3>
                                    <p className="text-gray-400 group-hover:text-white transition-colors duration-300">
                                        {card.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
