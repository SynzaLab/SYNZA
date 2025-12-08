'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingUp, Activity, Shield, Sparkles } from 'lucide-react';

export const DashboardPreview = () => {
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
                        Dashboard <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Preview</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        A glimpse into the most advanced encrypted AI training interface
                    </p>
                </motion.div>

                {/* Dashboard Mockup */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative max-w-5xl mx-auto"
                >
                    {/* Coming Soon Badge */}
                    <div className="absolute -top-4 -right-4 z-20 bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg shadow-cyan-500/50 flex items-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        Coming Soon
                    </div>

                    {/* Main Container with glassmorphism */}
                    <div className="relative bg-black/80 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl shadow-cyan-500/20">
                        {/* Header Bar */}
                        <div className="border-b border-white/10 p-6 bg-gradient-to-r from-cyan-950/30 to-purple-950/30">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-1">Model Training Dashboard</h3>
                                    <p className="text-sm text-gray-400">Real-time encrypted computation analytics</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                    <span className="text-sm text-gray-400">Live</span>
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 space-y-6">
                            {/* Top Stats Row */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {/* Total Value */}
                                <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-cyan-500/50 transition-colors">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-sm text-gray-400">Total Encrypted Data</span>
                                        <TrendingUp className="w-5 h-5 text-green-400" />
                                    </div>
                                    <div className="text-3xl font-black text-white mb-2">24.8 TB</div>
                                    <div className="text-sm text-green-400 flex items-center gap-1">
                                        <span>↗</span> +12.4% today
                                    </div>
                                </div>

                                {/* Privacy Score */}
                                <div className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-2xl p-6 border border-cyan-500/30">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-sm text-gray-400">Privacy Score</span>
                                        <Shield className="w-5 h-5 text-cyan-400" />
                                    </div>
                                    <div className="flex items-baseline gap-2 mb-2">
                                        <div className="text-3xl font-black text-white">98</div>
                                        <div className="text-lg text-cyan-400">/100</div>
                                    </div>
                                    <div className="text-sm text-cyan-400">Excellent Security</div>
                                </div>

                                {/* Active Models */}
                                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-sm text-gray-400">Active Training</span>
                                        <Activity className="w-5 h-5 text-purple-400" />
                                    </div>
                                    <div className="text-3xl font-black text-white mb-2">5</div>
                                    <div className="text-sm text-gray-400">Models in progress</div>
                                </div>
                            </div>

                            {/* Training Progress */}
                            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                                <h4 className="text-lg font-bold text-white mb-4">Current Training Session</h4>
                                <div className="space-y-4">
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-gray-400">Healthcare Vision Model v3</span>
                                        <span className="text-cyan-400 font-bold">73%</span>
                                    </div>
                                    <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: "0%" }}
                                            animate={inView ? { width: "73%" } : {}}
                                            transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
                                            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full relative"
                                        >
                                            <div className="absolute inset-0 bg-white/20 animate-pulse" />
                                        </motion.div>
                                    </div>
                                    <div className="flex justify-between text-xs text-gray-500">
                                        <span>Epoch 147/200</span>
                                        <span>Est. 2.3 hours remaining</span>
                                    </div>
                                </div>
                            </div>

                            {/* AI Suggestion */}
                            <div className="bg-gradient-to-r from-purple-900/30 to-cyan-900/30 rounded-2xl p-6 border border-purple-500/30">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                                        <Sparkles className="w-5 h-5 text-purple-400" />
                                    </div>
                                    <div className="flex-1">
                                        <h5 className="text-white font-bold mb-1">AI Recommendation</h5>
                                        <p className="text-sm text-gray-300">
                                            Privacy score optimal. Consider increasing training epochs by 15% for better accuracy without compromising security.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-cyan-500/20 blur-3xl -z-10 opacity-50" />
                </motion.div>
            </div>
        </section>
    );
};
