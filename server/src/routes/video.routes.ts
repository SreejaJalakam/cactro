import { Router } from 'express';
import { isAuthenticated } from '../middleware/auth';
import { YouTubeService } from '../services/youtube.service';
import { AIService } from '../services/ai.service';
import { LoggerService } from '../services/logger.service';

const router = Router();

// Get video details
router.get('/:videoId', isAuthenticated, async (req, res) => {
    try {
        const user = req.user as any;
        const { videoId } = req.params;

        const youtubeService = new YouTubeService(user.accessToken, user.refreshToken);
        const video = await youtubeService.getVideoDetails(videoId);

        await LoggerService.logEvent({
            userId: user.id,
            eventType: 'VIDEO_FETCH',
            resource: `video:${videoId}`,
            action: 'GET',
            metadata: { title: video.snippet?.title },
            req
        });

        res.json(video);
    } catch (error: any) {
        console.error('Get video error:', error);
        res.status(500).json({ error: error.message || 'Failed to fetch video' });
    }
});

// Update video metadata
router.put('/:videoId', isAuthenticated, async (req, res) => {
    try {
        const user = req.user as any;
        const { videoId } = req.params;
        const { title, description } = req.body;

        if (!title && !description) {
            return res.status(400).json({ error: 'Title or description required' });
        }

        const youtubeService = new YouTubeService(user.accessToken, user.refreshToken);
        const updatedVideo = await youtubeService.updateVideo(videoId, title, description);

        await LoggerService.logEvent({
            userId: user.id,
            eventType: 'VIDEO_UPDATE',
            resource: `video:${videoId}`,
            action: 'PUT',
            metadata: { title, description },
            req
        });

        res.json(updatedVideo);
    } catch (error: any) {
        console.error('Update video error:', error);
        res.status(500).json({ error: error.message || 'Failed to update video' });
    }
});

// Get AI title suggestions
router.get('/:videoId/ai-suggestions', isAuthenticated, async (req, res) => {
    try {
        const user = req.user as any;
        const { videoId } = req.params;

        const youtubeService = new YouTubeService(user.accessToken, user.refreshToken);
        const video = await youtubeService.getVideoDetails(videoId);

        const currentTitle = video.snippet?.title || '';
        const description = video.snippet?.description;

        const suggestions = await AIService.generateTitleSuggestions(currentTitle, description);

        await LoggerService.logEvent({
            userId: user.id,
            eventType: 'AI_SUGGESTION_GENERATE',
            resource: `video:${videoId}`,
            action: 'GET',
            metadata: { currentTitle, suggestions },
            req
        });

        res.json({ suggestions });
    } catch (error: any) {
        console.error('AI suggestions error:', error);
        res.status(500).json({ error: error.message || 'Failed to generate suggestions' });
    }
});

export default router;
