'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Upload, Lock, Cpu, ShieldCheck, Download } from 'lucide-react';

const steps = [
    {
        icon: <Upload className="w-8 h-8" />,
        title: "Upload Data",
        description: "Submit your sensitive dataset securely to the SYNZA network"
    },
    {
        icon: <Lock className="w-8 h-8" />,
        title: "FHE Encrypt",
        description: "Data is encrypted end-to-end with homomorphic encryption"
    },
    {
        icon: <Cpu className="w-8 h-8" />,
        title: "Blind Compute",
        description: "AI training runs on encrypted data without ever decrypting"
    },
    {
        icon: <ShieldCheck className="w-8 h-8" />,
        title: "ZK Verify",
        description: "Generate cryptographic proof of correct computation"
    },
    {
        icon: <Download className="w-8 h-8" />,
        title: "Decrypt Results",
        description: "Only you can unlock and access the trained model"
    }
];

export const FHEPipeline = () => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="relative py-32 px-4 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                        How <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">FHE</span> Works
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Five simple steps to unlock the power of fully homomorphic encryption
                    </p>
                </motion.div>

                {/* Desktop: Horizontal Pipeline */}
                <div className="hidden md:block relative">
                    {/* Connecting Line */}
                    <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/10 -translate-y-1/2" />
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={inView ? { scaleX: 1 } : {}}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 -translate-y-1/2 origin-left"
                    />

                    <div className="relative flex justify-between items-start">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: index * 0.2, duration: 0.6 }}
                                className="flex flex-col items-center w-48 group"
                            >
                                {/* Icon Circle */}
                                <div className="relative mb-6">
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 360 }}
                                        transition={{ duration: 0.6 }}
                                        className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border-2 border-cyan-500/50 flex items-center justify-center text-cyan-400 backdrop-blur-sm relative z-10 group-hover:border-cyan-400 group-hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all duration-300"
                                    >
                                        {step.icon}
                                    </motion.div>
                                    {/* Pulse effect */}
                                    <motion.div
                                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.4 }}
                                        className="absolute inset-0 rounded-full bg-cyan-500/30 blur-md"
                                    />
                                </div>

                                {/* Step Number */}
                                <div className="text-xs font-bold text-cyan-400 mb-2">STEP {index + 1}</div>

                                {/* Title */}
                                <h3 className="text-lg font-bold text-white mb-2 text-center">{step.title}</h3>

                                {/* Description */}
                                <p className="text-sm text-gray-400 text-center leading-relaxed">
                                    {step.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Mobile: Vertical Pipeline */}
                <div className="md:hidden space-y-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -50 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: index * 0.15, duration: 0.5 }}
                            className="flex gap-4 items-start group"
                        >
                            {/* Icon Circle */}
                            <div className="relative flex-shrink-0">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border-2 border-cyan-500/50 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] transition-all duration-300">
                                    {step.icon}
                                </div>
                                {/* Connecting Line (except last) */}
                                {index < steps.length - 1 && (
                                    <div className="absolute top-16 left-1/2 w-0.5 h-8 bg-gradient-to-b from-cyan-500/50 to-purple-500/50 -translate-x-1/2" />
                                )}
                            </div>

                            {/* Content */}
                            <div className="flex-1 pt-2">
                                <div className="text-xs font-bold text-cyan-400 mb-1">STEP {index + 1}</div>
                                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
