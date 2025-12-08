'use client';

import { motion } from 'framer-motion';
import { Check, Circle } from 'lucide-react';

const roadmapItems = [
    {
        quarter: "Q1 2025",
        title: "Foundation",
        items: [
            { text: "Token launch on pump.fun", done: true },
            { text: "Website & documentation", done: true },
            { text: "Community building", done: false }
        ]
    },
    {
        quarter: "Q2 2025",
        title: "Alpha Release",
        items: [
            { text: "Basic MEV protection layer", done: false },
            { text: "Signal dashboard prototype", done: false },
            { text: "Whitelist access", done: false }
        ]
    },
    {
        quarter: "Q3 2025",
        title: "Beta Network",
        items: [
            { text: "ZK-proof integration", done: false },
            { text: "AI pattern recognition engine", done: false },
            { text: "Node operator program", done: false }
        ]
    },
    {
        quarter: "Q4 2025",
        title: "Mainnet",
        items: [
            { text: "Full decentralized network", done: false },
            { text: "DAO governance launch", done: false },
            { text: "CEX listings", done: false }
        ]
    }
];

export const Roadmap = () => {
    return (
        <section className="relative z-10 py-24 px-4 bg-gradient-to-b from-transparent via-zinc-950/50 to-transparent">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold text-white text-center mb-4"
                >
                    Roadmap
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-center text-gray-400 mb-16 max-w-2xl mx-auto"
                >
                    Building the future of private trading intelligence, one quarter at a time.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {roadmapItems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 rounded-2xl border border-white/10 bg-black/50 backdrop-blur-sm"
                        >
                            <div className="text-sm text-cyan-400 font-medium mb-2">{item.quarter}</div>
                            <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                            <ul className="space-y-3">
                                {item.items.map((subItem, subIndex) => (
                                    <li key={subIndex} className="flex items-start gap-2 text-sm">
                                        {subItem.done ? (
                                            <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                        ) : (
                                            <Circle className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
                                        )}
                                        <span className={subItem.done ? "text-gray-300" : "text-gray-500"}>
                                            {subItem.text}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
