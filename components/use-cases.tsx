'use client';

import { motion } from 'framer-motion';

export const UseCases = () => {
    return (
        <section className="relative z-10 py-24 px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold text-white"
                >
                    Real World Use Cases
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-lg text-gray-400 max-w-2xl mx-auto"
                >
                    From mempool sniping to sandwich attack prevention, SYNZA protects traders
                    on Solana DEXs. Get private AI-powered signals without revealing your strategy
                    to predatory bots.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="pt-4"
                >
                    <button className="px-6 py-3 text-cyan-400 border border-cyan-800/50 rounded-full hover:bg-cyan-950/30 transition-colors">
                        Explore Use Cases →
                    </button>
                </motion.div>
            </div>
        </section>
    );
};
