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
            projects: true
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
      }
    }
  });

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
      src: project.fileUrl || project.imageUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
      aspectRatio: "video" // simplified for now
    },
    title: project.title,
    description: project.description,
    tags: ["Project"], // Tagging system to be implemented
    stats: { likes: 0 } // Real stats to be implemented
  }));

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-black overflow-x-hidden">
      <Navbar user={user} />
      {user ? <FeedPage posts={posts} user={user} /> : <LandingPage />}
    </main>
  );
}
