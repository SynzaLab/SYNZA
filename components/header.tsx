'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Github, Menu, X, BookOpen, Server, Users, Wrench, MapPin, MessageCircle, Twitter, Code, Handshake, Vote } from 'lucide-react';

type MenuItem = {
    title: string;
    desc: string;
    href: string;
    icon?: string;
    external?: boolean;
};


const menuItems: Record<string, MenuItem[]> = {
    Learn: [
        { title: "What is SYNZA?", desc: "The ZK AI Network for MEV protection", href: "/what-is-synza" },
        { title: "Vision & Mission", desc: "Democratizing institutional-grade trading tools", href: "/vision-mission" },
        { title: "Architecture", desc: "How SYNZA works under the hood", href: "/architecture" },
        { title: "Latest Insights", desc: "Blog & Research Articles", href: "/blog" },
    ],
    Use: [
        { title: "Trading Signals", desc: "Get high-probability AI trading signals", href: "/login" },
        { title: "MEV Protection", desc: "Trade privately without front-running", href: "/login" },
        { title: "Staking", desc: "Run a node and earn rewards", href: "/login" },
    ],
    Develop: [
        { title: "Documentation", desc: "Comprehensive guides for building on SYNZA", href: "/docs", icon: "BookOpen" },
        { title: "Compute Nodes", desc: "Run a node and earn rewards", href: "/compute-nodes", icon: "Server" },
        { title: "Community", desc: "Join developers building on SYNZA", href: "/community", icon: "Users" },
        { title: "SDK", desc: "Developer tools and libraries", href: "/sdk", icon: "Wrench" },
    ],
    Participate: [
        { title: "Roadmap", desc: "Our journey to mainnet", href: "/#roadmap", icon: "MapPin" },
        { title: "Community", desc: "Join the SYNZA ecosystem", href: "/community", icon: "MessageCircle" },
        { title: "X (Twitter)", desc: "Follow us for updates", href: "https://x.com/SynzaLabs", icon: "Twitter", external: true },
        { title: "GitHub", desc: "Contribute to open source", href: "https://github.com/SynzaLab", icon: "Code", external: true },
        { title: "SDK", desc: "Build with SYNZA tools", href: "/sdk", icon: "Wrench" },
        { title: "Partnerships", desc: "Collaborate with SYNZA", href: "/partnerships", icon: "Handshake" },
        { title: "Governance", desc: "Vote on protocol proposals", href: "/governance", icon: "Vote" },
    ]
};

const getIcon = (iconName: string, className: string = "w-6 h-6") => {
    const icons: Record<string, any> = {
        BookOpen, Server, Users, Wrench, MapPin, MessageCircle, Twitter, Code, Handshake, Vote
    };
    const IconComponent = icons[iconName];
    return IconComponent ? <IconComponent className={className} /> : null;
};

