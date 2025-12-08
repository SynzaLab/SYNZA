'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ThreeBackground } from '@/components/three-background';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ShoppingBag, ShieldCheck, TrendingUp, Globe, Coins, Star, Scale, Stethoscope, LineChart, MessageSquare, Scan, Zap, Award, Users } from 'lucide-react';

export default function ModelMarketplacePage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

    return (
        <main ref={containerRef} className="min-h-screen bg-black text-white selection:bg-cyan-500/30 overflow-x-hidden">
            <ThreeBackground />
            <Header />

            {/* --- HERO SECTION --- */}
            <section className="relative h-screen flex flex-col items-center justify-center px-4">
                <motion.div
                    style={{ opacity: heroOpacity, scale: heroScale }}
                    className="text-center z-10 max-w-5xl"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="mb-8"
                    >
                        <div className="w-24 h-24 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-yellow-500/50 shadow-[0_0_50px_rgba(234,179,8,0.3)]">
                            <ShoppingBag className="w-12 h-12 text-yellow-400" />
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-6xl md:text-8xl font-black tracking-tighter mb-6"
                    >
                        THE VERIFIED <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-cyan-500">MODEL ECONOMY</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10 font-light"
                    >
                        Buy and sell AI models with cryptographic proof of training integrity.
                        Every model comes with <span className="text-white font-bold">ZK verification</span>.
                    </motion.p>

                    <div className="flex flex-col md:flex-row gap-6 justify-center">
                        <button className="px-8 py-4 bg-yellow-500 text-black font-bold text-lg rounded-full hover:bg-yellow-400 transition-all flex items-center gap-2 mx-auto md:mx-0 shadow-[0_0_30px_rgba(234,179,8,0.4)]">
                            <ShoppingBag className="w-5 h-5" /> Browse Models
                        </button>
                        <button className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold text-lg rounded-full hover:bg-white/10 transition-all">
                            List Your Model
                        </button>
                    </div>
                </motion.div>
            </section>

            {/* --- FEATURED MODELS --- */}
            <section className="py-32 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-bold mb-12">🔥 Trending This Week</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                name: "MediScan Pro v3",
                                category: "Healthcare",
                                price: "2,500 SYN",
                                accuracy: "99.8%",
                                sales: 142,
                                rating: 4.9,
                                icon: <Stethoscope className="w-6 h-6" />
                            },
                            {
                                name: "FraudGuard Neural",
                                category: "Finance",
                                price: "3,200 SYN",
                                accuracy: "98.2%",
                                sales: 98,
                                rating: 4.8,
                                icon: <LineChart className="w-6 h-6" />
                            },
                            {
                                name: "SentiMax LLM",
                                category: "NLP",
                                price: "1,800 SYN",
                                accuracy: "96.5%",
                                sales: 205,
                                rating: 5.0,
                                icon: <MessageSquare className="w-6 h-6" />
                            }
                        ].map((model, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10, borderColor: "rgba(6,182,212,0.5)" }}
                                className="bg-white/5 rounded-3xl border border-white/10 p-6 cursor-pointer group transition-all"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="w-12 h-12 bg-yellow-500/10 rounded-xl flex items-center justify-center text-yellow-400">
                                        {model.icon}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                        <span className="text-sm font-bold text-white">{model.rating}</span>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-2">{model.name}</h3>
                                <p className="text-sm text-gray-500 mb-4">{model.category}</p>

                                <div className="flex items-center gap-2 mb-4">
                                    <ShieldCheck className="w-4 h-4 text-cyan-400" />
                                    <span className="text-xs text-cyan-400 font-bold">ZK VERIFIED</span>
                                </div>

                                <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                                    <div className="bg-black/40 p-2 rounded-lg">
                                        <div className="text-xs text-gray-500">Accuracy</div>
                                        <div className="font-bold text-white">{model.accuracy}</div>
                                    </div>
                                    <div className="bg-black/40 p-2 rounded-lg">
                                        <div className="text-xs text-gray-500">Sales</div>
                                        <div className="font-bold text-white">{model.sales}</div>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center pt-4 border-t border-white/10">
                                    <div>
                                        <div className="text-xs text-gray-500">Price</div>
                                        <div className="text-xl font-bold text-white">{model.price}</div>
                                    </div>
                                    <button className="px-4 py-2 bg-cyan-500 text-black font-bold rounded-full hover:bg-cyan-400 transition-all group-hover:scale-110">
                                        Buy
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- MARKETPLACE FEATURES --- */}
            <section className="py-32 bg-white/5 border-y border-white/10">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "ZK Verification", desc: "Cryptographic proofs of training integrity.", icon: <ShieldCheck className="text-cyan-400" /> },
                            { title: "Smart Escrow", desc: "Automated, trustless payment processing.", icon: <Coins className="text-yellow-400" /> },
                            { title: "Community Ratings", desc: "User reviews for quality assurance.", icon: <Star className="text-purple-400" /> },
                            { title: "Flexible Licensing", desc: "Commercial or research use options.", icon: <Scale className="text-green-400" /> }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-black/40 p-6 rounded-2xl border border-white/10 hover:bg-white/5 transition-colors"
                            >
                                <div className="w-12 h-12 bg-black/50 rounded-xl flex items-center justify-center mb-4 border border-white/5">
                                    {item.icon}
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-400">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- FOR SELLERS --- */}
            <section className="py-32 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold mb-8">Turn Models Into <span className="text-yellow-400">Revenue</span></h2>
                            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                You trained it. You own it. Now monetize it on the world's first verified model marketplace.
                            </p>
                            <ul className="space-y-6">
                                {[
                                    "Flexible Pricing: Set one-time or subscription pricing models",
                                    "Automatic Verification: Include ZK proofs for instant buyer trust",
                                    "Global Reach: Access a worldwide audience of AI developers",
                                    "Automated Payments: Receive payments instantly via smart contracts"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-gray-300">
                                        <div className="mt-1 w-6 h-6 bg-yellow-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                                            <div className="w-2 h-2 rounded-full bg-yellow-500" />
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-gradient-to-br from-yellow-900/10 to-transparent rounded-3xl p-8 border border-yellow-500/20 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-32 bg-yellow-500/10 blur-[100px] rounded-full" />
                            <div className="relative z-10 text-center">
                                <Award className="w-20 h-20 text-yellow-400 mx-auto mb-6" />
                                <div className="text-5xl font-black text-white mb-2">$2.4M</div>
                                <div className="text-gray-400 mb-8">Total earnings by sellers this month</div>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="bg-black/40 p-4 rounded-xl">
                                        <div className="text-2xl font-bold text-white">1,240</div>
                                        <div className="text-xs text-gray-500">Models Listed</div>
                                    </div>
                                    <div className="bg-black/40 p-4 rounded-xl">
                                        <div className="text-2xl font-bold text-white">845</div>
                                        <div className="text-xs text-gray-500">Active Sellers</div>
                                    </div>
                                    <div className="bg-black/40 p-4 rounded-xl">
                                        <div className="text-2xl font-bold text-white">4.8</div>
                                        <div className="text-xs text-gray-500">Avg Rating</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* --- CATEGORIES --- */}
            <section className="py-32 bg-black">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Browse by Category</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { title: "Healthcare", icon: <Stethoscope />, count: "120+ Models", color: "from-green-500/20 to-emerald-900/20" },
                            { title: "Finance", icon: <LineChart />, count: "85+ Models", color: "from-blue-500/20 to-indigo-900/20" },
                            { title: "NLP", icon: <MessageSquare />, count: "200+ Models", color: "from-purple-500/20 to-pink-900/20" },
                            { title: "Vision", icon: <Scan />, count: "150+ Models", color: "from-cyan-500/20 to-blue-900/20" }
                        ].map((cat, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className={`relative overflow-hidden bg-gradient-to-br ${cat.color} p-8 rounded-2xl border border-white/10 text-center cursor-pointer group`}
                            >
                                <div className="text-cyan-400 mb-4 flex justify-center group-hover:scale-110 transition-transform">{cat.icon}</div>
                                <h3 className="font-bold text-white text-lg mb-1">{cat.title}</h3>
                                <p className="text-xs text-gray-500">{cat.count}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
