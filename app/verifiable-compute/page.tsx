'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ThreeBackground } from '@/components/three-background';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ZKProofFlow } from '@/components/encryption-visualizer';
import { ShieldCheck, FileCode, CheckCircle, Scale, Globe, Users, Server, Cpu, FileKey, Fingerprint } from 'lucide-react';

export default function VerifiableComputePage() {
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
                        <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/50 shadow-[0_0_50px_rgba(34,197,94,0.3)]">
                            <ShieldCheck className="w-12 h-12 text-green-400" />
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-6xl md:text-9xl font-black tracking-tighter mb-6"
                    >
                        DON'T TRUST. <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-500">VERIFY.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10 font-light"
                    >
                        Zero-Knowledge Proof-of-Training (ZK-PoT).
                        Mathematically prove that your model was trained on the exact dataset specified, without revealing a single byte of data.
                    </motion.p>
                </motion.div>
            </section>

            {/* --- ZK PROOF FLOW VISUALIZATION --- */}
            <section className="py-32 px-4 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold mb-8">The <span className="text-green-400">Truth</span> Machine</h2>
                            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                In a world of deepfakes and black-box AI, provenance is everything.
                                SYNZA generates a succinct cryptographic proof (SNARK) for every training run.
                            </p>
                            <ul className="space-y-6">
                                {[
                                    { title: "Input Integrity", desc: "Proves the model saw the exact data hash committed on-chain.", icon: <Fingerprint /> },
                                    { title: "Compute Correctness", desc: "Proves the training algorithm was executed without modification.", icon: <Cpu /> },
                                    { title: "Zero Leakage", desc: "The proof reveals absolutely nothing about the input data itself.", icon: <FileKey /> }
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-4">
                                        <div className="mt-1 bg-green-500/10 p-2 rounded-lg h-fit">
                                            <div className="text-green-400 w-5 h-5">{item.icon}</div>
                                        </div>
                                        <div>
                                            <h4 className="text-white font-bold text-lg">{item.title}</h4>
                                            <p className="text-gray-500">{item.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-white/5 rounded-3xl border border-white/10 p-12 flex items-center justify-center"
                        >
                            <ZKProofFlow />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* --- PROOF ANATOMY --- */}
            <section className="py-32 bg-white/5 border-y border-white/10">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Anatomy of a Proof</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            What does a ZK-SNARK actually look like? It's a tiny cryptographic artifact that certifies massive computation.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="bg-black/80 p-6 rounded-xl border border-white/10 font-mono text-xs text-green-400 overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-4 text-white/20 font-bold text-4xl">JSON</div>
                            <pre>{`{
  "proof": {
    "a": ["0x123...", "0x456..."],
    "b": [["0x789...", "0xabc..."], ...],
    "c": ["0xdef...", "0x012..."]
  },
  "inputs": [
    "0xhash_of_dataset",
    "0xhash_of_model_weights",
    "0xaccuracy_score"
  ]
}`}</pre>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold mb-4">Succinct & Verifiable</h3>
                            <p className="text-gray-400 mb-6">
                                Regardless of whether the training took 1 hour or 1 month, the proof is always small (few KB) and can be verified in milliseconds on Ethereum.
                            </p>
                            <div className="flex gap-4">
                                <div className="bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                                    <div className="text-xs text-gray-500 uppercase">Proof Size</div>
                                    <div className="text-xl font-bold text-white">~288 Bytes</div>
                                </div>
                                <div className="bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                                    <div className="text-xs text-gray-500 uppercase">Verify Cost</div>
                                    <div className="text-xl font-bold text-white">~200k Gas</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- TRUSTLESS SCENARIOS --- */}
            <section className="py-32 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">Trustless Scenarios</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "Regulatory Audit", desc: "Prove compliance without revealing trade secrets.", icon: <Scale /> },
                            { title: "Model Marketplace", desc: "Buyers verify model origin before paying.", icon: <Globe /> },
                            { title: "Multi-Party", desc: "Ensure partners contributed honest data.", icon: <Users /> },
                            { title: "Decentralized AI", desc: "Run inference on untrusted nodes safely.", icon: <Server /> }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -5 }}
                                className="bg-gradient-to-b from-white/5 to-transparent p-6 rounded-2xl border border-white/10 text-center group"
                            >
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400 group-hover:text-green-400 group-hover:bg-green-500/10 transition-all">
                                    {item.icon}
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-400">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
