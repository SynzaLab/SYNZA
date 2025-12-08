'use client';

import { Twitter, Github, Send } from 'lucide-react';
import Link from 'next/link';

export const Footer = () => {
    return (
        <footer className="relative z-10 border-t border-white/5 bg-black/80 backdrop-blur-md">
            <div className="max-w-6xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <h2 className="text-2xl font-bold tracking-tighter text-white mb-3">SYNZA</h2>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Building ZK AI platforms that let traders protect their strategies and maximize profits on Solana.
                        </p>
                    </div>

                    {/* Product */}
                    <div>
                        <h3 className="text-white font-semibold mb-4 text-sm">Product</h3>
                        <ul className="space-y-2.5">
                            <li>
                                <Link href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                                    Technology
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                                    Roadmap
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                                    Documentation
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                                    Whitepaper
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Ecosystem */}
                    <div>
                        <h3 className="text-white font-semibold mb-4 text-sm">Ecosystem</h3>
                        <ul className="space-y-2.5">
                            <li>
                                <Link href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                                    Blog & Research
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                                    Community
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                                    Governance
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                                    Node Operators
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="text-white font-semibold mb-4 text-sm">Legal</h3>
                        <ul className="space-y-2.5">
                            <li>
                                <Link href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                                    Terms of Service
                                </Link>
                            </li>
                        </ul>
                        <div className="flex items-center gap-4 mt-6">
                            <Link href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">
                                <Twitter className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="text-gray-500 hover:text-purple-400 transition-colors">
                                <Send className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="text-gray-500 hover:text-white transition-colors">
                                <Github className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 text-center text-gray-600 text-sm">
                    <p>&copy; {new Date().getFullYear()} SYNZA Protocol. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};
