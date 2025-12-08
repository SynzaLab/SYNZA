'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Unlock, Cpu, Database, ArrowRight, ShieldCheck } from 'lucide-react';

export const BlackBoxVisualizer = () => {
    return (
        <div className="relative w-full h-[400px] flex items-center justify-center overflow-hidden bg-black/50 rounded-3xl border border-white/10">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
            <motion.div
                className="relative w-48 h-48 bg-black border border-cyan-500/50 rounded-2xl shadow-[0_0_50px_rgba(6,182,212,0.2)] flex items-center justify-center z-10"
                animate={{
                    boxShadow: ["0 0 20px rgba(6,182,212,0.1)", "0 0 60px rgba(6,182,212,0.4)", "0 0 20px rgba(6,182,212,0.1)"],
                    borderColor: ["rgba(6,182,212,0.3)", "rgba(6,182,212,0.8)", "rgba(6,182,212,0.3)"]
                }}
                transition={{ duration: 3, repeat: Infinity }}
            >
                <div className="absolute inset-0 bg-cyan-500/5 rounded-2xl" />
                <Cpu className="w-16 h-16 text-cyan-400" />
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-cyan-400 rounded-full"
                        animate={{
                            x: [0, (Math.random() - 0.5) * 100],
                            y: [0, (Math.random() - 0.5) * 100],
                            opacity: [1, 0]
                        }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                    />
                ))}
            </motion.div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/3 h-20 flex items-center">
                <motion.div className="w-full h-0.5 bg-gradient-to-r from-transparent to-cyan-500/50" />
                {[...Array(3)].map((_, i) => (
                    <motion.div
                        key={`in-${i}`}
                        className="absolute right-0 top-1/2 -translate-y-1/2"
                        initial={{ x: -200, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.6, ease: "linear" }}
                    >
                        <div className="bg-white/10 p-2 rounded-lg border border-white/20 backdrop-blur-sm">
                            <Lock className="w-4 h-4 text-purple-400" />
                        </div>
                    </motion.div>
                ))}
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-20 flex items-center justify-end">
                <motion.div className="w-full h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent" />
                {[...Array(3)].map((_, i) => (
                    <motion.div
                        key={`out-${i}`}
                        className="absolute left-0 top-1/2 -translate-y-1/2"
                        initial={{ x: 0, opacity: 1 }}
                        animate={{ x: 200, opacity: 0 }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.6, ease: "linear" }}
                    >
                        <div className="bg-white/10 p-2 rounded-lg border border-white/20 backdrop-blur-sm">
                            <Lock className="w-4 h-4 text-cyan-400" />
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export const FHEProcessTimeline = () => {
    const steps = [
        { icon: <Database />, title: "Input Data", desc: "Raw sensitive data", color: "text-gray-400" },
        { icon: <Lock />, title: "Encryption", desc: "Client-side locking", color: "text-purple-400" },
        { icon: <Cpu />, title: "Blind Compute", desc: "Training on ciphertext", color: "text-cyan-400" },
        { icon: <ShieldCheck />, title: "Result", desc: "Encrypted model", color: "text-purple-400" },
        { icon: <Unlock />, title: "Decryption", desc: "Owner unlocks value", color: "text-green-400" },
    ];
    return (
        <div className="w-full py-10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative">
                <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-white/10 -z-10" />
                {steps.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                        className="flex flex-col items-center text-center bg-black/80 p-4 rounded-xl border border-white/5 w-40"
                    >
                        <div className={`w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3 ${step.color} border border-white/10`}>
                            {step.icon}
                        </div>
                        <h4 className="text-sm font-bold text-white">{step.title}</h4>
                        <p className="text-xs text-gray-500 mt-1">{step.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export const RevenueCalculator = () => {
    return (
        <div className="bg-black/50 border border-white/10 rounded-2xl p-6 w-full max-w-md mx-auto backdrop-blur-sm">
            <div className="space-y-6">
                <div>
                    <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">Dataset Size</span>
                        <span className="text-cyan-400 font-bold">10 TB</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-cyan-500"
                            initial={{ width: "30%" }}
                            animate={{ width: ["30%", "60%", "45%"] }}
                            transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }}
                        />
                    </div>
                </div>
                <div>
                    <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">Demand Score</span>
                        <span className="text-purple-400 font-bold">High</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-purple-500"
                            initial={{ width: "70%" }}
                            animate={{ width: ["70%", "90%", "80%"] }}
                            transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
                        />
                    </div>
                </div>
                <div className="pt-6 border-t border-white/10 text-center">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Estimated Monthly Earnings</p>
                    <motion.div
                        className="text-4xl font-bold text-white"
                        animate={{ opacity: [0.8, 1, 0.8] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        $12,450
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export const VaultLayers = () => {
    return (
        <div className="relative w-64 h-64 mx-auto perspective-1000">
            {[0, 1, 2].map((i) => (
                <motion.div
                    key={i}
                    className="absolute inset-0 rounded-3xl border-2 border-cyan-500/30 bg-cyan-900/10 backdrop-blur-sm flex items-center justify-center"
                    initial={{ rotateX: 60, rotateZ: 45, z: i * -40, opacity: 0.5 }}
                    animate={{
                        z: [i * -40, i * -40 + 20, i * -40],
                        borderColor: ["rgba(6,182,212,0.3)", "rgba(6,182,212,0.8)", "rgba(6,182,212,0.3)"]
                    }}
                    transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
                >
                    {i === 0 && <Lock className="w-12 h-12 text-cyan-400" />}
                    {i === 1 && <ShieldCheck className="w-16 h-16 text-purple-400 opacity-50" />}
                    {i === 2 && <Database className="w-20 h-20 text-white opacity-20" />}
                </motion.div>
            ))}
        </div>
    );
};

export const NetworkGraph = () => {
    return (
        <div className="relative w-full h-64 flex items-center justify-center">
            <motion.div
                className="w-16 h-16 bg-white/10 rounded-full border border-white/20 flex items-center justify-center z-10 backdrop-blur-md"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
            >
                <Cpu className="w-8 h-8 text-white" />
            </motion.div>
            {[0, 1, 2, 3, 4].map((i) => {
                const angle = (i / 5) * Math.PI * 2;
                const x = Math.cos(angle) * 120;
                const y = Math.sin(angle) * 120;
                return (
                    <React.Fragment key={i}>
                        <svg className="absolute inset-0 w-full h-full pointer-events-none">
                            <motion.line
                                x1="50%" y1="50%"
                                x2={`calc(50% + ${x}px)`} y2={`calc(50% + ${y}px)`}
                                stroke="rgba(6,182,212,0.3)"
                                strokeWidth="1"
                                strokeDasharray="4 4"
                                animate={{ strokeDashoffset: [0, -8] }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            />
                        </svg>
                        <motion.div
                            className="absolute w-10 h-10 bg-cyan-500/20 rounded-full border border-cyan-500/50 flex items-center justify-center"
                            style={{
                                left: '50%',
                                top: '50%',
                                marginLeft: `${x - 20}px`,
                                marginTop: `${y - 20}px`
                            }}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                        </motion.div>
                    </React.Fragment>
                );
            })}
        </div>
    );
};

export const ZKProofFlow = () => {
    return (
        <div className="flex items-center justify-center gap-4">
            <motion.div
                className="bg-white/5 p-4 rounded-xl border border-white/10"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
            >
                <div className="w-20 h-2 bg-white/10 rounded mb-2" />
                <div className="w-16 h-2 bg-white/10 rounded mb-2" />
                <div className="w-24 h-2 bg-white/10 rounded" />
            </motion.div>
            <ArrowRight className="text-gray-600" />
            <motion.div
                className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center border border-purple-500/50"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
                <Cpu className="w-8 h-8 text-purple-400" />
            </motion.div>
            <ArrowRight className="text-gray-600" />
            <motion.div
                className="bg-cyan-500/10 p-4 rounded-xl border border-cyan-500/50 flex items-center gap-2"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
            >
                <ShieldCheck className="w-6 h-6 text-cyan-400" />
                <span className="font-bold text-cyan-400">VERIFIED</span>
            </motion.div>
        </div>
    );
};
