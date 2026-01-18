'use client';

import { useState, useEffect } from 'react';
import { videoAPI } from '@/lib/api';
import { Video, Eye, ThumbsUp, MessageSquare, Calendar } from 'lucide-react';
import Image from 'next/image';

interface VideoDetailsProps {
    videoId: string;
}

export default function VideoDetails({ videoId }: VideoDetailsProps) {
    const [video, setVideo] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (videoId) {
            fetchVideo();
        }
    }, [videoId]);

    const fetchVideo = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await videoAPI.getVideo(videoId);
            setVideo(response.data);
        } catch (err: any) {
            setError(err.response?.data?.error || 'Failed to load video');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="glass-card p-6 animate-pulse">
                <div className="bg-white/10 h-48 rounded-lg mb-4"></div>
                <div className="bg-white/10 h-6 rounded mb-2"></div>
                <div className="bg-white/10 h-4 rounded w-3/4"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="glass-card p-6">
                <div className="text-red-400 text-center">{error}</div>
            </div>
        );
    }

    if (!video) return null;

    const thumbnail = video.snippet?.thumbnails?.high?.url || video.snippet?.thumbnails?.default?.url;
    const stats = video.statistics || {};

    return (
        <div className="glass-card p-6 animate-slide-up">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Video className="w-5 h-5 text-primary-400" />
                Video Details
            </h2>

            {/* Thumbnail */}
            {thumbnail && (
                <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <Image
                        src={thumbnail}
                        alt={video.snippet?.title || 'Video thumbnail'}
                        fill
                        className="object-cover"
                    />
                </div>
            )}

            {/* Title */}
            <h3 className="text-lg font-semibold mb-2 line-clamp-2">
                {video.snippet?.title}
            </h3>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white/5 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                        <Eye className="w-4 h-4" />
                        Views
                    </div>
                    <div className="text-xl font-bold">
                        {parseInt(stats.viewCount || '0').toLocaleString()}
                    </div>
                </div>

                <div className="bg-white/5 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                        <ThumbsUp className="w-4 h-4" />
                        Likes
                    </div>
                    <div className="text-xl font-bold">
                        {parseInt(stats.likeCount || '0').toLocaleString()}
                    </div>
                </div>

                <div className="bg-white/5 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                        <MessageSquare className="w-4 h-4" />
                        Comments
                    </div>
                    <div className="text-xl font-bold">
                        {parseInt(stats.commentCount || '0').toLocaleString()}
                    </div>
                </div>

                <div className="bg-white/5 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                        <Calendar className="w-4 h-4" />
                        Published
                    </div>
                    <div className="text-sm font-semibold">
                        {new Date(video.snippet?.publishedAt).toLocaleDateString()}
                    </div>
                </div>
            </div>

            {/* Status */}
            <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400">Status:</span>
                <span className={`text-sm font-semibold px-3 py-1 rounded-full ${video.status?.privacyStatus === 'public' ? 'bg-green-500/20 text-green-400' :
                        video.status?.privacyStatus === 'unlisted' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-gray-500/20 text-gray-400'
                    }`}>
                    {video.status?.privacyStatus || 'Unknown'}
                </span>
            </div>
        </div>
    );
}
