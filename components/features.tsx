'use client';

import { motion } from 'framer-motion';
import { Lock, Cpu, ShieldAlert, Network } from 'lucide-react';

const features = [
    {
        title: "ZK-Signals",
        description: "Zero-Knowledge trading intelligence that keeps your strategy private.",
        icon: Lock,
        color: "text-purple-400",
        bg: "bg-purple-900/20",
        border: "border-purple-800/50",
        shadowColor: "shadow-purple-500/20"
    },
    {
        title: "AI Pattern Recognition",
        description: "Machine learning on-chain analysis to detect profitable movements.",
        icon: Cpu,
        color: "text-cyan-400",
        bg: "bg-cyan-900/20",
        border: "border-cyan-800/50",
        shadowColor: "shadow-cyan-500/20"
    },
    {
        title: "Anti-MEV Engine",
        description: "Transaction protection layer to prevent front-running attacks.",
        icon: ShieldAlert,
        color: "text-red-400",
        bg: "bg-red-900/20",
        border: "border-red-800/50",
        shadowColor: "shadow-red-500/20"
    },
    {
        title: "Decentralized Node Network",
        description: "Distributed compute power ensuring 100% uptime and censorship resistance.",
        icon: Network,
        color: "text-green-400",
        bg: "bg-green-900/20",
        border: "border-green-800/50",
        shadowColor: "shadow-green-500/20"
    }
];

export const Features = () => {
    return (
        <section className="relative z-10 py-24 px-4">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold text-white text-center mb-4"
                >
                    Core Technology
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-center text-gray-400 mb-16 max-w-2xl mx-auto"
                >
                    Built on the intersection of advanced cryptography and distributed AI systems.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.02, y: -5 }}
                            className={`group p-6 rounded-2xl border backdrop-blur-sm transition-all hover:shadow-xl ${feature.bg} ${feature.border} ${feature.shadowColor}`}
                        >
                            <motion.div
                                className={`mb-4 p-3 rounded-lg w-fit ${feature.bg}`}
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.6 }}
                            >
                                <feature.icon className={`w-8 h-8 ${feature.color}`} />
                            </motion.div>
                            <h3 className="text-xl font-bold mb-2 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                                {feature.title}
                            </h3>
                            <p className="text-gray-400">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
