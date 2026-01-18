import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Auth API
export const authAPI = {
    getMe: () => api.get('/auth/me'),
    logout: () => api.post('/auth/logout'),
};

// Video API
export const videoAPI = {
    getVideo: (videoId: string) => api.get(`/api/videos/${videoId}`),
    updateVideo: (videoId: string, data: { title?: string; description?: string }) =>
        api.put(`/api/videos/${videoId}`, data),
    getAISuggestions: (videoId: string) => api.get(`/api/videos/${videoId}/ai-suggestions`),
};

// Comment API
export const commentAPI = {
    getComments: (videoId: string) => api.get(`/api/comments/video/${videoId}`),
    addComment: (videoId: string, text: string) =>
        api.post(`/api/comments/video/${videoId}`, { text }),
    replyToComment: (commentId: string, text: string) =>
        api.post(`/api/comments/${commentId}/reply`, { text }),
    deleteComment: (commentId: string) => api.delete(`/api/comments/${commentId}`),
};

// Notes API
export const notesAPI = {
    getNotes: (videoId: string, params?: { search?: string; tags?: string }) =>
        api.get(`/api/notes/video/${videoId}`, { params }),
    createNote: (videoId: string, data: { content: string; tags: string[] }) =>
        api.post(`/api/notes/video/${videoId}`, data),
    updateNote: (noteId: string, data: { content?: string; tags?: string[] }) =>
        api.put(`/api/notes/${noteId}`, data),
    deleteNote: (noteId: string) => api.delete(`/api/notes/${noteId}`),
    searchNotes: (params: { q?: string; tags?: string }) =>
        api.get('/api/notes/search', { params }),
};

export default api;
