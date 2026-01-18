'use client';

import { useState, useEffect } from 'react';
import { notesAPI } from '@/lib/api';
import { StickyNote, Plus, Search, Tag, Edit2, Trash2, X } from 'lucide-react';

interface NotesSectionProps {
    videoId: string;
}

export default function NotesSection({ videoId }: NotesSectionProps) {
    const [notes, setNotes] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingNote, setEditingNote] = useState<any>(null);
    const [content, setContent] = useState('');
    const [tags, setTags] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [filterTags, setFilterTags] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (videoId) {
            fetchNotes();
        }
    }, [videoId, searchQuery, filterTags]);

    const fetchNotes = async () => {
        setLoading(true);
        try {
            const params: any = {};
            if (searchQuery) params.search = searchQuery;
            if (filterTags) params.tags = filterTags;

            const response = await notesAPI.getNotes(videoId, params);
            setNotes(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async () => {
        if (!content.trim()) return;

        setSubmitting(true);
        try {
            const tagArray = tags.split(',').map(t => t.trim()).filter(t => t);

            if (editingNote) {
                await notesAPI.updateNote(editingNote.id, { content, tags: tagArray });
            } else {
                await notesAPI.createNote(videoId, { content, tags: tagArray });
            }

            resetForm();
            fetchNotes();
        } catch (err: any) {
            alert(err.response?.data?.error || 'Failed to save note');
        } finally {
            setSubmitting(false);
        }
    };

    const handleEdit = (note: any) => {
        setEditingNote(note);
        setContent(note.content);
        // Handle tags as either string or array (for SQLite compatibility)
        const tagsStr = typeof note.tags === 'string'
            ? note.tags
            : Array.isArray(note.tags)
                ? note.tags.join(', ')
                : '';
        setTags(tagsStr);
        setShowForm(true);
    };

    const handleDelete = async (noteId: string) => {
        if (!confirm('Are you sure you want to delete this note?')) return;

        try {
            await notesAPI.deleteNote(noteId);
            fetchNotes();
        } catch (err: any) {
            alert(err.response?.data?.error || 'Failed to delete note');
        }
    };

    const resetForm = () => {
        setContent('');
        setTags('');
        setShowForm(false);
        setEditingNote(null);
    };

    return (
        <div className="glass-card p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <StickyNote className="w-5 h-5 text-primary-400" />
                    Notes
                </h2>

                {!showForm && (
                    <button
                        onClick={() => setShowForm(true)}
                        className="btn-primary flex items-center gap-2 text-sm"
                    >
                        <Plus className="w-4 h-4" />
                        Add Note
                    </button>
                )}
            </div>

            {/* Search & Filter */}
            <div className="mb-4 space-y-2">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search notes..."
                        className="input-field pl-10"
                    />
                </div>

                <div className="relative">
                    <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        value={filterTags}
                        onChange={(e) => setFilterTags(e.target.value)}
                        placeholder="Filter by tags (comma-separated)"
                        className="input-field pl-10"
                    />
                </div>
            </div>

            {/* Note Form */}
            {showForm && (
                <div className="bg-white/5 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold">
                            {editingNote ? 'Edit Note' : 'New Note'}
                        </h3>
                        <button onClick={resetForm} className="text-gray-400 hover:text-white">
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Write your note..."
                        className="textarea-field mb-2"
                        rows={4}
                    />

                    <input
                        type="text"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        placeholder="Tags (comma-separated, e.g., editing, intro, audio)"
                        className="input-field mb-3"
                    />

                    <div className="flex gap-2">
                        <button
                            onClick={handleSubmit}
                            disabled={submitting || !content.trim()}
                            className="btn-primary flex-1"
                        >
                            {submitting ? 'Saving...' : editingNote ? 'Update' : 'Save'}
                        </button>
                        <button
                            onClick={resetForm}
                            className="btn-secondary"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* Notes List */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
                {loading ? (
                    <div className="text-center text-gray-400 py-4">Loading notes...</div>
                ) : notes.length === 0 ? (
                    <div className="text-center text-gray-400 py-8">
                        <StickyNote className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No notes yet. Add your first note!</p>
                    </div>
                ) : (
                    notes.map((note) => (
                        <div key={note.id} className="bg-white/5 rounded-lg p-4 hover:bg-white/10 transition-all">
                            <div className="flex justify-between gap-3 mb-2">
                                <p className="text-sm text-gray-200 flex-1">{note.content}</p>
                                <div className="flex gap-1">
                                    <button
                                        onClick={() => handleEdit(note)}
                                        className="text-primary-400 hover:text-primary-300"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(note.id)}
                                        className="text-red-400 hover:text-red-300"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Handle tags as string (SQLite) or array */}
                            {(() => {
                                const tagsArray = typeof note.tags === 'string'
                                    ? note.tags.split(',').map(t => t.trim()).filter(t => t)
                                    : Array.isArray(note.tags)
                                        ? note.tags
                                        : [];

                                return tagsArray.length > 0 && (
                                    <div className="flex flex-wrap gap-1">
                                        {tagsArray.map((tag: string, idx: number) => (
                                            <span
                                                key={idx}
                                                className="bg-primary-500/20 text-primary-300 text-xs px-2 py-1 rounded-full"
                                            >
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                );
                            })()}

                            <div className="text-xs text-gray-500 mt-2">
                                {new Date(note.createdAt).toLocaleString()}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
