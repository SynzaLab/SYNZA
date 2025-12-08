'use client';

import { motion } from 'framer-motion';
import { Handshake, Building2, Briefcase, Users, GraduationCap, Rocket, ArrowRight, Mail } from 'lucide-react';

const opportunities = [
    {
        icon: Handshake,
        title: "Strategic Partnerships",
        desc: "Collaborate on technology, research, and go-to-market strategies",
        gradient: "from-purple-500 to-pink-500",
        benefits: [
            "Joint product development",
            "Co-marketing initiatives",
            "Shared research & innovation",
            "Priority access to features"
        ]
    },
    {
        icon: Building2,
        title: "Integration Partners",
        desc: "Integrate SYNZA's MEV protection into your trading platform",
        gradient: "from-cyan-500 to-blue-500",
        benefits: [
            "White-label solutions",
            "API access & support",
            "Custom integrations",
            "Revenue sharing models"
        ]
    },
    {
        icon: GraduationCap,
        title: "Research Collaborations",
        desc: "Partner with us on ZK and AI research initiatives",
        gradient: "from-green-500 to-emerald-500",
        benefits: [
            "Joint research papers",
            "Grant opportunities",
            "Academic partnerships",
            "Knowledge exchange"
        ]
    },
    {
        icon: Briefcase,
        title: "Enterprise Solutions",
        desc: "Custom solutions for institutional trading firms",
        gradient: "from-orange-500 to-red-500",
        benefits: [
            "Dedicated support",
            "Custom SLAs",
            "On-premise deployment",
            "Compliance assistance"
        ]
    }
];

const partners = [
    { name: "DeFi Protocols", desc: "Leading decentralized finance platforms" },
    { name: "Trading Platforms", desc: "Professional trading infrastructure" },
    { name: "Research Institutions", desc: "Universities and research labs" },
    { name: "Infrastructure Providers", desc: "Cloud and node infrastructure" }
];

export default function PartnershipsPage() {
    return (
        <main className="relative min-h-screen bg-black overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-pink-950/20 via-black to-black" />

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
                            className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-pink-400 rounded-full bg-pink-950/20 border border-pink-900/50 backdrop-blur-sm"
                        >
                            <Handshake className="w-4 h-4 mr-2" />
                            Collaborate with SYNZA
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-600">
                                Partnerships
                            </span>
                        </h1>

                        <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
                            Join forces with SYNZA to build the future of private AI trading.
                            We're looking for strategic partners, integrators, researchers, and enterprises.
                        </p>
                    </motion.div>

                    {/* Partnership Opportunities */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-10 text-center">Partnership Opportunities</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {opportunities.map((opp, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    whileHover={{ scale: 1.02, y: -5 }}
                                    className="group relative p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/20 transition-all"
                                >
                                    <div className={`inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-gradient-to-r ${opp.gradient} p-0.5`}>
                                        <div className="flex items-center justify-center w-full h-full bg-black rounded-full">
                                            <opp.icon className="w-8 h-8 text-white" />
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                                        {opp.title}
                                    </h3>
                                    <p className="text-gray-400 mb-6">{opp.desc}</p>

                                    <div className="space-y-2">
                                        {opp.benefits.map((benefit, i) => (
                                            <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                                                <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                                                {benefit}
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Current Partners */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-8 text-center">Partner Categories</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {partners.map((partner, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.05 }}
                                    whileHover={{ scale: 1.03 }}
                                    className="p-6 bg-gradient-to-br from-purple-900/20 to-pink-900/10 border border-white/10 rounded-xl text-center group hover:border-pink-500/30 transition-all"
                                >
                                    <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                                        <Rocket className="w-6 h-6 text-purple-400" />
                                    </div>
                                    <h3 className="font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                                        {partner.name}
                                    </h3>
                                    <p className="text-xs text-gray-400">{partner.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Benefits of Partnering */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <div className="bg-gradient-to-r from-purple-900/20 via-pink-900/20 to-cyan-900/20 border border-purple-500/20 rounded-2xl p-8">
                            <h2 className="text-3xl font-bold text-white mb-6">Why Partner with SYNZA?</h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-4">🚀 Innovation Leadership</h3>
                                    <p className="text-gray-300">
                                        Be at the forefront of ZK and AI technology in the trading space
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-4">💎 Competitive Advantage</h3>
                                    <p className="text-gray-300">
                                        Offer your users cutting-edge MEV protection and private AI trading
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-4">🤝 Strong Community</h3>
                                    <p className="text-gray-300">
                                        Access to our growing ecosystem of developers and traders
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-4">💰 Revenue Opportunities</h3>
                                    <p className="text-gray-300">
                                        Multiple monetization models and revenue sharing options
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
                        className="text-center bg-gradient-to-r from-purple-900/30 via-pink-900/30 to-cyan-900/30 border border-purple-500/30 rounded-2xl p-12"
                    >
                        <h2 className="text-3xl font-bold text-white mb-4">Interested in Partnering?</h2>
                        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                            Let's explore how we can work together to build the future of private AI trading
                        </p>
                        <div className="flex gap-4 justify-center flex-wrap">
                            <a
                                href="mailto:partnerships@synza.io"
                                className="group px-8 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 hover:from-purple-600 hover:via-pink-600 hover:to-cyan-600 text-white font-bold rounded-full transition-all hover:shadow-xl hover:shadow-purple-500/50 hover:scale-105 flex items-center gap-2"
                            >
                                <Mail className="w-5 h-5" />
                                Contact Partnerships Team
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}
