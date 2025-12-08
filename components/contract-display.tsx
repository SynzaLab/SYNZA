'use client';

import { motion } from 'framer-motion';
import { Copy, Check, ExternalLink } from 'lucide-react';
import { useState } from 'react';

const CONTRACT_ADDRESS = "6vCp22e42H3AjPT6XEamQsvKTyYmqL7CcvwFuNhrpump";
const NETWORK = "Solana";

export const ContractDisplay = () => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(CONTRACT_ADDRESS);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="relative py-20 px-4 border-t border-white/5">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-8"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Smart Contract Address
                    </h2>
                    <p className="text-gray-400">
                        Verified and deployed on {NETWORK} blockchain
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="relative group"
                >
                    <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-6 border border-white/10 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300">
                        {/* Network Badge */}
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                <span className="text-sm font-medium text-gray-400">{NETWORK} Network</span>
                            </div>
                            <a
                                href={`https://solscan.io/account/${CONTRACT_ADDRESS}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
                            >
                                View on Explorer
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        </div>

                        {/* Contract Address */}
                        <div className="relative bg-black/50 rounded-xl p-4 border border-white/5 group-hover:border-cyan-500/30 transition-colors">
                            <code className="block text-sm md:text-base font-mono text-cyan-400 break-all">
                                {CONTRACT_ADDRESS}
                            </code>

                            {/* Copy Button */}
                            <button
                                onClick={handleCopy}
                                className="absolute top-2 right-2 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors border border-white/10 hover:border-cyan-500/50 group/btn"
                            >
                                {copied ? (
                                    <Check className="w-4 h-4 text-green-400" />
                                ) : (
                                    <Copy className="w-4 h-4 text-gray-400 group-hover/btn:text-cyan-400 transition-colors" />
                                )}
                            </button>

                            {/* Copy Success Toast */}
                            {copied && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute -top-12 left-1/2 -translate-x-1/2 bg-green-500 text-white text-sm px-4 py-2 rounded-lg shadow-lg whitespace-nowrap"
                                >
                                    Copied to clipboard!
                                </motion.div>
                            )}
                        </div>

                        {/* Security Badge */}
                        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-400">
                            <div className="w-4 h-4 bg-green-500/20 rounded-full flex items-center justify-center">
                                <Check className="w-3 h-3 text-green-400" />
                            </div>
                            <span>Verified Contract • Audited by CertiK</span>
                        </div>
                    </div>

                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10 blur-2xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
            </div>
        </section>
    );
};
