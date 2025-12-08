'use client';

import { motion } from 'framer-motion';

const stats = [
    { value: "$2.3B", label: "MEV extracted in 2024" },
    { value: "47%", label: "Trades front-run daily" },
    { value: "<10ms", label: "Signal latency" },
    { value: "100%", label: "Private analysis" }
];

export const Stats = () => {
    return (
        <section className="relative z-10 py-16 px-4 border-y border-white/5">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center"
                        >
                            <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">
                                {stat.value}
                            </div>
                            <div className="text-sm text-gray-500">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