export const Header = () => {
    const [hoveredNav, setHoveredNav] = useState<string | null>(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-sm border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex-shrink-0 flex items-center gap-2">
                        <div className="relative w-8 h-8">
                            <Image
                                src="/logo/SYNZA Cyan.svg"
                                alt="SYNZA Logo"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white">SYNZA</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8" onMouseLeave={() => setHoveredNav(null)}>
                        {Object.keys(menuItems).map((key) => (
                            <div
                                key={key}
                                className="relative h-20 flex items-center"
                                onMouseEnter={() => setHoveredNav(key)}
                            >
                                <button className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                                    {key}
                                </button>
                            </div>
                        ))}
                    </nav>

                    {/* Right Side Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        <a href="https://synza.gitbook.io/synza-docs/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                            <Github className="w-5 h-5" />
                        </a>
                        <Link
                            href="/login"
                            className="px-4 py-2 text-sm font-bold text-white bg-purple-600 rounded-full hover:bg-purple-700 transition-colors shadow-[0_0_15px_rgba(147,51,234,0.3)]"
                        >
                            Buy $SYNZA
                        </Link>
                        <Link
                            href="/login"
                            className="px-4 py-2 text-sm font-bold text-white bg-black border border-white/20 rounded-full hover:bg-white/10 transition-colors"
                        >
                            App ↗
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-300"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mega Menu Dropdown */}
            <AnimatePresence>
                {hoveredNav && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-20 left-0 right-0 bg-black/30 backdrop-blur-xl border-b border-white/10 shadow-2xl overflow-hidden"
                        onMouseEnter={() => setHoveredNav(hoveredNav)}
                        onMouseLeave={() => setHoveredNav(null)}
                    >
                        {hoveredNav === 'Use' ? (
                            <div className="max-w-7xl mx-auto px-4 py-8 flex gap-8">
                                {/* Left Column: Featured Card */}
                                <div className="w-1/3 bg-white/5 rounded-2xl p-8 flex flex-col justify-between border border-white/10 relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <div className="relative z-10">
                                        <h3 className="text-2xl font-bold text-white mb-2">
                                            Train AI models on<br />encrypted data
                                        </h3>
                                        <Link href="/encrypted-training" className="inline-flex items-center text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors mt-4">
                                            Learn more <span className="ml-1">→</span>
                                        </Link>
                                    </div>
                                </div>

                                {/* Right Column: Links Grid */}
                                <div className="w-2/3 flex flex-col justify-between">
                                    <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                                        <Link href="/encrypted-training" className="group">
                                            <h4 className="text-base font-semibold text-white group-hover:text-cyan-400 transition-colors">Encrypted Training</h4>
                                            <p className="text-sm text-gray-400">Train without revealing raw data</p>
                                        </Link>
                                        <Link href="/data-monetization" className="group">
                                            <h4 className="text-base font-semibold text-white group-hover:text-cyan-400 transition-colors">Data Monetization</h4>
                                            <p className="text-sm text-gray-400">Earn from private datasets safely</p>
                                        </Link>
                                        <Link href="/verifiable-compute" className="group">
                                            <h4 className="text-base font-semibold text-white group-hover:text-cyan-400 transition-colors">Verifiable Compute</h4>
                                            <p className="text-sm text-gray-400">Trustless ZK Proof-of-Training</p>
                                        </Link>
                                        <Link href="/private-vaults" className="group">
                                            <h4 className="text-base font-semibold text-white group-hover:text-cyan-400 transition-colors">Private Vaults</h4>
                                            <p className="text-sm text-gray-400">Zero-exposure storage for sensitive data</p>
                                        </Link>
                                        <Link href="/multi-party-collaboration" className="group">
                                            <h4 className="text-base font-semibold text-white group-hover:text-cyan-400 transition-colors">Multi-Party Collaboration</h4>
                                            <p className="text-sm text-gray-400">Joint training without data sharing</p>
                                        </Link>
                                        <Link href="/model-marketplace" className="group">
                                            <h4 className="text-base font-semibold text-white group-hover:text-cyan-400 transition-colors">Model Marketplace</h4>
                                            <p className="text-sm text-gray-400">Buy and sell ZK-verified models</p>
                                        </Link>
                                    </div>

                                    {/* Bottom Links */}
                                    <div className="flex gap-8 mt-8 pt-6 border-t border-white/10">
                                        <Link href="/whitepaper" className="text-xs font-bold text-purple-400 hover:text-purple-300 uppercase tracking-wider flex items-center gap-1">
                                            Read the Whitepaper <span className="text-lg">↗</span>
                                        </Link>
                                        <Link href="/documentation" className="text-xs font-bold text-cyan-400 hover:text-cyan-300 uppercase tracking-wider flex items-center gap-1">
                                            View Documentation <span className="text-lg">↗</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ) : hoveredNav === 'Develop' ? (
                            <div className="max-w-7xl mx-auto px-4 py-6">
                                {/* Featured Section */}
                                <div className="mb-6 bg-gradient-to-r from-cyan-900/20 via-purple-900/10 to-transparent rounded-2xl p-6 border border-cyan-500/20">
                                    <h3 className="text-3xl font-bold text-white mb-3">Build on SYNZA</h3>
                                    <p className="text-gray-300 text-lg mb-6">Comprehensive tools and documentation for developers building the future of private AI trading.</p>
                                    <div className="flex gap-4">
                                        <Link href="/docs" className="inline-flex items-center px-5 py-2.5 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 rounded-lg text-cyan-400 font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                                            {getIcon('BookOpen', 'w-4 h-4')} <span className="ml-2">View Documentation →</span>
                                        </Link>
                                        <Link href="/sdk" className="inline-flex items-center px-5 py-2.5 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/50 rounded-lg text-purple-400 font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(147,51,234,0.3)]">
                                            {getIcon('Wrench', 'w-4 h-4')} <span className="ml-2">Download SDK ↗</span>
                                        </Link>
                                    </div>
                                </div>

                                {/* Cards Grid */}
                                <div className="grid grid-cols-2 gap-6">
                                    {menuItems.Develop.map((item) => (
                                        <Link
                                            key={item.title}
                                            href={item.href}
                                            className="group block p-6 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] relative overflow-hidden"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                            <div className="relative z-10">
                                                <div className="flex items-start gap-4">
                                                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors flex-shrink-0">
                                                        {getIcon(item.icon || 'BookOpen', 'w-6 h-6 text-cyan-400')}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors mb-2 flex items-center gap-2">
                                                            {item.title}
                                                            {item.external && <span className="text-xs text-gray-500">↗</span>}
                                                        </h4>
                                                        <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed">
                                                            {item.desc}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ) : hoveredNav === 'Participate' ? (
                            <div className="max-w-7xl mx-auto px-4 py-6">
                                {/* Featured Section */}
                                <div className="mb-6 bg-gradient-to-r from-purple-900/20 via-pink-900/10 to-transparent rounded-2xl p-6 border border-purple-500/20">
                                    <h3 className="text-3xl font-bold text-white mb-3">Join the SYNZA Ecosystem</h3>
                                    <p className="text-gray-300 text-lg mb-6">Connect with the community, contribute to governance, and help shape the future of private AI trading.</p>
                                    <div className="flex gap-4">
                                        <Link href="/community" className="inline-flex items-center px-5 py-2.5 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/50 rounded-lg text-purple-400 font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(147,51,234,0.3)]">
                                            {getIcon('MessageCircle', 'w-4 h-4')} <span className="ml-2">Join Community →</span>
                                        </Link>
                                        <Link href="/#roadmap" className="inline-flex items-center px-5 py-2.5 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 rounded-lg text-cyan-400 font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                                            {getIcon('MapPin', 'w-4 h-4')} <span className="ml-2">View Roadmap →</span>
                                        </Link>
                                    </div>
                                </div>

                                {/* Cards Grid - 3 columns for better layout */}
                                <div className="grid grid-cols-3 gap-4">
                                    {menuItems.Participate.map((item) => (
                                        <Link
                                            key={item.title}
                                            href={item.href}
                                            target={item.external ? "_blank" : undefined}
                                            rel={item.external ? "noopener noreferrer" : undefined}
                                            className="group block p-5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(147,51,234,0.2)] relative overflow-hidden"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                            <div className="relative z-10">
                                                <div className="flex flex-col gap-3">
                                                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500/10 group-hover:bg-purple-500/20 transition-colors">
                                                        {getIcon(item.icon || 'MessageCircle', 'w-5 h-5 text-purple-400')}
                                                    </div>
                                                    <div>
                                                        <h4 className="text-base font-bold text-white group-hover:text-purple-400 transition-colors mb-1.5 flex items-center gap-2">
                                                            {item.title}
                                                            {item.external && <span className="text-xs text-gray-500">↗</span>}
                                                        </h4>
                                                        <p className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed">
                                                            {item.desc}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-3 gap-8">
                                {menuItems[hoveredNav as keyof typeof menuItems].map((item) => (
                                    <Link
                                        key={item.title}
                                        href={item.href}
                                        className="group block p-4 rounded-xl hover:bg-white/5 transition-colors"
                                    >
                                        <h3 className="text-base font-semibold text-white group-hover:text-cyan-400 transition-colors mb-1">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                                            {item.desc}
                                        </p>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-black border-b border-white/10 overflow-hidden"
                    >
                        <div className="px-4 py-6 space-y-6">
                            {Object.entries(menuItems).map(([category, items]) => (
                                <div key={category}>
                                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">{category}</h3>
                                    <div className="space-y-3 pl-2 border-l border-white/10">
                                        {items.map((item) => (
                                            <Link
                                                key={item.title}
                                                href={item.href}
                                                className="block text-base text-gray-300 hover:text-white"
                                                onClick={() => setMobileMenuOpen(false)}
                                            >
                                                {item.title}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ))}
                            <div className="pt-4 flex flex-col gap-3">
                                <Link
                                    href="/login"
                                    className="w-full py-3 text-center font-bold text-white bg-purple-600 rounded-lg"
                                >
                                    Buy $SYNZA
                                </Link>
                                <Link
                                    href="/login"
                                    className="w-full py-3 text-center font-bold text-white bg-white/5 border border-white/10 rounded-lg"
                                >
                                    Launch App
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};
