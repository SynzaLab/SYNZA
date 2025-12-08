'use client';

import { motion } from 'framer-motion';
import { Footer } from '@/components/footer';
import { BackgroundParticles } from '@/components/background-particles';
import { HowItWorks } from '@/components/how-it-works';

export default function Architecture() {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-blue-500/30">
            <BackgroundParticles />

            <main className="relative z-10 pt-24 pb-12">
                <div className="max-w-4xl mx-auto px-6 text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
                    >
                        Network <span className="text-blue-500">Architecture</span>
                    </motion.h1>
                    <p className="text-xl text-gray-400">
                        A deep dive into the SYNZA Protocol stack.
                    </p>
                </div>

                {/* Reusing the HowItWorks component as a base visualization */}
                <HowItWorks />

                <div className="max-w-4xl mx-auto px-6 py-16 space-y-16">
                    <section className="space-y-6">
                        <h2 className="text-3xl font-bold text-white">Technical Stack</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                <h3 className="text-xl font-bold text-blue-400 mb-4">Layer 1: Settlement</h3>
                                <p className="text-gray-400">
                                    Solana Blockchain serves as the settlement layer for all trades and state transitions. High throughput and low latency are essential for our real-time MEV protection.
                                </p>
                            </div>
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                <h3 className="text-xl font-bold text-purple-400 mb-4">Layer 2: ZK-Compute</h3>
                                <p className="text-gray-400">
                                    A decentralized network of nodes that generate Zero-Knowledge proofs for trade validity and AI signals. This layer ensures privacy without sacrificing verification.
                                </p>
                            </div>
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                <h3 className="text-xl font-bold text-cyan-400 mb-4">Layer 3: AI Engine</h3>
                                <p className="text-gray-400">
                                    Off-chain AI models analyze mempool data in real-time to detect MEV threats and identify profitable trading patterns.
                                </p>
                            </div>
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                <h3 className="text-xl font-bold text-green-400 mb-4">Layer 4: Application</h3>
                                <p className="text-gray-400">
                                    The user interface and SDKs that allow traders and developers to interact with the protocol seamlessly.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="text-center py-12 border-t border-white/10">
                        <p className="text-gray-500 uppercase tracking-widest text-sm mb-4">Coming Soon</p>
                        <h2 className="text-2xl font-bold text-white mb-4">Full Technical Whitepaper</h2>
                        <p className="text-gray-400 max-w-lg mx-auto mb-8">
                            We are finalizing the comprehensive technical documentation detailing our ZK-circuits and consensus mechanism.
                        </p>
                        <button className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-medium transition-colors">
                            Join Waitlist for Whitepaper
                        </button>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}
