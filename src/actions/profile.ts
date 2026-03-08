'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { getSession } from '@/lib/session';

export async function updateProfile(formData: FormData) {
    const session = await getSession();
    if (!session?.userId) return { error: 'Unauthorized' };

    const bio = formData.get('bio') as string;
    const location = formData.get('location') as string;
    const portfolioLink = formData.get('portfolioLink') as string;
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;

    try {
        await prisma.user.update({
            where: { id: session.userId as string },
            data: {
                bio,
                location,
                portfolioLink,
                firstName,
                lastName
            }
        });

        revalidatePath(`/profile/${session.userId}`);
        return { success: true };

    } catch (error) {
        console.error("Profile update failed:", error);
        return { error: 'Failed to update profile' };
    }
}

export async function toggleFollow(targetUserId: string) {
    const session = await getSession();
    if (!session?.userId) return { error: 'Unauthorized' };

    const currentUserId = session.userId as string;

    if (currentUserId === targetUserId) return { error: 'Cannot follow yourself' };

    try {
        const existingFollow = await prisma.follows.findUnique({
            where: {
                followerId_followingId: {
                    followerId: currentUserId,
                    followingId: targetUserId
                }
            }
        });

        if (existingFollow) {
            // Unfollow
            await prisma.follows.delete({
                where: {
                    followerId_followingId: {
                        followerId: currentUserId,
                        followingId: targetUserId
                    }
                }
            });
        } else {
            // Follow
            await prisma.follows.create({
                data: {
                    followerId: currentUserId,
                    followingId: targetUserId
                }
            });

            // Create Notification
            await prisma.notification.create({
                data: {
                    type: 'FOLLOW',
                    receiverId: targetUserId,
                    actorId: currentUserId,
                    isRead: false
                }
            });
        }

        revalidatePath(`/profile/${targetUserId}`);
        return { success: true };

    } catch (error) {
        console.error("Toggle follow failed:", error);
        return { error: 'Failed to update follow status' };
    }
}
