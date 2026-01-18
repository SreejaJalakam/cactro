import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.YOUTUBE_CLIENT_ID!,
            clientSecret: process.env.YOUTUBE_CLIENT_SECRET!,
            callbackURL: process.env.YOUTUBE_REDIRECT_URI || 'http://localhost:5000/auth/google/callback',
            scope: [
                'profile',
                'email',
                'https://www.googleapis.com/auth/youtube.force-ssl'
            ]
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                let user = await prisma.user.findUnique({
                    where: { googleId: profile.id }
                });

                if (!user) {
                    user = await prisma.user.create({
                        data: {
                            googleId: profile.id,
                            email: profile.emails?.[0]?.value || '',
                            name: profile.displayName,
                            picture: profile.photos?.[0]?.value,
                            accessToken,
                            refreshToken: refreshToken || ''
                        }
                    });
                } else {
                    // Update tokens
                    user = await prisma.user.update({
                        where: { id: user.id },
                        data: {
                            accessToken,
                            refreshToken: refreshToken || user.refreshToken
                        }
                    });
                }

                return done(null, user);
            } catch (error) {
                return done(error as Error);
            }
        }
    )
);

passport.serializeUser((user: any, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id: string, done) => {
    try {
        const user = await prisma.user.findUnique({ where: { id } });
        done(null, user);
    } catch (error) {
        done(error);
    }
});

export default passport;
