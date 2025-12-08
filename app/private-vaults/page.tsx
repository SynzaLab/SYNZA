'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ThreeBackground } from '@/components/three-background';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { VaultLayers } from '@/components/encryption-visualizer';
import { Shield, Lock, Globe, Server, CheckCircle, FileCheck, Key } from 'lucide-react';

export default function PrivateVaultsPage() {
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

            <section className="relative h-screen flex flex-col items-center justify-center px-4">
                <motion.div
                    style={{ opacity: heroOpacity, scale: heroScale }}
                    className="text-center z-10 max-w-5xl"
                >
                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="mb-8">
                        <div className="w-24 h-24 bg-cyan-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-cyan-500/50 shadow-[0_0_50px_rgba(6,182,212,0.3)]">
                            <Shield className="w-12 h-12 text-cyan-400" />
                        </div>
                    </motion.div>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="text-6xl md:text-8xl font-black tracking-tighter mb-6">
                        FORT KNOX FOR THE <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">AI AGE</span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }} className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10 font-light">
                        Zero-exposure storage. Your data remains encrypted at rest, in transit, and even during computation.
                    </motion.p>
                </motion.div>
            </section>

            <section className="py-32 px-4 relative overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <h2 className="text-4xl md:text-5xl font-bold mb-8">Defense in <span className="text-cyan-400">Depth</span></h2>
                            <div className="space-y-8">
                                {[
                                    { title: "Physical Layer", desc: "Data is sharded across decentralized nodes. No single server holds the complete file.", icon: <Server /> },
                                    { title: "Encryption Layer", desc: "AES-256-GCM encryption with client-side keys. We never see your plaintext.", icon: <Lock /> },
                                    { title: "Access Layer", desc: "Time-bound, role-based access tokens verified by smart contracts.", icon: <Key /> }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-6 group">
                                        <div className="mt-1 bg-white/5 p-4 rounded-2xl h-fit group-hover:bg-cyan-500/20 transition-colors">
                                            <div className="text-cyan-400">{item.icon}</div>
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                                            <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative h-[500px] flex items-center justify-center">
                            <div className="absolute inset-0 bg-cyan-500/5 blur-[100px] rounded-full" />
                            <VaultLayers />
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="py-32 bg-white/5 border-y border-white/10 relative">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Global Redundancy</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Your data is replicated across 12,000+ nodes in 45 countries. Indestructible.
                        </p>
                    </motion.div>

                    <div className="relative w-full max-w-4xl mx-auto h-[400px] bg-gradient-to-b from-black/80 to-cyan-950/20 rounded-3xl border border-cyan-500/20 overflow-hidden backdrop-blur-sm">
                        <div className="absolute inset-0 opacity-10">
                            <div className="w-full h-full" style={{
                                backgroundImage: 'linear-gradient(rgba(6,182,212,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.2) 1px, transparent 1px)',
                                backgroundSize: '40px 40px'
                            }} />
                        </div>
                        <div className="absolute top-8 left-16 text-xs text-cyan-400/40 font-mono">N. AMERICA</div>
                        <div className="absolute top-12 right-32 text-xs text-cyan-400/40 font-mono">EUROPE</div>
                        <div className="absolute bottom-20 right-20 text-xs text-cyan-400/40 font-mono">ASIA</div>
                        <div className="absolute bottom-12 left-24 text-xs text-cyan-400/40 font-mono">S. AMERICA</div>
                        {[
                            { top: '25%', left: '15%' }, { top: '30%', left: '20%' }, { top: '35%', left: '18%' },
                            { top: '20%', left: '50%' }, { top: '25%', left: '55%' }, { top: '30%', left: '52%' },
                            { top: '30%', left: '75%' }, { top: '35%', left: '80%' }, { top: '40%', left: '78%' },
                            { top: '60%', left: '25%' }, { top: '65%', left: '28%' },
                            { top: '55%', left: '52%' }, { top: '60%', left: '50%' },
                            { top: '70%', left: '80%' },
                            { top: '45%', left: '45%' }, { top: '50%', left: '70%' }, { top: '40%', left: '35%' },
                            { top: '48%', left: '60%' }, { top: '33%', left: '68%' }, { top: '42%', left: '50%' }
                        ].map((pos, i) => (
                            <motion.div
                                key={i}
                                className="absolute w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.9)]"
                                style={pos}
                                animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                                transition={{ duration: 2 + Math.random() * 1.5, repeat: Infinity, delay: Math.random() * 2 }}
                            />
                        ))}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                            <motion.path
                                d="M 15% 30% Q 35% 20%, 50% 25%"
                                stroke="cyan"
                                strokeWidth="1"
                                fill="none"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                            />
                            <motion.path
                                d="M 50% 25% Q 60% 30%, 75% 35%"
                                stroke="purple"
                                strokeWidth="1"
                                fill="none"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse", delay: 0.5 }}
                            />
                        </svg>
                        <div className="absolute bottom-4 left-4 text-xs text-cyan-400/60 font-mono">🌐 Decentralized Node Network</div>
                        <div className="absolute bottom-4 right-4 text-xs text-cyan-400/60 font-mono"><span className="animate-pulse">●</span> Active Node</div>
                    </div>
                </div>
            </section>

            <section className="py-32 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: "SOC 2 Type II", icon: <FileCheck /> },
                            { label: "HIPAA Compliant", icon: <Shield /> },
                            { label: "GDPR Ready", icon: <Globe /> },
                            { label: "ISO 27001", icon: <CheckCircle /> }
                        ].map((item, i) => (
                            <motion.div key={i} whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }} className="bg-white/5 p-8 rounded-2xl border border-white/10 flex flex-col items-center justify-center gap-4 cursor-pointer transition-colors">
                                <div className="text-cyan-400 w-10 h-10 flex items-center justify-center">{item.icon}</div>
                                <span className="font-bold text-white text-lg">{item.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
