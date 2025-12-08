'use client';

import { motion } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';
import Link from 'next/link';

export const CTASection = () => {
    return (
        <section className="relative z-10 py-24 px-4">
            <div className="max-w-4xl mx-auto text-center space-y-8">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold text-white"
                >
                    Stop Losing to MEV Bots.
                    <br />
                    <span className="text-cyan-400">Start Trading Smart.</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-lg text-gray-400 max-w-2xl mx-auto"
                >
                    Join the first decentralized network for private trading signals.
                    Protect your strategies, maximize your profits, and build the future of DeFi.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link href="/login" className="group px-8 py-4 text-lg font-bold text-black bg-white rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95 flex items-center gap-2">
                        <span>Get Whitelist Access</span>
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <Link href="/whitepaper" className="px-8 py-4 text-lg font-medium text-white border border-gray-800 rounded-full hover:bg-gray-900 hover:border-gray-700 transition-colors flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        <span>Read Whitepaper</span>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};
