'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';

interface FAQ {
    question: string;
    answer: string;
    category: 'general' | 'technical' | 'security' | 'pricing';
}

const faqs: FAQ[] = [
    {
        category: 'general',
        question: 'What is SYNZA and how does it work?',
        answer: 'SYNZA is a Zero-Knowledge AI network that enables secure, private AI training and inference on Solana. It uses Fully Homomorphic Encryption (FHE) to process data while keeping it encrypted, ensuring your sensitive information never gets exposed to the network or any third party.'
    },
    {
        category: 'security',
        question: 'How secure is Fully Homomorphic Encryption?',
        answer: 'FHE is mathematically proven to be secure. Your data remains encrypted throughout the entire computation process using 2048-bit encryption. Even SYNZA nodes performing the computation cannot see your actual data - they only work with encrypted ciphertext.'
    },
    {
        category: 'technical',
        question: 'What types of AI models can I train with SYNZA?',
        answer: 'SYNZA supports various machine learning models including neural networks, decision trees, and large language models (LLMs). Our FHE implementation is optimized for common frameworks like PyTorch and TensorFlow, making it easy to integrate encrypted training into your existing workflow.'
    },
    {
        category: 'pricing',
        question: 'How much does it cost to use SYNZA?',
        answer: 'SYNZA operates on a pay-per-compute model. Costs vary based on model complexity, dataset size, and number of training epochs. Typical training runs cost between 50-500 SYN tokens. We also offer subscription plans for enterprises with volume discounts.'
    },
    {
        category: 'general',
        question: 'Can I monetize my private datasets through SYNZA?',
        answer: 'Yes! SYNZA includes a Data Monetization marketplace where you can list your encrypted datasets. Other researchers can train on your data without ever seeing the raw information, and you earn royalties for each usage. You maintain full ownership and can revoke access at any time.'
    },
    {
        category: 'technical',
        question: 'How fast is FHE compared to regular training?',
        answer: 'FHE adds computational overhead due to encryption. Training is approximately 10-100x slower than plaintext, depending on model complexity. However, our optimized pipeline reduces this gap significantly, with proof verification completing in under 50ms.'
    },
    {
        category: 'security',
        question: 'Are Zero-Knowledge Proofs really verifiable?',
        answer: 'Absolutely. Our ZK-SNARK proofs are cryptographically verifiable by anyone on the blockchain. The proof size is just ~288 bytes regardless of computation complexity, and verification costs roughly 200k gas on Solana. This ensures complete transparency without revealing sensitive data.'
    },
    {
        category: 'general',
        question: 'Do I need to run my own node?',
        answer: 'No, SYNZA operates on a decentralized node network. You can submit training jobs through our SDK or web dashboard, and the network automatically distributes workload across available nodes. Running your own node is optional and provides SYN token rewards for contributing compute power.'
    },
    {
        category: 'technical',
        question: 'What blockchain does SYNZA use and why?',
        answer: 'SYNZA is built on Solana for its high throughput (65,000 TPS) and low transaction costs (~$0.00025 per tx). This makes frequent ZK proof verification economically viable. We\'re also planning EVM compatibility for cross-chain expansion.'
    },
    {
        category: 'pricing',
        question: 'Is there a free tier or trial period?',
        answer: 'Yes! New users receive 100 SYN tokens upon signup, enough for ~2 small model training runs. We also offer a sandbox environment with test datasets where you can experiment with FHE at no cost.'
    }
];

export const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');

    const categories = [
        { id: 'all', label: 'All Questions' },
        { id: 'general', label: 'General' },
        { id: 'technical', label: 'Technical' },
        { id: 'security', label: 'Security' },
        { id: 'pricing', label: 'Pricing' }
    ];

    const filteredFAQs = faqs.filter(faq => {
        const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <section className="relative py-32 px-4 border-t border-white/5">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                        Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Questions</span>
                    </h2>
                    <p className="text-gray-400 text-lg">
                        Everything you need to know about SYNZA
                    </p>
                </motion.div>

                {/* Search Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="mb-8"
                >
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search questions..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder:text-gray-500 focus:border-cyan-500/50 focus:outline-none transition-colors"
                        />
                    </div>
                </motion.div>

                {/* Category Filter */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-wrap gap-2 mb-8"
                >
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.id)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === category.id
                                    ? 'bg-cyan-500 text-black'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
                                }`}
                        >
                            {category.label}
                        </button>
                    ))}
                </motion.div>

                {/* FAQ List */}
                <div className="space-y-4">
                    {filteredFAQs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-white/5 rounded-xl border border-white/10 overflow-hidden hover:border-cyan-500/50 transition-colors"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full p-6 flex items-center justify-between text-left gap-4 group"
                            >
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-bold text-cyan-400 uppercase">
                                            {faq.category}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                                        {faq.question}
                                    </h3>
                                </div>
                                <motion.div
                                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex-shrink-0"
                                >
                                    <ChevronDown className="w-6 h-6 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                                </motion.div>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-6 text-gray-300 leading-relaxed border-t border-white/10 pt-4">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                {/* No Results */}
                {filteredFAQs.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-12"
                    >
                        <p className="text-gray-400">No questions found matching your search.</p>
                    </motion.div>
                )}
            </div>
        </section>
    );
};
