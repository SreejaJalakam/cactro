'use client';

import { useState } from 'react';
import { videoAPI } from '@/lib/api';
import { Sparkles, RefreshCw } from 'lucide-react';

interface AISuggestionsProps {
    videoId: string;
}

export default function AISuggestions({ videoId }: AISuggestionsProps) {
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [applying, setApplying] = useState<number | null>(null);

    const generateSuggestions = async () => {
        setLoading(true);
        setError('');
        setSuggestions([]);
        try {
            const response = await videoAPI.getAISuggestions(videoId);
            setSuggestions(response.data.suggestions);
        } catch (err: any) {
            setError(err.response?.data?.error || 'Failed to generate suggestions');
        } finally {
            setLoading(false);
        }
    };

    const applySuggestion = async (title: string, index: number) => {
        setApplying(index);
        try {
            await videoAPI.updateVideo(videoId, { title });
            alert('Title updated successfully!');
            setSuggestions([]);
        } catch (err: any) {
            alert(err.response?.data?.error || 'Failed to apply suggestion');
        } finally {
            setApplying(null);
        }
    };

    return (
        <div className="glass-card p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                    AI Title Suggestions
                </h2>

                <button
                    onClick={generateSuggestions}
                    disabled={loading}
                    className="btn-primary flex items-center gap-2"
                >
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                    {loading ? 'Generating...' : 'Generate'}
                </button>
            </div>

            {error && (
                <div className="bg-red-500/20 text-red-400 p-3 rounded-lg text-sm mb-4">
                    {error}
                </div>
            )}

            {suggestions.length > 0 && (
                <div className="space-y-3">
                    {suggestions.map((suggestion, index) => (
                        <div
                            key={index}
                            className="bg-white/5 border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-all"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="bg-purple-500/20 text-purple-400 text-xs font-semibold px-2 py-1 rounded">
                                            Option {index + 1}
                                        </span>
                                    </div>
                                    <p className="text-gray-200">{suggestion}</p>
                                </div>

                                <button
                                    onClick={() => applySuggestion(suggestion, index)}
                                    disabled={applying !== null}
                                    className="btn-secondary text-sm whitespace-nowrap"
                                >
                                    {applying === index ? 'Applying...' : 'Apply'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!loading && suggestions.length === 0 && !error && (
                <div className="text-center text-gray-400 py-8">
                    <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Click "Generate" to get AI-powered title suggestions</p>
                </div>
            )}
        </div>
    );
}
