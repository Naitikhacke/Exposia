'use server'

import { prisma } from '@/lib/prisma';

export type SearchResultType = 'user' | 'project';

export interface SearchResult {
    id: string;
    type: SearchResultType;
    title: string; // User name or Project title
    subtitle: string; // User email or Project description fragment
    imageUrl?: string | null;
    meta?: string; // e.g. "Pro Artist" or "3D Model"
}

export async function searchGlobal(query: string): Promise<SearchResult[]> {
    if (!query || query.trim().length < 2) {
        return [];
    }

    const searchTerm = query.trim();

    // 1. Search Users
    const users = await prisma.user.findMany({
        where: {
            OR: [
                { firstName: { contains: searchTerm } }, // Case insensitive by default in SQLite? Need to check DB provider. Prisma generic usually case-insensitive depending on provider.
                // SQLite is case-insensitive for ASCII characters in LIKE.
                { lastName: { contains: searchTerm } },
                { email: { contains: searchTerm } },
            ]
        },
        take: 5,
        select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            field: true, // e.g. "UI/UX"
        }
    });

    // 2. Search Projects
    const projects = await prisma.project.findMany({
        where: {
            OR: [
                { title: { contains: searchTerm } },
                { description: { contains: searchTerm } },
            ]
        },
        take: 10,
        select: {
            id: true,
            title: true,
            description: true,
            imageUrl: true,
            uploadType: true,
            user: {
                select: {
                    firstName: true,
                    lastName: true
                }
            }
        }
    });

    // 3. Format Results
    const userResults: SearchResult[] = users.map(u => ({
        id: u.id,
        type: 'user',
        title: `${u.firstName} ${u.lastName}`,
        subtitle: u.field || u.email,
        imageUrl: null, // User avatar not in DB yet or derived? Using placeholder in UI usually.
        meta: 'Creator'
    }));

    const projectResults: SearchResult[] = projects.map(p => ({
        id: p.id,
        type: 'project',
        title: p.title,
        subtitle: `by ${p.user.firstName} ${p.user.lastName}`,
        imageUrl: p.imageUrl,
        meta: formatUploadType(p.uploadType)
    }));

    return [...userResults, ...projectResults];
}

function formatUploadType(type: string): string {
    switch (type) {
        case '3d_model': return '3D Model';
        case 'video': return 'Video';
        case 'image': return 'Image';
        default: return 'Project';
    }
}
