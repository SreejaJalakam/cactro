'use client';

import { useState, useEffect } from 'react';
import { commentAPI } from '@/lib/api';
import { MessageSquare, Send, Trash2, Reply } from 'lucide-react';

interface CommentSectionProps {
    videoId: string;
}

export default function CommentSection({ videoId }: CommentSectionProps) {
    const [comments, setComments] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [newComment, setNewComment] = useState('');
    const [replyText, setReplyText] = useState('');
    const [replyingTo, setReplyingTo] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (videoId) {
            fetchComments();
        }
    }, [videoId]);

    const fetchComments = async () => {
        setLoading(true);
        try {
            const response = await commentAPI.getComments(videoId);
            setComments(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddComment = async () => {
        if (!newComment.trim()) return;

        setSubmitting(true);
        try {
            await commentAPI.addComment(videoId, newComment);
            setNewComment('');
            fetchComments();
        } catch (err: any) {
            alert(err.response?.data?.error || 'Failed to add comment');
        } finally {
            setSubmitting(false);
        }
    };

    const handleReply = async (commentId: string) => {
        if (!replyText.trim()) return;

        setSubmitting(true);
        try {
            await commentAPI.replyToComment(commentId, replyText);
            setReplyText('');
            setReplyingTo(null);
            fetchComments();
        } catch (err: any) {
            alert(err.response?.data?.error || 'Failed to reply');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (commentId: string) => {
        if (!confirm('Are you sure you want to delete this comment?')) return;

        try {
            await commentAPI.deleteComment(commentId);
            fetchComments();
        } catch (err: any) {
            alert(err.response?.data?.error || 'Failed to delete comment');
        }
    };

    return (
        <div className="glass-card p-6 animate-slide-up">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary-400" />
                Comments
            </h2>

            {/* Add Comment */}
            <div className="mb-6">
                <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    className="textarea-field mb-2"
                    rows={3}
                />
                <button
                    onClick={handleAddComment}
                    disabled={submitting || !newComment.trim()}
                    className="btn-primary flex items-center gap-2"
                >
                    <Send className="w-4 h-4" />
                    {submitting ? 'Posting...' : 'Post Comment'}
                </button>
            </div>

            {/* Comments List */}
            <div className="space-y-4 max-h-96 overflow-y-auto">
                {loading ? (
                    <div className="text-center text-gray-400 py-4">Loading comments...</div>
                ) : comments.length === 0 ? (
                    <div className="text-center text-gray-400 py-4">No comments yet</div>
                ) : (
                    comments.map((comment) => {
                        const topComment = comment.snippet?.topLevelComment?.snippet;
                        const commentId = comment.snippet?.topLevelComment?.id || comment.id;
                        const replies = comment.replies?.comments || [];

                        return (
                            <div key={comment.id} className="bg-white/5 rounded-lg p-4">
                                {/* Top Level Comment */}
                                <div className="flex gap-3">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-semibold text-sm">
                                                {topComment?.authorDisplayName || 'Unknown'}
                                            </span>
                                            <span className="text-xs text-gray-500">
                                                {new Date(topComment?.publishedAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-300 mb-2">
                                            {topComment?.textDisplay || topComment?.textOriginal}
                                        </p>

                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => setReplyingTo(replyingTo === commentId ? null : commentId)}
                                                className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1"
                                            >
                                                <Reply className="w-3 h-3" />
                                                Reply
                                            </button>
                                            <button
                                                onClick={() => handleDelete(commentId)}
                                                className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1"
                                            >
                                                <Trash2 className="w-3 h-3" />
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Reply Input */}
                                {replyingTo === commentId && (
                                    <div className="mt-3 ml-6">
                                        <textarea
                                            value={replyText}
                                            onChange={(e) => setReplyText(e.target.value)}
                                            placeholder="Write a reply..."
                                            className="textarea-field mb-2 text-sm"
                                            rows={2}
                                        />
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleReply(commentId)}
                                                disabled={submitting || !replyText.trim()}
                                                className="btn-primary text-xs"
                                            >
                                                {submitting ? 'Replying...' : 'Reply'}
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setReplyingTo(null);
                                                    setReplyText('');
                                                }}
                                                className="btn-secondary text-xs"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Replies */}
                                {replies.length > 0 && (
                                    <div className="mt-3 ml-6 space-y-2">
                                        {replies.map((reply: any) => (
                                            <div key={reply.id} className="bg-white/5 rounded p-3">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="font-semibold text-xs">
                                                        {reply.snippet?.authorDisplayName}
                                                    </span>
                                                    <span className="text-xs text-gray-500">
                                                        {new Date(reply.snippet?.publishedAt).toLocaleDateString()}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-gray-300">
                                                    {reply.snippet?.textDisplay || reply.snippet?.textOriginal}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
