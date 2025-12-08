import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, Share2 } from 'lucide-react';
import { Footer } from '@/components/footer';
import { BackgroundParticles } from '@/components/background-particles';
import { articles } from '@/lib/blog-data';

// Generate static params for all articles
export function generateStaticParams() {
    return articles.map((article) => ({
        slug: article.slug,
    }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const article = articles.find((a) => a.slug === slug);

    if (!article) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-black text-white selection:bg-green-500/30">
            <BackgroundParticles />

            <main className="relative z-10 pt-32 pb-24 px-6">
                <article className="max-w-3xl mx-auto">
                    {/* Header */}
                    <div className="mb-12 space-y-6">
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
                        >
                            <ArrowLeft className="w-4 h-4" /> Back to Insights
                        </Link>

                        <div className="flex items-center gap-4 text-sm text-gray-400">
                            <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 font-medium">
                                {article.category}
                            </span>
                            <span className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" /> {article.date}
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                            {article.title}
                        </h1>

                        <p className="text-xl text-gray-400 leading-relaxed">
                            {article.desc}
                        </p>
                    </div>

                    {/* Featured Image / Gradient */}
                    <div className={`w-full h-64 md:h-96 rounded-3xl bg-gradient-to-br ${article.gradient} mb-16 relative overflow-hidden`}>
                        <div className="absolute inset-0 bg-black/10" />
                        <div className="absolute top-0 left-0 w-full h-full opacity-40 mix-blend-overlay">
                            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse" />
                            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-black rounded-full blur-3xl" />
                        </div>
                    </div>

                    {/* Content */}
                    <div
                        className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-a:text-green-400 hover:prose-a:text-green-300 prose-strong:text-white"
                        dangerouslySetInnerHTML={{ __html: article.content }}
                    />

                    {/* Share / Footer of Article */}
                    <div className="mt-16 pt-8 border-t border-white/10 flex justify-between items-center">
                        <p className="text-gray-500">
                            Thanks for reading.
                        </p>
                        <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                            <Share2 className="w-5 h-5" /> Share Article
                        </button>
                    </div>
                </article>
            </main>

            <Footer />
        </div>
    );
}
