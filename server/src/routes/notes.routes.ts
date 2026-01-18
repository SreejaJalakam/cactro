import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { isAuthenticated } from '../middleware/auth';
import { LoggerService } from '../services/logger.service';

const router = Router();
const prisma = new PrismaClient();

// Get notes for a video
router.get('/video/:videoId', isAuthenticated, async (req, res) => {
    try {
        const user = req.user as any;
        const { videoId } = req.params;
        const { search, tags } = req.query;

        let where: any = {
            userId: user.id,
            videoId
        };

        // Add search filter
        if (search && typeof search === 'string') {
            where.content = {
                contains: search,
                mode: 'insensitive'
            };
        }

        // Add tag filter (SQLite: tags stored as comma-separated string)
        if (tags && typeof tags === 'string') {
            const tagArray = tags.split(',').map(t => t.trim());
            // Search for any of the tags in the comma-separated string
            where.OR = tagArray.map(tag => ({
                tags: { contains: tag }
            }));
        }

        const notes = await prisma.note.findMany({
            where,
            orderBy: { createdAt: 'desc' }
        });

        await LoggerService.logEvent({
            userId: user.id,
            eventType: 'NOTE_FETCH',
            resource: `video:${videoId}`,
            action: 'GET',
            metadata: { count: notes.length, search, tags },
            req
        });

        res.json(notes);
    } catch (error: any) {
        console.error('Get notes error:', error);
        res.status(500).json({ error: error.message || 'Failed to fetch notes' });
    }
});

// Create a note
router.post('/video/:videoId', isAuthenticated, async (req, res) => {
    try {
        const user = req.user as any;
        const { videoId } = req.params;
        const { content, tags } = req.body;

        if (!content || content.trim().length === 0) {
            return res.status(400).json({ error: 'Note content is required' });
        }

        const note = await prisma.note.create({
            data: {
                userId: user.id,
                videoId,
                content,
                tags: Array.isArray(tags) ? tags.join(',') : (tags || '')
            }
        });

        await LoggerService.logEvent({
            userId: user.id,
            eventType: 'NOTE_CREATE',
            resource: `note:${note.id}`,
            action: 'POST',
            metadata: { videoId, tags },
            req
        });

        res.status(201).json(note);
    } catch (error: any) {
        console.error('Create note error:', error);
        res.status(500).json({ error: error.message || 'Failed to create note' });
    }
});

// Update a note
router.put('/:noteId', isAuthenticated, async (req, res) => {
    try {
        const user = req.user as any;
        const { noteId } = req.params;
        const { content, tags } = req.body;

        // Verify ownership
        const existingNote = await prisma.note.findFirst({
            where: { id: noteId, userId: user.id }
        });

        if (!existingNote) {
            return res.status(404).json({ error: 'Note not found' });
        }

        const note = await prisma.note.update({
            where: { id: noteId },
            data: {
                content: content !== undefined ? content : existingNote.content,
                tags: tags !== undefined ? (Array.isArray(tags) ? tags.join(',') : tags) : existingNote.tags
            }
        });

        await LoggerService.logEvent({
            userId: user.id,
            eventType: 'NOTE_UPDATE',
            resource: `note:${noteId}`,
            action: 'PUT',
            metadata: { content: content?.substring(0, 100), tags },
            req
        });

        res.json(note);
    } catch (error: any) {
        console.error('Update note error:', error);
        res.status(500).json({ error: error.message || 'Failed to update note' });
    }
});

// Delete a note
router.delete('/:noteId', isAuthenticated, async (req, res) => {
    try {
        const user = req.user as any;
        const { noteId } = req.params;

        // Verify ownership
        const existingNote = await prisma.note.findFirst({
            where: { id: noteId, userId: user.id }
        });

        if (!existingNote) {
            return res.status(404).json({ error: 'Note not found' });
        }

        await prisma.note.delete({
            where: { id: noteId }
        });

        await LoggerService.logEvent({
            userId: user.id,
            eventType: 'NOTE_DELETE',
            resource: `note:${noteId}`,
            action: 'DELETE',
            req
        });

        res.json({ message: 'Note deleted successfully' });
    } catch (error: any) {
        console.error('Delete note error:', error);
        res.status(500).json({ error: error.message || 'Failed to delete note' });
    }
});

// Search notes across all videos
router.get('/search', isAuthenticated, async (req, res) => {
    try {
        const user = req.user as any;
        const { q, tags } = req.query;

        let where: any = { userId: user.id };

        if (q && typeof q === 'string') {
            where.content = {
                contains: q,
                mode: 'insensitive'
            };
        }

        if (tags && typeof tags === 'string') {
            const tagArray = tags.split(',').map(t => t.trim());
            // Search for any of the tags in the comma-separated string
            where.OR = tagArray.map(tag => ({
                tags: { contains: tag }
            }));
        }

        const notes = await prisma.note.findMany({
            where,
            orderBy: { createdAt: 'desc' }
        });

        await LoggerService.logEvent({
            userId: user.id,
            eventType: 'NOTE_SEARCH',
            resource: 'notes',
            action: 'GET',
            metadata: { query: q, tags, count: notes.length },
            req
        });

        res.json(notes);
    } catch (error: any) {
        console.error('Search notes error:', error);
        res.status(500).json({ error: error.message || 'Failed to search notes' });
    }
});

export default router;
