'use client';

import { motion } from 'framer-motion';
import { Footer } from '@/components/footer';
import { BackgroundParticles } from '@/components/background-particles';

export default function VisionMission() {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-purple-500/30">
            <BackgroundParticles />

            <main className="relative z-10 max-w-4xl mx-auto px-6 py-24 space-y-24">
                {/* Hero Section */}
                <section className="space-y-8 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold tracking-tight"
                    >
                        Vision & <span className="text-purple-400">Mission</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto"
                    >
                        Democratizing institutional-grade trading intelligence.
                    </motion.p>
                </section>

                {/* Vision */}
                <section className="space-y-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-cyan-400">Our Vision</h2>
                    <div className="prose prose-invert prose-lg max-w-none">
                        <p>
                            We envision a crypto market where information asymmetry is eliminated. A future where a retail trader with a laptop has the same execution quality and privacy protection as a billion-dollar hedge fund. We believe that privacy is not just a feature, but a fundamental requirement for a fair and efficient market.
                        </p>
                    </div>
                </section>

                {/* Mission */}
                <section className="space-y-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-purple-400">Our Mission</h2>
                    <div className="prose prose-invert prose-lg max-w-none">
                        <p>
                            SYNZA's mission is to build the most secure, private, and profitable trading infrastructure on Solana. We are dedicated to:
                        </p>
                        <ul className="mt-6 space-y-4 list-none pl-0">
                            {[
                                { title: "Protecting Traders", desc: "Eliminating MEV extraction and front-running for everyone." },
                                { title: "Verifiable Intelligence", desc: "Providing AI signals that are mathematically proven, not just promised." },
                                { title: "Decentralization", desc: "Ensuring no single entity controls the flow of information or execution." },
                                { title: "Open Access", desc: "Making advanced trading tools available to anyone with a wallet." }
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
                                    <div className="w-2 h-2 mt-2.5 rounded-full bg-purple-400 shrink-0" />
                                    <div>
                                        <strong className="text-white block text-lg">{item.title}</strong>
                                        <span className="text-gray-400">{item.desc}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Core Principles */}
                <section className="space-y-8 pb-24">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Core Principles</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            { title: "Privacy by Design", desc: "Data is encrypted before it leaves your device." },
                            { title: "Trustless Verification", desc: "Don't trust, verify. Everything is proven with ZK." },
                            { title: "Community First", desc: "Governance and rewards are driven by the DAO." },
                            { title: "Radical Transparency", desc: "Open source code and auditable smart contracts." }
                        ].map((item, i) => (
                            <div key={i} className="p-6 border-l-2 border-purple-500 bg-purple-500/5">
                                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-gray-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
