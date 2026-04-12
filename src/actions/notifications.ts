'use server'

import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/session';

export async function fetchNotifications() {
    const session = await getSession();
    const typedSession = session as { "userId"?: string } | null | undefined;
    if (!typedSession?.userId) return [];

    try {
        const notifications = await prisma.notification.findMany({
            where: { receiverId: typedSession.userId },
            orderBy: { createdAt: 'desc' },
            take: 20,
            include: {
                actor: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        // Add avatar URL if it existed in Schema
                    }
                }
            }
        });
        return notifications;
    } catch (error) {
        console.error("Error fetching notifications:", error);
        return [];
    }
}

export async function getUnreadCount() {
    const session = await getSession();
    const typedSession = session as { "userId"?: string } | null | undefined;
    if (!typedSession?.userId) return 0;

    try {
        const count = await prisma.notification.count({
            where: {
                receiverId: typedSession.userId,
                isRead: false
            }
        });
        return count;
    } catch (error) {
        return 0;
    }
}

export async function markNotificationRead(id: string) {
    const session = await getSession();
    const typedSession = session as { "userId"?: string } | null | undefined;
    if (!typedSession?.userId) return { error: 'Unauthorized' };

    try {
        await prisma.notification.update({
            where: { id },
            data: { isRead: true }
        });
        return { success: true };
    } catch (error) {
        return { error: 'Failed to mark as read' };
    }
}

export async function markAllRead() {
    const session = await getSession();
    const typedSession = session as { "userId"?: string } | null | undefined;
    if (!typedSession?.userId) return { error: 'Unauthorized' };

    try {
        await prisma.notification.updateMany({
            where: {
                receiverId: typedSession.userId,
                isRead: false
            },
            data: { isRead: true }
        });
        return { success: true };
    } catch (error) {
        return { error: 'Failed' };
    }
}

export async function createNotification(data: {
    receiverId: string;
    actorId: string;
    type: string;
    entityId?: string;
}) {
    // Don't notify yourself
    if (data.receiverId === data.actorId) return;

    try {
        await prisma.notification.create({
            data: {
                receiverId: data.receiverId,
                actorId: data.actorId,
                type: data.type,
                entityId: data.entityId,
            },
        });
    } catch (error) {
        console.error("Error creating notification:", error);
    }
}
