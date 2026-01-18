'use client';

import { Youtube, Sparkles, Video } from 'lucide-react';

export default function Home() {
    const handleLogin = () => {
        window.location.href = 'http://localhost:5000/auth/google';
    };

    return (
        <main className="min-h-screen flex items-center justify-center p-4">
            <div className="max-w-4xl w-full">
                {/* Hero Section */}
                <div className="text-center mb-12 animate-fade-in">
                    <div className="flex items-center justify-center mb-6">
                        <div className="relative">
                            <div className="absolute inset-0 bg-primary-500 blur-3xl opacity-30 rounded-full"></div>
                            <Youtube className="w-20 h-20 text-primary-400 relative" />
                        </div>
                    </div>

                    <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-primary-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        YouTube Companion
                    </h1>

                    <p className="text-xl text-gray-300 mb-8">
                        Manage your videos with AI-powered insights and advanced analytics
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-6 mb-12 animate-slide-up">
                    <div className="glass-card p-6 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1">
                        <Video className="w-12 h-12 text-primary-400 mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Video Management</h3>
                        <p className="text-gray-400 text-sm">
                            Edit titles, descriptions, and manage comments effortlessly
                        </p>
                    </div>

                    <div className="glass-card p-6 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1">
                        <Sparkles className="w-12 h-12 text-purple-400 mb-4" />
                        <h3 className="text-lg font-semibold mb-2">AI Suggestions</h3>
                        <p className="text-gray-400 text-sm">
                            Get intelligent title recommendations powered by AI
                        </p>
                    </div>

                    <div className="glass-card p-6 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1">
                        <svg className="w-12 h-12 text-pink-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <h3 className="text-lg font-semibold mb-2">Smart Notes</h3>
                        <p className="text-gray-400 text-sm">
                            Organize ideas with searchable tags and quick filters
                        </p>
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center glass-card p-8">
                    <h2 className="text-2xl font-semibold mb-4">Ready to get started?</h2>
                    <p className="text-gray-400 mb-6">
                        Sign in with your Google account to access your YouTube videos
                    </p>

                    <button
                        onClick={handleLogin}
                        className="btn-primary inline-flex items-center gap-2 text-lg"
                    >
                        <Youtube className="w-6 h-6" />
                        Sign in with Google
                    </button>

                    <p className="text-xs text-gray-500 mt-4">
                        We'll only access your YouTube data with your permission
                    </p>
                </div>
            </div>
        </main>
    );
}
