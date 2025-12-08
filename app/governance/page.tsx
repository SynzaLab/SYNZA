'use client';

import { motion } from 'framer-motion';
import { Vote, Users, Shield, Clock, Eye, Scale, ArrowRight, Book } from 'lucide-react';
import Link from 'next/link';

const features = [
    {
        icon: Vote,
        title: "Voting Power",
        desc: "1 SYNZA token = 1 vote. Participate in protocol decisions proportional to your stake.",
        gradient: "from-cyan-500 to-blue-500"
    },
    {
        icon: Book,
        title: "Proposals",
        desc: "Submit and vote on proposals for protocol upgrades, parameter changes, and treasury allocation.",
        gradient: "from-purple-500 to-pink-500"
    },
    {
        icon: Clock,
        title: "Timelock",
        desc: "All approved proposals go through a timelock period before execution for security.",
        gradient: "from-orange-500 to-red-500"
    },
    {
        icon: Eye,
        title: "Transparency",
        desc: "All votes and proposals are recorded on-chain and publicly verifiable.",
        gradient: "from-green-500 to-emerald-500"
    }
];

const governanceAreas = [
    {
        title: "Protocol Upgrades",
        items: [
            "Smart contract improvements",
            "New feature deployments",
            "Security enhancements",
            "Performance optimizations"
        ]
    },
    {
        title: "Economic Parameters",
        items: [
            "Token emission rates",
            "Staking requirements",
            "Fee structures",
            "Reward distributions"
        ]
    },
    {
        title: "Treasury Management",
        items: [
            "Fund allocation",
            "Grant programs",
            "Partnership investments",
            "Ecosystem development"
        ]
    }
];

const process = [
    { step: "1", title: "Proposal Creation", desc: "Token holders submit proposals for community review" },
    { step: "2", title: "Discussion Period", desc: "Community discusses and refines the proposal" },
    { step: "3", title: "Voting Period", desc: "Token holders vote on the proposal (usually 3-7 days)" },
    { step: "4", title: "Timelock", desc: "Approved proposals enter timelock period (48-72 hours)" },
    { step: "5", title: "Execution", desc: "Proposal is executed automatically on-chain" }
];

export default function GovernancePage() {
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
                            className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-cyan-400 rounded-full bg-cyan-950/20 border border-cyan-900/50 backdrop-blur-sm"
                        >
                            <Scale className="w-4 h-4 mr-2" />
                            Decentralized Governance
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                                Governance
                            </span>
                        </h1>

                        <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
                            Vote on protocol proposals and shape the future of SYNZA.
                            Every SYNZA token holder can participate in governing the protocol through transparent, on-chain voting.
                        </p>

                        <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-900/30 to-purple-900/30 border border-cyan-500/30 rounded-full">
                            <Users className="w-4 h-4 text-cyan-400" />
                            <span className="text-cyan-400 font-semibold">Community-Driven Protocol</span>
                        </div>
                    </motion.div>

                    {/* Core Features */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-10 text-center">How It Works</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {features.map((feature, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    whileHover={{ scale: 1.02, y: -5 }}
                                    className="group relative p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/20 transition-all"
                                >
                                    <div className={`inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-gradient-to-r ${feature.gradient} p-0.5`}>
                                        <div className="flex items-center justify-center w-full h-full bg-black rounded-full">
                                            <feature.icon className="w-8 h-8 text-white" />
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-400">{feature.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Governance Areas */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-8 text-center">What Can Be Governed</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {governanceAreas.map((area, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="p-6 bg-gradient-to-br from-cyan-900/20 to-purple-900/10 border border-white/10 rounded-xl"
                                >
                                    <h3 className="text-xl font-bold text-white mb-4">{area.title}</h3>
                                    <ul className="space-y-2">
                                        {area.items.map((item, i) => (
                                            <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                                                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Governance Process */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <div className="bg-gradient-to-r from-cyan-900/20 via-purple-900/20 to-pink-900/20 border border-cyan-500/20 rounded-2xl p-8">
                            <h2 className="text-3xl font-bold text-white mb-8">Governance Process</h2>
                            <div className="space-y-4">
                                {process.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="flex items-start gap-4 p-4 bg-white/5 rounded-xl"
                                    >
                                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                                            {item.step}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                                            <p className="text-sm text-gray-400">{item.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Security */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <div className="bg-gradient-to-r from-green-900/20 via-emerald-900/20 to-teal-900/20 border border-green-500/20 rounded-2xl p-8">
                            <div className="flex items-start gap-4 mb-4">
                                <div className="p-3 rounded-lg bg-green-500/10">
                                    <Shield className="w-8 h-8 text-green-400" />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-bold text-white mb-3">Security & Safety</h2>
                                    <p className="text-gray-300 text-lg leading-relaxed mb-4">
                                        Our governance system is designed with multiple security layers to protect the protocol and token holders:
                                    </p>
                                    <ul className="space-y-2">
                                        <li className="flex items-center gap-2 text-gray-300">
                                            <div className="w-2 h-2 rounded-full bg-green-400" />
                                            Timelock prevents immediate execution of malicious proposals
                                        </li>
                                        <li className="flex items-center gap-2 text-gray-300">
                                            <div className="w-2 h-2 rounded-full bg-green-400" />
                                            Multi-signature guardian system for emergency situations
                                        </li>
                                        <li className="flex items-center gap-2 text-gray-300">
                                            <div className="w-2 h-2 rounded-full bg-green-400" />
                                            Proposal thresholds prevent spam and manipulation
                                        </li>
                                        <li className="flex items-center gap-2 text-gray-300">
                                            <div className="w-2 h-2 rounded-full bg-green-400" />
                                            On-chain verification ensures transparency and auditability
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center bg-gradient-to-r from-cyan-900/30 to-purple-900/30 border border-cyan-500/30 rounded-2xl p-12"
                    >
                        <h2 className="text-3xl font-bold text-white mb-4">Governance Portal</h2>
                        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                            The governance interface will launch with mainnet. Start participating in protocol decisions and shaping the future of SYNZA.
                        </p>
                        <div className="flex gap-4 justify-center flex-wrap">
                            <Link
                                href="/#roadmap"
                                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold rounded-full transition-all hover:shadow-xl hover:shadow-cyan-500/50 hover:scale-105 flex items-center gap-2"
                            >
                                View Roadmap
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <a
                                href="https://synza.gitbook.io/synza-docs/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-full transition-all flex items-center gap-2"
                            >
                                Read Documentation
                                <ArrowRight className="w-5 h-5" />
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}
