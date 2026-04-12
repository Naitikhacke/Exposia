import { Navbar } from "@/components/layout/navbar";
import { LandingPage } from "@/components/features/landing/landing-page";
import { FeedPage } from "@/components/features/feed/feed-page";
import { cookies } from "next/headers";
import { decrypt } from "@/lib/session";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;
  const payload = await decrypt(session);

  let user = null;
  if (payload?.userId) {
    user = await prisma.user.findUnique({
      where: { id: payload.userId as string },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        field: true,
        _count: {
          select: {
            followedBy: true,
            following: true,
            projects: true,
            items: true
          }
        }
      }
    });
  }

  // Fetch real projects for the feed
  const realProjects = await prisma.project.findMany({
    take: 10,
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

  // Fetch platform activity
  // eslint-disable-next-line react-hooks/purity
  const last24h = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const [newProjectsCount, newUsersCount, realTrendingProjects] = await Promise.all([
    prisma.project.count({
      where: { createdAt: { gte: last24h } }
    }),
    prisma.user.count({
      where: { createdAt: { gte: last24h } }
    }),
    prisma.project.findMany({
      take: 4,
      orderBy: { likes: { _count: 'desc' } },
      include: {
        user: {
          select: { firstName: true, lastName: true }
        },
        _count: {
          select: { likes: true }
        }
      }
    })
  ]);

  const activityByDate = {
    newProjects: newProjectsCount,
    newCreators: newUsersCount
  };

  const trendingProjects = realTrendingProjects.map(p => ({
    id: p.id,
    title: p.title,
    creator: `${p.user.firstName} ${p.user.lastName}`,
    img: p.imageUrl || "/logo.png" // Using brand logo as generic fallback instead of sample imagery
  }));

  const trendingTags = ["#3DArt", "#ConceptArt", "#Blender", "#Animation", "#Illustration"]; // Still static but better than "sample"

  // Fetch user likes if logged in
  const userLikes = user ? await prisma.like.findMany({
    where: { userId: user.id },
    select: { projectId: true }
  }) : [];
  const likedProjectIds = new Set(userLikes.map(l => l.projectId));

  const posts = realProjects.map((project) => ({
    id: project.id,
    creator: {
      id: project.user.id,
      name: `${project.user.firstName} ${project.user.lastName}`,
      role: project.user.field || project.user.role || "Creator",
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${project.user.id}`
    },
    content: {
      type: (project.uploadType || "image") as "image" | "video" | "3d_model" | "3d_asset",
      src: project.fileUrl || project.imageUrl || "/logo.png", // Generic fallback
      aspectRatio: "video" // simplified for now
    },
    title: project.title,
    description: project.description,
    tags: ["Project"], // Tagging system to be implemented
    stats: { likes: project._count.likes },
    isLiked: likedProjectIds.has(project.id)
  }));

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-black overflow-x-hidden">
      {user ? (
        <FeedPage
          posts={posts}
          user={user}
          activity={activityByDate}
          trendingProjects={trendingProjects}
          trendingTags={trendingTags}
        />
      ) : (
        <LandingPage />
      )}
    </main>
  );
}
