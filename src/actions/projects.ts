'use server'

import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/session';

export async function getProjectById(id: string) {
    if (!id) return null;

    try {
        const project = await prisma.project.findUnique({
            where: { id },
            include: {
                user: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                    }
                },
                _count: {
                    select: { likes: true }
                }
            }
        });

        if (!project) return null;

        // Check ownership
        const session = await getSession();
        const typedSession = session as { "userId"?: string } | null | undefined;
        const currentUserId = typedSession?.userId;

        const isOwner = currentUserId === project.userId;

        // Check if current user liked it
        let isLiked = false;
        if (currentUserId) {
            const like = await prisma.like.findUnique({
                where: {
                    projectId_userId: {
                        projectId: id,
                        userId: currentUserId as string
                    }
                }
            });
            isLiked = !!like;
        }

        return {
            ...project,
            isOwner,
            isLiked,
            likesCount: project._count.likes
        };

    } catch (error) {
        console.error("Error fetching project:", error);
        return null;
    }
}

export async function toggleLike(projectId: string) {
    const session = await getSession();
    const typedSession = session as { "userId"?: string } | null | undefined;
    if (!typedSession?.userId) return { error: 'Unauthorized' };

    const userId = typedSession.userId as string;

    try {
        const existingLike = await prisma.like.findUnique({
            where: {
                projectId_userId: {
                    projectId,
                    userId
                }
            }
        });

        if (existingLike) {
            await prisma.like.delete({
                where: {
                    projectId_userId: {
                        projectId,
                        userId
                    }
                }
            });
            return { success: true, liked: false };
        } else {
            await prisma.like.create({
                data: {
                    projectId,
                    userId
                }
            });

            // Optional: Create notification for project owner
            const project = await prisma.project.findUnique({ where: { id: projectId } });
            if (project && project.userId !== userId) {
                await prisma.notification.create({
                    data: {
                        type: 'PROJECT_LIKE',
                        receiverId: project.userId,
                        actorId: userId,
                        entityId: projectId
                    }
                });
            }

            return { success: true, liked: true };
        }
    } catch (error) {
        console.error("Toggle like failed:", error);
        return { error: 'Failed to update like status' };
    }
}
