'use client';

import { motion } from 'framer-motion';
import { Server, Coins, TrendingUp, Shield, Cpu, HardDrive, Wifi, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const steps = [
    {
        icon: Coins,
        title: "Stake Tokens",
        desc: "Stake SYNZA tokens to become a verified compute node in the network.",
        color: "cyan"
    },
    {
        icon: Server,
        title: "Run Node Software",
        desc: "Deploy the SYNZA compute node software on your infrastructure.",
        color: "purple"
    },
    {
        icon: Cpu,
        title: "Process Jobs",
        desc: "Receive encrypted AI training jobs and process them securely.",
        color: "pink"
    },
    {
        icon: TrendingUp,
        title: "Earn Rewards",
        desc: "Get paid in tokens for successfully completed training jobs.",
        color: "green"
    }
];

const requirements = [
    { icon: Coins, label: "Minimum stake", value: "10,000 SYNZA tokens" },
    { icon: Cpu, label: "GPU", value: "NVIDIA GPU with CUDA support (recommended)" },
    { icon: HardDrive, label: "RAM", value: "Minimum 32GB (64GB+ recommended)" },
    { icon: HardDrive, label: "Storage", value: "500GB+ SSD for encrypted datasets" },
    { icon: Wifi, label: "Network", value: "Stable internet connection (100Mbps+)" }
];

const rewards = [
    {
        title: "Job Rewards",
        desc: "Earn tokens for each training job you complete. Rewards scale with job complexity.",
        icon: Coins,
        gradient: "from-yellow-500 to-amber-500"
    },
    {
        title: "Uptime Bonuses",
        desc: "Additional rewards for maintaining high uptime and reliability.",
        icon: TrendingUp,
        gradient: "from-green-500 to-emerald-500"
    }
];

export default function ComputeNodesPage() {
    return (
        <main className="relative min-h-screen bg-black overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-purple-950/20 via-black to-black" />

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
                            <Server className="w-4 h-4 mr-2" />
                            Become a Node Provider
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400">
                                Compute Nodes
                            </span>
                        </h1>

                        <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
                            Earn rewards by providing compute resources to the SYNZA network. Run a compute node
                            and participate in training AI models on encrypted data while earning tokens for your contributions.
                        </p>
                    </motion.div>

                    {/* How It Works */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-10 text-center">How It Works</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {steps.map((step, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                    className="relative group"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                                    <div className="relative p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm group-hover:border-purple-500/50 transition-all">
                                        <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 mx-auto">
                                            <step.icon className="w-8 h-8 text-purple-400" />
                                        </div>
                                        <h3 className="text-lg font-bold text-white mb-2 text-center">{step.title}</h3>
                                        <p className="text-sm text-gray-400 text-center">{step.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Requirements */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-8 text-center">Requirements</h2>
                        <div className="bg-gradient-to-r from-purple-900/20 to-cyan-900/20 border border-purple-500/20 rounded-2xl p-8">
                            <div className="grid md:grid-cols-2 gap-6">
                                {requirements.map((req, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.05 }}
                                        className="flex items-start gap-4 p-4 bg-white/5 rounded-xl"
                                    >
                                        <div className="p-2 rounded-lg bg-purple-500/10">
                                            <req.icon className="w-5 h-5 text-purple-400" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-white mb-1">{req.label}</h3>
                                            <p className="text-sm text-gray-400">{req.value}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Earning Potential */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-8 text-center">Earning Potential</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {rewards.map((reward, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    whileHover={{ scale: 1.02, y: -5 }}
                                    className="group p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/20 transition-all"
                                >
                                    <div className={`inline-flex items-center justify-center w-14 h-14 mb-4 rounded-full bg-gradient-to-r ${reward.gradient} p-0.5`}>
                                        <div className="flex items-center justify-center w-full h-full bg-black rounded-full">
                                            <reward.icon className="w-6 h-6 text-white" />
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">{reward.title}</h3>
                                    <p className="text-gray-400">{reward.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Security & Slashing */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <div className="bg-gradient-to-r from-red-900/20 via-orange-900/20 to-yellow-900/20 border border-red-500/20 rounded-2xl p-8">
                            <div className="flex items-start gap-4 mb-6">
                                <div className="p-3 rounded-lg bg-red-500/10">
                                    <Shield className="w-8 h-8 text-red-400" />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-bold text-white mb-3">Security & Slashing</h2>
                                    <p className="text-gray-300 text-lg leading-relaxed">
                                        Nodes that provide incorrect computations or go offline may face slashing penalties.
                                        ZK proofs ensure computational integrity and protect the network from malicious actors.
                                    </p>
                                </div>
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
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Run a Node?</h2>
                        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                            Node setup guide and staking interface launching with mainnet. Join the waitlist to be notified.
                        </p>
                        <div className="flex gap-4 justify-center flex-wrap">
                            <a
                                href="https://synza.gitbook.io/synza-docs/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white font-bold rounded-full transition-all hover:shadow-xl hover:shadow-purple-500/50 hover:scale-105 flex items-center gap-2"
                            >
                                Setup Guide
                                <ArrowRight className="w-5 h-5" />
                            </a>
                            <Link
                                href="/community"
                                className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-full transition-all flex items-center gap-2"
                            >
                                Join Node Operator Community
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}
