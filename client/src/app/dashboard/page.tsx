'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authAPI } from '@/lib/api';
import VideoDetails from '@/components/VideoDetails';
import MetadataEditor from '@/components/MetadataEditor';
import CommentSection from '@/components/CommentSection';
import NotesSection from '@/components/NotesSection';
import AISuggestions from '@/components/AISuggestions';
import { LogOut, Youtube } from 'lucide-react';

export default function Dashboard() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [videoId, setVideoId] = useState('');
    const [currentVideoId, setCurrentVideoId] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const response = await authAPI.getMe();
            setUser(response.data);
        } catch (error) {
            router.push('/');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await authAPI.logout();
            router.push('/');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    const handleLoadVideo = () => {
        if (videoId.trim()) {
            setCurrentVideoId(videoId.trim());
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-6">
            {/* Header */}
            <header className="max-w-7xl mx-auto mb-8">
                <div className="glass-card p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Youtube className="w-8 h-8 text-primary-400" />
                        <div>
                            <h1 className="text-2xl font-bold">YouTube Companion</h1>
                            <p className="text-sm text-gray-400">Welcome, {user?.name}</p>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="btn-secondary flex items-center gap-2"
                    >
                        <LogOut className="w-4 h-4" />
                        Logout
                    </button>
                </div>
            </header>

            {/* Video ID Input */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="glass-card p-6">
                    <label className="block text-sm font-semibold mb-2">Enter YouTube Video ID</label>
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={videoId}
                            onChange={(e) => setVideoId(e.target.value)}
                            placeholder="e.g., dQw4w9WgXcQ"
                            className="input-field flex-1"
                            onKeyPress={(e) => e.key === 'Enter' && handleLoadVideo()}
                        />
                        <button
                            onClick={handleLoadVideo}
                            className="btn-primary"
                        >
                            Load Video
                        </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                        Enter the video ID from your uploaded YouTube video (the part after v= in the URL)
                    </p>
                </div>
            </div>

            {/* Main Content */}
            {currentVideoId && (
                <div className="max-w-7xl mx-auto space-y-6">
                    {/* Video Details & Metadata Editor */}
                    <div className="grid lg:grid-cols-2 gap-6">
                        <VideoDetails videoId={currentVideoId} />
                        <MetadataEditor videoId={currentVideoId} />
                    </div>

                    {/* AI Suggestions */}
                    <AISuggestions videoId={currentVideoId} />

                    {/* Comments & Notes */}
                    <div className="grid lg:grid-cols-2 gap-6">
                        <CommentSection videoId={currentVideoId} />
                        <NotesSection videoId={currentVideoId} />
                    </div>
                </div>
            )}
        </div>
    );
}
