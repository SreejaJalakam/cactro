import { Router } from 'express';
import passport from 'passport';
import { LoggerService } from '../services/logger.service';

const router = Router();

// Initiate Google OAuth
router.get('/google', passport.authenticate('google', {
    scope: [
        'profile',
        'email',
        'https://www.googleapis.com/auth/youtube.force-ssl'
    ],
    accessType: 'offline',
    prompt: 'consent'
}));

// OAuth callback
router.get('/google/callback',
    passport.authenticate('google', { failureRedirect: `${process.env.CLIENT_URL}/login?error=auth_failed` }),
    async (req, res) => {
        try {
            const user = req.user as any;

            await LoggerService.logEvent({
                userId: user.id,
                eventType: 'AUTH_LOGIN',
                resource: 'user',
                action: 'LOGIN',
                metadata: { email: user.email },
                req
            });

            res.redirect(`${process.env.CLIENT_URL}/dashboard`);
        } catch (error) {
            res.redirect(`${process.env.CLIENT_URL}/login?error=callback_failed`);
        }
    }
);

// Logout
router.post('/logout', async (req, res) => {
    const user = req.user as any;

    if (user) {
        await LoggerService.logEvent({
            userId: user.id,
            eventType: 'AUTH_LOGOUT',
            resource: 'user',
            action: 'LOGOUT',
            req
        });
    }

    req.logout((err) => {
        if (err) {
            return res.status(500).json({ error: 'Logout failed' });
        }
        res.json({ message: 'Logged out successfully' });
    });
});

// Get current user
router.get('/me', (req, res) => {
    if (!req.isAuthenticated()) {
        return res.status(401).json({ error: 'Not authenticated' });
    }

    const user = req.user as any;
    res.json({
        id: user.id,
        email: user.email,
        name: user.name,
        picture: user.picture
    });
});

export default router;
