import { Router } from 'express';
import { isAuthenticated } from '../middleware/auth';
import { YouTubeService } from '../services/youtube.service';
import { LoggerService } from '../services/logger.service';

const router = Router();

// Get comments for a video
router.get('/video/:videoId', isAuthenticated, async (req, res) => {
    try {
        const user = req.user as any;
        const { videoId } = req.params;

        const youtubeService = new YouTubeService(user.accessToken, user.refreshToken);
        const comments = await youtubeService.getComments(videoId);

        await LoggerService.logEvent({
            userId: user.id,
            eventType: 'COMMENT_FETCH',
            resource: `video:${videoId}`,
            action: 'GET',
            metadata: { count: comments.length },
            req
        });

        res.json(comments);
    } catch (error: any) {
        console.error('Get comments error:', error);
        res.status(500).json({ error: error.message || 'Failed to fetch comments' });
    }
});

// Add a comment to a video
router.post('/video/:videoId', isAuthenticated, async (req, res) => {
    try {
        const user = req.user as any;
        const { videoId } = req.params;
        const { text } = req.body;

        if (!text || text.trim().length === 0) {
            return res.status(400).json({ error: 'Comment text is required' });
        }

        const youtubeService = new YouTubeService(user.accessToken, user.refreshToken);
        const comment = await youtubeService.addComment(videoId, text);

        await LoggerService.logEvent({
            userId: user.id,
            eventType: 'COMMENT_ADD',
            resource: `video:${videoId}`,
            action: 'POST',
            metadata: { text: text.substring(0, 100) },
            req
        });

        res.json(comment);
    } catch (error: any) {
        console.error('Add comment error:', error);
        res.status(500).json({ error: error.message || 'Failed to add comment' });
    }
});

// Reply to a comment
router.post('/:commentId/reply', isAuthenticated, async (req, res) => {
    try {
        const user = req.user as any;
        const { commentId } = req.params;
        const { text } = req.body;

        if (!text || text.trim().length === 0) {
            return res.status(400).json({ error: 'Reply text is required' });
        }

        const youtubeService = new YouTubeService(user.accessToken, user.refreshToken);
        const reply = await youtubeService.replyToComment(commentId, text);

        await LoggerService.logEvent({
            userId: user.id,
            eventType: 'COMMENT_REPLY',
            resource: `comment:${commentId}`,
            action: 'POST',
            metadata: { text: text.substring(0, 100) },
            req
        });

        res.json(reply);
    } catch (error: any) {
        console.error('Reply to comment error:', error);
        res.status(500).json({ error: error.message || 'Failed to reply to comment' });
    }
});

// Delete a comment
router.delete('/:commentId', isAuthenticated, async (req, res) => {
    try {
        const user = req.user as any;
        const { commentId } = req.params;

        const youtubeService = new YouTubeService(user.accessToken, user.refreshToken);
        await youtubeService.deleteComment(commentId);

        await LoggerService.logEvent({
            userId: user.id,
            eventType: 'COMMENT_DELETE',
            resource: `comment:${commentId}`,
            action: 'DELETE',
            req
        });

        res.json({ message: 'Comment deleted successfully' });
    } catch (error: any) {
        console.error('Delete comment error:', error);
        res.status(500).json({ error: error.message || 'Failed to delete comment' });
    }
});

export default router;
