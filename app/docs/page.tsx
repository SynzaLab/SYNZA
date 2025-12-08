'use client';

import { motion } from 'framer-motion';
import { BookOpen, Code, Zap, Blocks, ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';

const quickStartItems = [
    {
        title: "Quick Start Guide",
        desc: "Get up and running with SYNZA in minutes. Learn the basics of private AI trading.",
        icon: Zap,
        color: "cyan"
    },
    {
        title: "API Reference",
        desc: "Complete API documentation for all SYNZA endpoints and methods.",
        icon: Code,
        color: "purple"
    }
];

const coreConceptsm = [
    { title: "ZK Trading Signals", desc: "How to generate and use zero-knowledge trading signals" },
    { title: "MEV Protection", desc: "Understanding front-running prevention and private transactions" },
    { title: "AI Model Training", desc: "Train AI models on encrypted trading data" },
    { title: "Node Operations", desc: "Running and managing compute infrastructure" }
];

const sdkTools = [
    { name: "Python SDK", desc: "Full-featured Python library for SYNZA", status: "Coming Soon" },
    { name: "JavaScript SDK", desc: "TypeScript/JavaScript client library", status: "Coming Soon" },
    { name: "CLI Tools", desc: "Command-line interface for developers", status: "Coming Soon" },
    { name: "Docker Images", desc: "Pre-configured compute node images", status: "Coming Soon" }
];

const examples = [
    "Generate AI trading signals on encrypted data",
    "Build MEV-protected trading strategies",
    "Integrate SYNZA into existing trading pipelines",
    "Deploy compute nodes on cloud infrastructure"
];

export default function DocsPage() {
    return (
        <main className="relative min-h-screen bg-black overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/20 via-black to-black" />

            <div className="relative z-10 pt-32 pb-20 px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Hero Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-cyan-400 rounded-full bg-cyan-950/20 border border-cyan-900/50 backdrop-blur-sm"
                        >
                            <BookOpen className="w-4 h-4 mr-2" />
                            Developer Documentation
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                                Build on SYNZA
                            </span>
                        </h1>

                        <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
                            Comprehensive documentation for building on the SYNZA protocol. Learn how to integrate
                            private AI trading, deploy compute nodes, and leverage our SDK.
                        </p>

                        <div className="flex gap-4 justify-center">
                            <a
                                href="https://synza.gitbook.io/synza-docs/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold rounded-full transition-all hover:shadow-xl hover:shadow-cyan-500/50 hover:scale-105 flex items-center gap-2"
                            >
                                Open Full Documentation
                                <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </a>
                            <Link
                                href="/sdk"
                                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-bold rounded-full transition-all flex items-center gap-2"
                            >
                                Download SDK
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </motion.div>

                    {/* Getting Started */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-8 text-center">Getting Started</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {quickStartItems.map((item, idx) => (
                                <motion.a
                                    key={idx}
                                    href="https://synza.gitbook.io/synza-docs/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    whileHover={{ scale: 1.02, y: -5 }}
                                    className={`group p-8 rounded-2xl border backdrop-blur-sm transition-all hover:shadow-xl ${item.color === 'cyan'
                                            ? 'bg-cyan-900/20 border-cyan-800/50 hover:shadow-cyan-500/20'
                                            : 'bg-purple-900/20 border-purple-800/50 hover:shadow-purple-500/20'
                                        }`}
                                >
                                    <div className={`mb-4 p-3 rounded-lg w-fit ${item.color === 'cyan' ? 'bg-cyan-900/30' : 'bg-purple-900/30'}`}>
                                        <item.icon className={`w-8 h-8 ${item.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'}`} />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-400 mb-4">{item.desc}</p>
                                    <span className={`inline-flex items-center gap-2 font-semibold ${item.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'}`}>
                                        Read Guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Core Concepts */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-8">Core Concepts</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            {coreConceptsm.map((concept, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-cyan-500/30 transition-all group cursor-pointer"
                                >
                                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                                        • {concept.title}
                                    </h3>
                                    <p className="text-sm text-gray-400">{concept.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* SDKs & Tools */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-8">SDKs & Tools</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {sdkTools.map((sdk, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="p-6 bg-gradient-to-r from-purple-900/20 to-cyan-900/10 border border-white/10 rounded-xl"
                                >
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h3 className="text-xl font-bold text-white mb-2">{sdk.name}</h3>
                                            <p className="text-gray-400 text-sm mb-3">{sdk.desc}</p>
                                            <span className="inline-flex items-center px-3 py-1 text-xs font-semibold text-amber-400 bg-amber-900/20 border border-amber-800/50 rounded-full">
                                                {sdk.status}
                                            </span>
                                        </div>
                                        <Blocks className="w-8 h-8 text-purple-400" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Examples & Tutorials */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-cyan-900/20 via-purple-900/20 to-pink-900/20 border border-cyan-500/20 rounded-2xl p-8"
                    >
                        <h2 className="text-3xl font-bold text-white mb-6">Examples & Tutorials</h2>
                        <ul className="space-y-3 mb-8">
                            {examples.map((example, idx) => (
                                <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-center gap-3 text-gray-300"
                                >
                                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                                    {example}
                                </motion.li>
                            ))}
                        </ul>
                        <a
                            href="https://synza.gitbook.io/synza-docs/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-colors"
                        >
                            View Full Documentation <ExternalLink className="w-4 h-4" />
                        </a>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}
