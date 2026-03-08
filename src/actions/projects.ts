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
                }
            }
        });

        if (!project) return null;

        // Check ownership
        const session = await getSession();
        // session.userId is inside the payload
        // @ts-ignore
        const currentUserId = session?.userId;

        const isOwner = currentUserId === project.userId;

        return {
            ...project,
            isOwner
        };

    } catch (error) {
        console.error("Error fetching project:", error);
        return null;
    }
}
