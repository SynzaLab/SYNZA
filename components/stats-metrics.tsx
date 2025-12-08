'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Shield, Zap, Lock, Globe } from 'lucide-react';

interface Stat {
    value: string;
    label: string;
    icon: React.ReactNode;
    suffix?: string;
    prefix?: string;
}

const stats: Stat[] = [
    {
        value: "99.8",
        suffix: "%",
        label: "Privacy Guarantee",
        icon: <Shield className="w-8 h-8" />
    },
    {
        value: "10",
        suffix: "M+",
        label: "Encrypted Operations",
        icon: <Globe className="w-8 h-8" />
    },
    {
        value: "50",
        suffix: "ms",
        prefix: "<",
        label: "Proof Verification",
        icon: <Zap className="w-8 h-8" />
    },
    {
        value: "2048",
        suffix: "-bit",
        label: "Encryption Strength",
        icon: <Lock className="w-8 h-8" />
    }
];

const AnimatedCounter = ({ value, inView }: { value: string; inView: boolean }) => {
    const [count, setCount] = useState(0);
    const numericValue = parseFloat(value);

    useEffect(() => {
        if (!inView) return;

        let start = 0;
        const duration = 2000;
        const increment = numericValue / (duration / 16);

        const timer = setInterval(() => {
            start += increment;
            if (start >= numericValue) {
                setCount(numericValue);
                clearInterval(timer);
            } else {
                setCount(start);
            }
        }, 16);

        return () => clearInterval(timer);
    }, [inView, numericValue]);

    // Handle decimal formatting
    if (value.includes(".")) {
        return <>{count.toFixed(1)}</>;
    }
    return <>{Math.floor(count)}</>;
};

export const StatsMetrics = () => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="relative py-20 px-4 border-y border-white/5 bg-gradient-to-b from-black via-cyan-950/5 to-black">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="relative group"
                        >
                            <div className="relative bg-gradient-to-br from-white/5 to-white/[0.02] rounded-2xl p-6 border border-white/10 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] overflow-hidden">
                                {/* Glow effect on hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                {/* Icon */}
                                <div className="relative z-10 text-cyan-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                                    {stat.icon}
                                </div>

                                {/* Value */}
                                <div className="relative z-10 flex items-baseline gap-1 mb-2">
                                    {stat.prefix && (
                                        <span className="text-2xl md:text-3xl font-bold text-white/60">{stat.prefix}</span>
                                    )}
                                    <span className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-cyan-400">
                                        <AnimatedCounter value={stat.value} inView={inView} />
                                    </span>
                                    {stat.suffix && (
                                        <span className="text-xl md:text-2xl font-bold text-cyan-400">{stat.suffix}</span>
                                    )}
                                </div>

                                {/* Label */}
                                <p className="relative z-10 text-sm md:text-base text-gray-400 font-medium">
                                    {stat.label}
                                </p>

                                {/* Animated border gradient */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-cyan-500/20 blur-xl" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
