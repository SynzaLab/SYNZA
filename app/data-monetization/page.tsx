'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ThreeBackground } from '@/components/three-background';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { RevenueCalculator } from '@/components/encryption-visualizer';
import { Coins, TrendingUp, ShieldCheck, Globe, ArrowRight, Wallet, BarChart3, Lock, Key } from 'lucide-react';

export default function DataMonetizationPage() {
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
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6">
                            TURN DATA INTO AN <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">ASSET CLASS</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10 font-light">
                            Monetize your proprietary datasets without ever exposing the raw information.
                            The world's first <span className="text-white font-bold">Zero-Knowledge Data Marketplace</span>.
                        </p>
                        <div className="flex flex-col md:flex-row gap-6 justify-center">
                            <button className="px-8 py-4 bg-white text-black font-bold text-lg rounded-full hover:bg-gray-200 transition-all flex items-center gap-2 mx-auto md:mx-0">
                                <Wallet className="w-5 h-5" /> Connect Wallet
                            </button>
                            <button className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold text-lg rounded-full hover:bg-white/10 transition-all">
                                View Marketplace
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            </section>

            {/* --- REVENUE CALCULATOR --- */}
            <section className="py-32 px-4 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">Calculate Your <span className="text-green-400">Potential</span></h2>
                            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                Your data is valuable. Stop giving it away for free.
                                SYNZA's marketplace connects you with AI researchers hungry for high-quality, encrypted datasets.
                            </p>
                            <ul className="space-y-6">
                                {[
                                    { title: "Passive Income", desc: "List once, earn royalties every time your data is used for training." },
                                    { title: "Granular Control", desc: "Set price per epoch, per model, or subscription access." },
                                    { title: "Instant Settlement", desc: "Smart contracts distribute payments immediately upon compute verification." }
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-4">
                                        <div className="mt-1 bg-green-500/10 p-2 rounded-lg h-fit">
                                            <Coins className="w-5 h-5 text-green-400" />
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
                            <RevenueCalculator />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* --- MARKETPLACE TICKER --- */}
            <section className="py-20 bg-white/5 border-y border-white/10 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 mb-10">
                    <h2 className="text-3xl font-bold flex items-center gap-3">
                        <BarChart3 className="text-cyan-400" /> Live Market Activity
                    </h2>
                </div>

                {/* Infinite Scroll Ticker */}
                <div className="flex gap-8 animate-scroll whitespace-nowrap">
                    {[...Array(10)].map((_, i) => (
                        <div key={i} className="inline-block bg-black/50 border border-white/10 rounded-xl p-4 min-w-[300px]">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-cyan-400 font-mono text-sm">TX#{Math.floor(Math.random() * 9000) + 1000}</span>
                                <span className="text-gray-500 text-xs">2 min ago</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <div>
                                    <div className="text-white font-bold">Healthcare Dataset v2</div>
                                    <div className="text-xs text-gray-400">Training Access</div>
                                </div>
                                <div className="text-green-400 font-bold">
                                    +{Math.floor(Math.random() * 5000)} SYN
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* --- SOVEREIGN OWNERSHIP --- */}
            <section className="py-32 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-4xl md:text-6xl font-bold mb-6">Sovereign Ownership</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                            You don't just "upload" data. You grant cryptographic access rights.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "You Hold Keys", desc: "Encryption keys never leave your secure environment.", icon: <Key className="w-8 h-8 text-yellow-400" /> },
                            { title: "Revoke Anytime", desc: "Kill access instantly. The data becomes useless ciphertext.", icon: <Lock className="w-8 h-8 text-red-400" /> },
                            { title: "Trace Usage", desc: "See exactly which models were trained on your data.", icon: <Globe className="w-8 h-8 text-blue-400" /> }
                        ].map((card, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-cyan-500/50 transition-all group"
                            >
                                <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                    {card.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">{card.title}</h3>
                                <p className="text-gray-400">{card.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
