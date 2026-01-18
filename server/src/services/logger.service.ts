import { PrismaClient } from '@prisma/client';
import { Request } from 'express';

const prisma = new PrismaClient();

export interface LogEventParams {
    userId?: string;
    eventType: string;
    resource: string;
    action: string;
    metadata?: any;
    req?: Request;
}

export class LoggerService {
    static async logEvent(params: LogEventParams) {
        try {
            const { userId, eventType, resource, action, metadata, req } = params;

            await prisma.eventLog.create({
                data: {
                    userId,
                    eventType,
                    resource,
                    action,
                    metadata: metadata ? JSON.stringify(metadata) : null,
                    ipAddress: req?.ip || req?.socket.remoteAddress,
                    userAgent: req?.get('user-agent'),
                    timestamp: new Date()
                }
            });
        } catch (error) {
            console.error('Failed to log event:', error);
            // Don't throw - logging failures shouldn't break the app
        }
    }

    static async getEventLogs(userId?: string, limit: number = 100) {
        return prisma.eventLog.findMany({
            where: userId ? { userId } : {},
            orderBy: { timestamp: 'desc' },
            take: limit
        });
    }
}
