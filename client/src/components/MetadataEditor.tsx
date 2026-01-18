'use client';

import { useState, useEffect } from 'react';
import { videoAPI } from '@/lib/api';
import { Edit3, Save, X } from 'lucide-react';

interface MetadataEditorProps {
    videoId: string;
}

export default function MetadataEditor({ videoId }: MetadataEditorProps) {
    const [video, setVideo] = useState<any>(null);
    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (videoId) {
            fetchVideo();
        }
    }, [videoId]);

    const fetchVideo = async () => {
        setLoading(true);
        try {
            const response = await videoAPI.getVideo(videoId);
            setVideo(response.data);
            setTitle(response.data.snippet?.title || '');
            setDescription(response.data.snippet?.description || '');
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        setSaving(true);
        setMessage('');
        try {
            await videoAPI.updateVideo(videoId, { title, description });
            setMessage('✓ Video updated successfully!');
            setEditing(false);
            setTimeout(() => setMessage(''), 3000);
            fetchVideo();
        } catch (err: any) {
            setMessage('✗ ' + (err.response?.data?.error || 'Failed to update video'));
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = () => {
        setTitle(video?.snippet?.title || '');
        setDescription(video?.snippet?.description || '');
        setEditing(false);
    };

    if (loading) {
        return (
            <div className="glass-card p-6 animate-pulse">
                <div className="bg-white/10 h-6 rounded mb-4"></div>
                <div className="bg-white/10 h-32 rounded"></div>
            </div>
        );
    }

    return (
        <div className="glass-card p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <Edit3 className="w-5 h-5 text-primary-400" />
                    Edit Metadata
                </h2>

                {!editing && (
                    <button
                        onClick={() => setEditing(true)}
                        className="btn-secondary text-sm"
                    >
                        Edit
                    </button>
                )}
            </div>

            {/* Title */}
            <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Title</label>
                {editing ? (
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="input-field"
                        maxLength={100}
                    />
                ) : (
                    <p className="text-gray-300">{title}</p>
                )}
                {editing && (
                    <p className="text-xs text-gray-500 mt-1">{title.length}/100 characters</p>
                )}
            </div>

            {/* Description */}
            <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Description</label>
                {editing ? (
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="textarea-field"
                        rows={6}
                        maxLength={5000}
                    />
                ) : (
                    <p className="text-gray-300 text-sm whitespace-pre-wrap line-clamp-6">
                        {description || 'No description'}
                    </p>
                )}
                {editing && (
                    <p className="text-xs text-gray-500 mt-1">{description.length}/5000 characters</p>
                )}
            </div>

            {/* Actions */}
            {editing && (
                <div className="flex gap-3">
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="btn-primary flex items-center gap-2 flex-1"
                    >
                        <Save className="w-4 h-4" />
                        {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                        onClick={handleCancel}
                        disabled={saving}
                        className="btn-secondary flex items-center gap-2"
                    >
                        <X className="w-4 h-4" />
                        Cancel
                    </button>
                </div>
            )}

            {/* Message */}
            {message && (
                <div className={`mt-4 p-3 rounded-lg text-sm ${message.startsWith('✓') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                    {message}
                </div>
            )}
        </div>
    );
}
