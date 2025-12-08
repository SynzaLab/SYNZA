'use client';

import { motion } from 'framer-motion';
import { Users, Github, Twitter, MessageSquare, BookOpen, Heart, Code2, FileText, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const channels = [
    {
        name: "X (Twitter)",
        desc: "Follow us for updates, announcements, and community highlights.",
        icon: Twitter,
        link: "https://x.com/SynzaLabs",
        gradient: "from-sky-500 to-blue-500",
        external: true
    },
    {
        name: "GitHub",
        desc: "Contribute to open source code, report issues, and collaborate on development.",
        icon: Github,
        link: "https://github.com/SynzaLab",
        gradient: "from-gray-700 to-gray-900",
        external: true
    },
    {
        name: "Forums",
        desc: "Deep technical discussions, Q&A, and community knowledge base.",
        icon: MessageSquare,
        link: "#",
        gradient: "from-purple-500 to-pink-500",
        comingSoon: true
    }
];

const ways = [
    {
        icon: Code2,
        title: "Contribute Code",
        desc: "Help build the protocol and SDKs"
    },
    {
        icon: Users,
        title: "Run Nodes",
        desc: "Provide compute resources to the network"
    },
    {
        icon: FileText,
        title: "Write Documentation",
        desc: "Help improve developer experience"
    },
    {
        icon: Heart,
        title: "Share Use Cases",
        desc: "Show how you're using SYNZA"
    },
    {
        icon: BookOpen,
        title: "Provide Feedback",
        desc: "Help shape the future of SYNZA"
    }
];

const guidelines = [
    "Be respectful and constructive in all interactions",
    "Follow the code of conduct",
    "Help others learn and grow",
    "Contribute positively to discussions"
];

export default function CommunityPage() {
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
                            className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-cyan-400 rounded-full bg-cyan-950/20 border border-cyan-900/50 backdrop-blur-sm"
                        >
                            <Users className="w-4 h-4 mr-2" />
                            Join the Ecosystem
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-600">
                                SYNZA Community                            </span>
                        </h1>

                        <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
                            Connect with developers, traders, and enthusiasts building the future of private AI trading.
                            Join our community to share ideas, get support, and contribute to the SYNZA ecosystem.
                        </p>
                    </motion.div>

                    {/* Community Channels */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-10 text-center">Join Us</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {channels.map((channel, idx) => (
                                <motion.a
                                    key={idx}
                                    href={channel.link}
                                    target={channel.external ? "_blank" : undefined}
                                    rel={channel.external ? "noopener noreferrer" : undefined}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                    className={`group relative p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm transition-all hover:shadow-xl ${channel.comingSoon ? 'opacity-75 cursor-not-allowed' : 'hover:border-cyan-500/50 hover:shadow-cyan-500/20'
                                        }`}
                                >
                                    {channel.comingSoon && (
                                        <div className="absolute top-4 right-4 px-3 py-1 text-xs font-semibold text-amber-400 bg-amber-900/20 border border-amber-800/50 rounded-full">
                                            Coming Soon
                                        </div>
                                    )}
                                    <div className={`inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-gradient-to-r ${channel.gradient} p-0.5`}>
                                        <div className="flex items-center justify-center w-full h-full bg-black rounded-full">
                                            <channel.icon className="w-8 h-8 text-white" />
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                                        {channel.name}
                                    </h3>
                                    <p className="text-gray-400 mb-4">{channel.desc}</p>
                                    {!channel.comingSoon && (
                                        <span className="inline-flex items-center gap-2 font-semibold text-cyan-400">
                                            Visit {channel.name} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </span>
                                    )}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Get Involved */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-8 text-center">Get Involved</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {ways.map((way, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.05 }}
                                    whileHover={{ scale: 1.02 }}
                                    className="p-6 bg-gradient-to-br from-purple-900/20 to-cyan-900/10 border border-white/10 rounded-xl hover:border-purple-500/30 transition-all group"
                                >
                                    <div className="p-3 rounded-lg bg-purple-500/10 w-fit mb-4">
                                        <way.icon className="w-6 h-6 text-purple-400" />
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                                        {way.title}
                                    </h3>
                                    <p className="text-sm text-gray-400">{way.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Community Guidelines */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-cyan-900/20 via-purple-900/20 to-pink-900/20 border border-cyan-500/20 rounded-2xl p-8 mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-6">Community Guidelines</h2>
                        <p className="text-gray-300 mb-6 text-lg">
                            We're committed to building an inclusive, respectful, and productive community.
                            All members are expected to:
                        </p>
                        <ul className="space-y-3">
                            {guidelines.map((guideline, idx) => (
                                <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-center gap-3 text-gray-300"
                                >
                                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                                    {guideline}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center"
                    >
                        <div className="inline-block p-8 bg-gradient-to-r from-purple-900/30 to-cyan-900/30 border border-purple-500/30 rounded-2xl">
                            <h3 className="text-2xl font-bold text-white mb-4">
                                Ready to Join the Movement?
                            </h3>
                            <p className="text-gray-300 mb-6 max-w-lg">
                                Start contributing to the SYNZA ecosystem today
                            </p>
                            <div className="flex gap-4 justify-center flex-wrap">
                                <a
                                    href="https://x.com/SynzaLabs"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-8 py-4 bg-gradient-to-r from-sky-500 to-blue-500 hover:from-sky-600 hover:to-blue-600 text-white font-bold rounded-full transition-all hover:shadow-xl hover:shadow-sky-500/50 hover:scale-105 flex items-center gap-2"
                                >
                                    <Twitter className="w-5 h-5" />
                                    Follow on X
                                </a>
                                <a
                                    href="https://github.com/SynzaLab"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-full transition-all flex items-center gap-2"
                                >
                                    <Github className="w-5 h-5" />
                                    Star on GitHub
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}
