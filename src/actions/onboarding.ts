'use server';

import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';

export async function completeOnboarding(data: {
    role: string;
    field: string;
    skills: string[];
    projects: { title: string; description: string }[];
    experience: string;
    tone: string;
    goal: string;
}) {
    const session = await getSession();
    if (!session?.userId) {
        return { error: 'Unauthorized' };
    }

    try {
        // 1. Update User Profile
        await prisma.user.update({
            where: { id: session.userId as string },
            data: {
                field: data.field,
                skills: data.skills.join(','),
                bio: data.experience, // Using experience as bio for now
                portfolioTone: data.tone,
                portfolioGoal: data.goal,
                // Role is already set during signup, but we could update it if needed
            },
        });

        // 2. Create Projects
        if (data.projects && data.projects.length > 0) {
            await prisma.project.createMany({
                data: data.projects.map((proj) => ({
                    userId: session.userId as string,
                    title: proj.title,
                    description: proj.description,
                    // imageUrl: can be added later or we can assign random placeholders
                    imageUrl: `https://source.unsplash.com/random/800x600/?${encodeURIComponent(proj.title)}`
                })),
            });
        }

    } catch (error) {
        console.error('Onboarding Error:', error);
        return { error: `Failed to save portfolio: ${(error as Error).message}` };
    }

    // 3. Redirect to Profile
    redirect(`/profile/${session.userId}`);
}
