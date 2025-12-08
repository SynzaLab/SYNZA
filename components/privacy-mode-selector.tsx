'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Zap, Gauge } from 'lucide-react';

const modes = [
    {
        id: 'maximum',
        name: 'Maximum',
        subtitle: 'Government-Grade',
        icon: <Shield className="w-8 h-8" />,
        color: 'from-purple-500 to-pink-500',
        features: [
            'Military-grade 2048-bit encryption',
            'Multi-party computation (MPC)',
            'Hardware security module (HSM)',
            'Compliance: HIPAA, GDPR, SOC 2',
            'Dedicated node allocation',
            'Priority support 24/7'
        ],
        price: '500 SYN/month'
    },
    {
        id: 'enterprise',
        name: 'Enterprise',
        subtitle: 'Balanced Performance',
        icon: <Gauge className="w-8 h-8" />,
        color: 'from-cyan-500 to-blue-500',
        features: [
            'Standard 2048-bit encryption',
            'Shared secure computation',
            'Cloud-based key management',
            'Compliance: GDPR, SOC 2',
            'Shared node pools',
            'Email support (24h response)'
        ],
        price: '200 SYN/month',
        popular: true
    },
    {
        id: 'standard',
        name: 'Standard',
        subtitle: 'Cost-Efficient',
        icon: <Zap className="w-8 h-8" />,
        color: 'from-green-500 to-emerald-500',
        features: [
            '1024-bit encryption',
            'Basic FHE operations',
            'Software key management',
            'Standard privacy guarantees',
            'Public node network',
            'Community support'
        ],
        price: '50 SYN/month'
    }
];

export const PrivacyModeSelector = () => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="relative py-32 px-4 bg-gradient-to-b from-black via-purple-950/10 to-black overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                        Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Privacy Level</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Fine-tune your security and performance balance with customizable encryption tiers
                    </p>
                </motion.div>

                {/* Mode Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {modes.map((mode, index) => (
                        <motion.div
                            key={mode.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="relative group"
                        >
                            {/* Popular Badge */}
                            {mode.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                                    Most Popular
                                </div>
                            )}

                            <div className={`relative bg-white/5 rounded-3xl p-8 border ${mode.popular ? 'border-cyan-500/50' : 'border-white/10'
                                } hover:border-cyan-500/50 transition-all duration-300 h-full flex flex-col ${mode.popular ? 'scale-105' : ''
                                }`}>
                                {/* Icon */}
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${mode.color} bg-opacity-20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    <div className="text-white">
                                        {mode.icon}
                                    </div>
                                </div>

                                {/* Header */}
                                <div className="mb-6">
                                    <h3 className="text-2xl font-black text-white mb-1">{mode.name}</h3>
                                    <p className="text-sm text-gray-400">{mode.subtitle}</p>
                                </div>

                                {/* Price */}
                                <div className="mb-6 pb-6 border-b border-white/10">
                                    <div className="text-3xl font-black text-white mb-1">{mode.price}</div>
                                    <p className="text-sm text-gray-400">per organization</p>
                                </div>

                                {/* Features */}
                                <ul className="space-y-3 flex-1 mb-8">
                                    {mode.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                                            <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${mode.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                                                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA Button */}
                                <button className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${mode.popular
                                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105'
                                        : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                                    }`}>
                                    Get Started
                                </button>

                                {/* Glow Effect */}
                                {mode.popular && (
                                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20 blur-2xl -z-10 opacity-50" />
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Note */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.6 }}
                    className="text-center mt-12 text-sm text-gray-400"
                >
                    <p>All plans include unlimited team members, API access, and ZK proof verification.</p>
                    <p className="mt-2">Need a custom plan? <a href="/contact" className="text-cyan-400 hover:text-cyan-300 underline">Contact us</a></p>
                </motion.div>
            </div>
        </section>
    );
};
