import { google } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';

export class YouTubeService {
    private youtube;
    private oauth2Client: OAuth2Client;

    constructor(accessToken: string, refreshToken?: string) {
        this.oauth2Client = new google.auth.OAuth2(
            process.env.YOUTUBE_CLIENT_ID,
            process.env.YOUTUBE_CLIENT_SECRET,
            process.env.YOUTUBE_REDIRECT_URI
        );

        this.oauth2Client.setCredentials({
            access_token: accessToken,
            refresh_token: refreshToken
        });

        this.youtube = google.youtube({
            version: 'v3',
            auth: this.oauth2Client
        });
    }

    async getVideoDetails(videoId: string) {
        const response = await this.youtube.videos.list({
            part: ['snippet', 'statistics', 'status'],
            id: [videoId]
        });

        if (!response.data.items || response.data.items.length === 0) {
            throw new Error('Video not found');
        }

        return response.data.items[0];
    }

    async updateVideo(videoId: string, title?: string, description?: string) {
        const video = await this.getVideoDetails(videoId);

        const response = await this.youtube.videos.update({
            part: ['snippet'],
            requestBody: {
                id: videoId,
                snippet: {
                    ...video.snippet,
                    title: title || video.snippet?.title,
                    description: description || video.snippet?.description,
                    categoryId: video.snippet?.categoryId
                }
            }
        });

        return response.data;
    }

    async getComments(videoId: string, maxResults: number = 20) {
        const response = await this.youtube.commentThreads.list({
            part: ['snippet', 'replies'],
            videoId,
            maxResults,
            order: 'time'
        });

        return response.data.items || [];
    }

    async addComment(videoId: string, text: string) {
        const response = await this.youtube.commentThreads.insert({
            part: ['snippet'],
            requestBody: {
                snippet: {
                    videoId,
                    topLevelComment: {
                        snippet: {
                            textOriginal: text
                        }
                    }
                }
            }
        });

        return response.data;
    }

    async replyToComment(commentId: string, text: string) {
        const response = await this.youtube.comments.insert({
            part: ['snippet'],
            requestBody: {
                snippet: {
                    parentId: commentId,
                    textOriginal: text
                }
            }
        });

        return response.data;
    }

    async deleteComment(commentId: string) {
        await this.youtube.comments.delete({
            id: commentId
        });
    }
}
