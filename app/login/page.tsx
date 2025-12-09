'use client';

import { useSearchParams } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import { CryptoObjects3D } from '@/components/crypto-objects-3d';
import Image from 'next/image';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';

function LoginPageContent() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [count, setCount] = useState<number>(0);
    const [adminCount, setAdminCount] = useState('');
    const searchParams = useSearchParams();
    const isAdmin = searchParams.get('admin') === 'true';

    useEffect(() => {
        fetch('/api/whitelist')
            .then(res => res.json())
            .then(data => setCount(data.count))
            .catch(console.error);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setStatus('loading');
        try {
            const res = await fetch('/api/whitelist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });
            const data = await res.json();

            if (data.success) {
                setStatus('success');
                setCount(data.count);
                setEmail('');
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    const handleAdminUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('/api/whitelist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'update_count', count: adminCount }),
            });
            const data = await res.json();
            if (data.success) {
                setCount(data.count);
                setAdminCount('');
                alert('Count updated!');
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="flex min-h-screen">
            {/* Left Side - Form */}
            <div className="flex-1 flex items-center justify-center bg-white px-8 py-12 relative">
                <div className="w-full max-w-md space-y-8">
                    {/* Logo */}
                    <Link href="/" className="inline-block">
                        <div className="flex items-center gap-2">
                            <div className="relative w-8 h-8">
                                <Image
                                    src="/logo/SYNZA Black.svg"
                                    alt="SYNZA Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="text-xl font-bold text-black">SYNZA</span>
                        </div>
                    </Link>

                    {/* Heading */}
                    <div className="space-y-4 pt-8">
                        <h1 className="text-5xl font-bold text-black leading-tight">
                            Private Intelligence.<br />
                            Profitable Trading.
                        </h1>
                        <p className="text-gray-600 text-base">
                            Unlock institutional-grade signals without ever exposing your strategy.
                        </p>
                    </div>

                    {/* Success State */}
                    {status === 'success' ? (
                        <div className="space-y-6 pt-8">
                            <div className="p-6 bg-green-50 border border-green-200 rounded-xl">
                                <p className="text-green-900 font-medium">
                                    ✓ You're on the whitelist!
                                </p>
                                <p className="text-green-700 text-sm mt-2">
                                    We'll be in touch soon with early access details.
                                </p>
                            </div>
                            <p className="text-sm text-gray-500 text-center">
                                {count.toLocaleString()} people joined
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6 pt-8">
                            {/* Google Button */}
                            <button
                                type="button"
                                onClick={() => document.getElementById('email-input')?.focus()}
                                className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-gray-700"
                            >
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                </svg>
                                Continue with Google
                            </button>

                            {/* Divider */}
                            <div className="flex items-center gap-4">
                                <div className="h-px bg-gray-300 flex-1" />
                                <span className="text-sm text-gray-500 uppercase tracking-wide">or</span>
                                <div className="h-px bg-gray-300 flex-1" />
                            </div>

                            {/* Email Form */}
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <input
                                    id="email-input"
                                    type="email"
                                    placeholder="Enter your email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                                    required
                                />
                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="w-full py-3 px-4 bg-black text-white font-medium rounded-lg hover:bg-gray-900 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    {status === 'loading' ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Processing...
                                        </>
                                    ) : (
                                        'Request Early Access'
                                    )}
                                </button>
                            </form>

                            {/* Footer Text */}
                            <p className="text-sm text-gray-500">
                                By continuing, you acknowledge SYNZA's{' '}
                                <a href="/privacy-policy" className="underline hover:text-black">
                                    Privacy Policy
                                </a>
                                .
                            </p>

                            <p className="text-sm text-gray-400 text-center">
                                {count.toLocaleString()} people joined
                            </p>
                        </div>
                    )}

                    {/* Admin Panel */}
                    {isAdmin && (
                        <form onSubmit={handleAdminUpdate} className="pt-8 mt-8 border-t border-gray-200">
                            <p className="text-xs text-gray-500 mb-2 uppercase font-bold">Admin Control</p>
                            <div className="flex gap-2">
                                <input
                                    type="number"
                                    placeholder="Set count"
                                    value={adminCount}
                                    onChange={(e) => setAdminCount(e.target.value)}
                                    className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm"
                                />
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-900"
                                >
                                    Set
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>

            {/* Right Side - Branding */}
            <div className="hidden lg:flex flex-1 bg-[#050505] relative overflow-hidden items-center justify-center">
                {/* Abstract Background Shapes */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] border border-white/10 rounded-full" />
                    <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] border border-white/10 rounded-full" />
                </div>

                {/* Centered 3D Objects */}
                <div className="relative z-10 flex flex-col items-center">
                    <CryptoObjects3D />
                </div>

                {/* Floating particles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-pulse" />
                    <div className="absolute top-2/3 left-1/3 w-1 h-1 bg-white/40 rounded-full animate-pulse delay-300" />
                    <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-white/20 rounded-full animate-pulse delay-700" />
                </div>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={
            <div className="flex min-h-screen items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
            </div>
        }>
            <LoginPageContent />
        </Suspense>
    );
}
