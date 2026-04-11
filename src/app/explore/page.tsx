import { cookies } from "next/headers";
import { decrypt } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { ExploreClient } from "./explore-client";

export default async function ExplorePage() {
    const cookieStore = await cookies();
    const session = cookieStore.get("session")?.value;
    const payload = await decrypt(session);

    let user = null;
    if (payload?.userId) {
        user = await prisma.user.findUnique({
            where: { id: payload.userId as string },
            select: { id: true, firstName: true, lastName: true, email: true }
        });
    }

    const realProjects = await prisma.project.findMany({
        take: 30,
        orderBy: { createdAt: 'desc' },
        include: {
            user: {
                select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                    role: true,
                    field: true
                }
            },
            _count: {
                select: { likes: true }
            }
        }
    });

    // Fetch user likes if logged in
    const userLikes = user ? await prisma.like.findMany({
        where: { userId: user.id },
        select: { projectId: true }
    }) : [];
    const likedProjectIds = new Set(userLikes.map(l => l.projectId));

    const initialPosts = realProjects.map(p => ({
        id: p.id,
        creator: {
            id: p.user.id,
            name: `${p.user.firstName} ${p.user.lastName}`,
            role: p.user.field || p.user.role || "Creator",
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.user.id}`
        },
        content: {
            type: (p.uploadType || "image") as "image" | "video" | "3d_model" | "3d_asset",
            src: p.fileUrl || p.imageUrl || "/logo.png",
            aspectRatio: "video"
        },
        title: p.title,
        description: p.description,
        tags: ["Project"], // Simple fallback
        stats: { likes: p._count.likes },
        isLiked: likedProjectIds.has(p.id)
    }));

    return <ExploreClient user={user} initialPosts={initialPosts} />;
}
