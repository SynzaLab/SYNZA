'use client';

import { motion } from 'framer-motion';
import { Code, Terminal, Package, Download, FileCode, Github, ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';

const sdks = [
    {
        name: "Python SDK",
        desc: "Full-featured Python library for SYNZA",
        icon: Code,
        features: ["Zero-knowledge proofs", "Encrypted training", "MEV protection"],
        status: "Q1 2025",
        gradient: "from-blue-500 to-cyan-500"
    },
    {
        name: "JavaScript SDK",
        desc: "TypeScript/JavaScript client library",
        icon: FileCode,
        features: ["Web3 integration", "React hooks", "Type safety"],
        status: "Q1 2025",
        gradient: "from-yellow-500 to-orange-500"
    },
    {
        name: "Rust SDK",
        desc: "High-performance Rust library",
        icon: Package,
        features: ["Zero-copy", "Memory safe", "Async runtime"],
        status: "Q2 2025",
        gradient: "from-orange-500 to-red-500"
    }
];

const tools = [
    {
        name: "CLI Tools",
        desc: "Command-line interface for developers",
        icon: Terminal
    },
    {
        name: "Docker Images",
        desc: "Pre-configured compute node images",
        icon: Package
    },
    {
        name: "VS Code Extension",
        desc: "IntelliSense and debugging support",
        icon: Code
    }
];

const features = [
    "Zero-knowledge proof generation and verification",
    "Encrypted AI model training on private data",
    "MEV protection for trading strategies",
    "Compute node management and monitoring",
    "On-chain governance and voting",
    "Token staking and rewards claiming"
];

export default function SDKPage() {
    return (
        <main className="relative min-h-screen bg-black overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/20 via-black to-black" />

            <div className="relative z-10 pt-32 pb-20 px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Hero */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-purple-400 rounded-full bg-purple-950/20 border border-purple-900/50 backdrop-blur-sm"
                        >
                            <Code className="w-4 h-4 mr-2" />
                            Developer Tools
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-cyan-500 to-pink-600">
                                SYNZA SDK
                            </span>
                        </h1>

                        <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
                            Developer tools and libraries for building privacy-preserving AI trading applications.
                            Comprehensive SDKs for Python, JavaScript, Rust, and more.
                        </p>

                        <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-900/30 to-orange-900/30 border border-amber-500/30 rounded-full">
                            <div className="relative flex w-2 h-2">
                                <span className="absolute inline-flex w-full h-full rounded-full opacity-75 animate-ping bg-amber-400"></span>
                                <span className="relative inline-flex w-2 h-2 rounded-full bg-amber-500"></span>
                            </div>
                            <span className="text-amber-400 font-semibold">SDKs Coming Soon</span>
                        </div>
                    </motion.div>

                    {/* SDKs Grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-10 text-center">Available SDKs</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {sdks.map((sdk, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    whileHover={{ scale: 1.03, y: -5 }}
                                    className="group relative p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/20 transition-all"
                                >
                                    <div className={`inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-gradient-to-r ${sdk.gradient} p-0.5`}>
                                        <div className="flex items-center justify-center w-full h-full bg-black rounded-full">
                                            <sdk.icon className="w-8 h-8 text-white" />
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                                        {sdk.name}
                                    </h3>
                                    <p className="text-gray-400 mb-4">{sdk.desc}</p>

                                    <ul className="space-y-2 mb-4">
                                        {sdk.features.map((feature, i) => (
                                            <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                                                <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-4 pt-4 border-t border-white/10">
                                        <span className="inline-flex items-center px-3 py-1 text-xs font-semibold text-amber-400 bg-amber-900/20 border border-amber-800/50 rounded-full">
                                            {sdk.status}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Additional Tools */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-8 text-center">Additional Tools</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {tools.map((tool, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="p-6 bg-gradient-to-br from-purple-900/20 to-cyan-900/10 border border-white/10 rounded-xl group hover:border-cyan-500/30 transition-all"
                                >
                                    <div className="p-3 rounded-lg bg-cyan-500/10 w-fit mb-4">
                                        <tool.icon className="w-6 h-6 text-cyan-400" />
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                                        {tool.name}
                                    </h3>
                                    <p className="text-sm text-gray-400">{tool.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Features */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <div className="bg-gradient-to-r from-purple-900/20 via-cyan-900/20 to-pink-900/20 border border-purple-500/20 rounded-2xl p-8">
                            <h2 className="text-3xl font-bold text-white mb-6">SDK Features</h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                {features.map((feature, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.05 }}
                                        className="flex items-center gap-3 text-gray-300"
                                    >
                                        <div className="w-2 h-2 rounded-full bg-cyan-400" />
                                        {feature}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center bg-gradient-to-r from-purple-900/30 to-cyan-900/30 border border-purple-500/30 rounded-2xl p-12"
                    >
                        <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
                        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                            We're working hard on bringing you the best developer experience.
                            Follow our progress and be the first to know when SDKs launch.
                        </p>
                        <div className="flex gap-4 justify-center flex-wrap">
                            <a
                                href="https://synza.gitbook.io/synza-docs/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold rounded-full transition-all hover:shadow-xl hover:shadow-cyan-500/50 hover:scale-105 flex items-center gap-2"
                            >
                                <Download className="w-5 h-5" />
                                View Documentation
                            </a>
                            <a
                                href="https://github.com/SynzaLab"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-full transition-all flex items-center gap-2"
                            >
                                <Github className="w-5 h-5" />
                                Follow on GitHub
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}
