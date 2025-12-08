'use client';

import { motion } from 'framer-motion';
import { Database, Cpu, Shield, CheckCircle } from 'lucide-react';

const steps = [
    {
        icon: Database,
        title: "Connect Wallet",
        description: "Link your Solana wallet to access private signals",
        color: "text-cyan-400"
    },
    {
        icon: Cpu,
        title: "AI Analysis",
        description: "Our ZK AI scans mempool and on-chain data in real-time",
        color: "text-purple-400"
    },
    {
        icon: Shield,
        title: "MEV Protection",
        description: "Transactions are encrypted and protected from front-running",
        color: "text-blue-400"
    },
    {
        icon: CheckCircle,
        title: "Execute Trade",
        description: "Trade with confidence knowing your strategy is private",
        color: "text-green-400"
    }
];

export const HowItWorks = () => {
    return (
        <section className="relative z-10 py-24 px-4 bg-gradient-to-b from-transparent via-zinc-950/30 to-transparent">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        The SYNZA Pipeline
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        From wallet connection to protected execution, every step is secured by cryptography.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                            className="relative"
                        >
                            {/* Connection line */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent" />
                            )}

                            <div className="relative p-6 rounded-2xl border border-white/10 bg-black/50 backdrop-blur-sm hover:border-white/20 transition-all group">
                                <motion.div
                                    className={`mb-4 p-4 rounded-xl bg-gradient-to-br from-zinc-900 to-black border border-white/5 w-fit`}
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <step.icon className={`w-8 h-8 ${step.color}`} />
                                </motion.div>

                                <div className="text-sm text-gray-500 mb-2">Step {index + 1}</div>
                                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                <p className="text-gray-400 text-sm">{step.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
