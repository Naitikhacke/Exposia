'use server';

import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/session';
import { createNotification } from './notifications';
import { revalidatePath } from 'next/cache';

const COMMENTS_LIMIT = 500;
const COOLDOWN_SECONDS = 30;

export async function createComment(projectId: string, content: string, parentId?: string) {
    const session = await getSession();

    const typedSession = session as { "userId"?: string } | null | undefined;
    if (!typedSession?.userId) {
        return { error: 'Unauthorized' };
    }

    const userId = typedSession.userId as string;

    // 1. Validation
    if (!content || content.trim().length === 0) return { error: 'Comment cannot be empty' };
    if (content.length > COMMENTS_LIMIT) return { error: `Comment must be under ${COMMENTS_LIMIT} characters` };

    // 2. Cooldown Check
    const lastComment = await prisma.comment.findFirst({
        where: { authorId: userId },
        orderBy: { createdAt: 'desc' }
    });

    if (lastComment) {
        const timeSince = (Date.now() - new Date(lastComment.createdAt).getTime()) / 1000;
        if (timeSince < COOLDOWN_SECONDS) {
            return { error: `Please wait ${Math.ceil(COOLDOWN_SECONDS - timeSince)}s before commenting again` };
        }
    }

    try {
        // 3. Create Comment
        const comment = await prisma.comment.create({
            data: {
                content: content.trim(),
                projectId,
                authorId: userId,
                parentId
            },
            include: {
                project: true,
                parent: { include: { author: true } }
            }
        });

        // 4. Notifications

        // Notify Project Owner (if not self)
        if (comment.project.userId !== userId) {
            await createNotification({
                receiverId: comment.project.userId,
                actorId: userId,
                type: 'COMMENT',
                entityId: projectId
            });
        }

        // Notify Parent Comment Author (if reply, and if parent author is not self and not project owner - avoid double notify if same)
        if (parentId && comment.parent && comment.parent.authorId !== userId) {
            // Check if we didn't already notify them as project owner
            if (comment.parent.authorId !== comment.project.userId) {
                await createNotification({
                    receiverId: comment.parent.authorId,
                    actorId: userId,
                    type: 'REPLY',
                    entityId: projectId
                });
            }
        }

        revalidatePath(`/project/${projectId}`);
        return { success: true, comment };

    } catch (error) {
        console.error("Error creating comment:", error);
        return { error: 'Failed to post comment' };
    }
}

export async function getProjectComments(projectId: string) {
    try {
        const threadedComments = await prisma.comment.findMany({
            where: {
                projectId,
                parentId: null
            },
            include: {
                author: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                    }
                },
                replies: {
                    include: {
                        author: {
                            select: {
                                id: true,
                                firstName: true,
                                lastName: true,
                            }
                        }
                    },
                    orderBy: { createdAt: 'asc' }
                }
            },
            orderBy: { createdAt: 'desc' }
        });

        return { comments: threadedComments };

    } catch (error) {
        console.error("Error fetching comments:", error);
        return { comments: [] };
    }
}

export async function deleteComment(commentId: string) {
    const session = await getSession();
    const typedSession = session as { "userId"?: string } | null | undefined;
    if (!typedSession?.userId) return { error: 'Unauthorized' };
    const userId = typedSession.userId as string;

    try {
        const comment = await prisma.comment.findUnique({
            where: { id: commentId },
            include: { project: true }
        });

        if (!comment) return { error: 'Comment not found' };

        // Allow deletion if author OR project owner
        if (comment.authorId !== userId && comment.project.userId !== userId) {
            return { error: 'Unauthorized' };
        }

        await prisma.comment.delete({
            where: { id: commentId }
        });

        revalidatePath(`/project/${comment.projectId}`);
        return { success: true };

    } catch (error) {
        return { error: 'Failed to delete' };
    }
}
