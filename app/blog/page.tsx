'use client';

import { motion } from 'framer-motion';
import { Footer } from '@/components/footer';
import { BackgroundParticles } from '@/components/background-particles';
import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import { articles } from '@/lib/blog-data';

export default function Blog() {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-green-500/30">
            <BackgroundParticles />

            <main className="relative z-10 pt-24 pb-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-20">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
                        >
                            Latest <span className="text-green-400">Insights</span>
                        </motion.h1>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            Exploring the intersection of zero-knowledge cryptography, decentralized AI, and the future of private trading.
                        </p>
                    </div>

                    <div className="grid gap-8">
                        {articles.map((article, i) => (
                            <motion.article
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 hover:border-green-500/30 transition-all hover:bg-white/10"
                            >
                                <div className="flex flex-col md:flex-row h-full">
                                    {/* Image Placeholder / Gradient */}
                                    <div className={`w-full md:w-1/3 h-64 md:h-auto bg-gradient-to-br ${article.gradient} relative overflow-hidden`}>
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                                        {/* Abstract shapes */}
                                        <div className="absolute top-0 left-0 w-full h-full opacity-30 mix-blend-overlay">
                                            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white rounded-full blur-3xl" />
                                            <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-black rounded-full blur-3xl" />
                                        </div>
                                    </div>

                                    <div className="p-8 md:p-12 flex-1 flex flex-col justify-center space-y-4">
                                        <div className="flex items-center gap-4 text-sm text-gray-400">
                                            <span className="px-3 py-1 rounded-full bg-white/10 text-white font-medium">
                                                {article.category}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Calendar className="w-4 h-4" /> {article.date}
                                            </span>
                                        </div>
                                        <h2 className="text-2xl md:text-3xl font-bold text-white group-hover:text-green-400 transition-colors">
                                            {article.title}
                                        </h2>
                                        <p className="text-lg text-gray-400 line-clamp-2">
                                            {article.desc}
                                        </p>

                                        <div className="pt-4">
                                            <Link
                                                href={`/blog/${article.slug}`}
                                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold hover:bg-green-400 transition-colors"
                                            >
                                                Read Article <ArrowRight className="w-5 h-5" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
