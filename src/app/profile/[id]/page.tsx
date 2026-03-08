import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { MapPin, Link as LinkIcon, Calendar, Grid, List, Box, Info, MessageSquare, UserPlus } from "lucide-react";
import { PostCard } from "@/components/features/feed/post-card";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { cookies } from "next/headers";
import { decrypt } from "@/lib/session";
import { notFound } from "next/navigation";
import { ProfileTabs } from "./profile-tabs";
import { EditProfileDialog } from "./edit-profile-dialog";
import { FollowButton } from "./follow-button";

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const cookieStore = await cookies();
    const session = cookieStore.get("session")?.value;
    const payload = await decrypt(session);
    const currentUserId = payload?.userId as string | undefined;

    // Fetch the profile user (the one whose profile we are viewing)
    const user = await prisma.user.findUnique({
        where: { id },
        include: {
            _count: {
                select: {
                    followedBy: true,
                    following: true,
                    projects: true
                }
            },
            followedBy: {
                where: { followerId: currentUserId || "" }
            }
        }
    });

    // Fetch the current logged-in user (viewer) for the Navbar
    let currentUser = null;
    if (currentUserId) {
        currentUser = await prisma.user.findUnique({
            where: { id: currentUserId },
            select: { id: true, firstName: true, lastName: true, email: true }
        });
    }

    if (!user) {
        notFound();
    }

    const projects = await prisma.project.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: 'desc' }
    });

    // Transform projects to match PostCard props format if needed
    const profilePosts = projects.map(project => ({
        id: project.id,
        creator: {
            id: user.id,
            name: `${user.firstName} ${user.lastName}`,
            role: user.role || "Creator",
            avatar: "https://github.com/shadcn.png"
        },
        content: {
            type: "image" as const,
            src: project.imageUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
            aspectRatio: "video"
        },
        title: project.title,
        description: project.description,
        tags: user.skills ? user.skills.split(',').slice(0, 3) : ["StartUp"],
        stats: { likes: 0 } // Real stats can be added later
    }));

    const isOwnProfile = currentUserId === user.id;

    const isFollowing = user.followedBy.length > 0;

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar user={currentUser} />

            {/* Banner */}
            <div className="h-64 md:h-80 w-full relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20" />
                <img
                    src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop"
                    alt="Banner"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-6 relative -mt-24 mb-20">
                {/* Profile Header */}
                <div className="flex flex-col md:flex-row items-end gap-6 mb-8">
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-full p-1 bg-black relative z-10">
                        <div className="w-full h-full rounded-full overflow-hidden border-4 border-black bg-black">
                            <img
                                src="https://github.com/shadcn.png"
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    <div className="flex-1 pb-2">
                        <div className="flex items-center gap-3">
                            <h1 className="text-3xl md:text-4xl font-bold text-white mb-1">{user.firstName} {user.lastName}</h1>
                            {isOwnProfile && <EditProfileDialog user={user} />}
                        </div>
                        <p className="text-primary font-medium mb-2">{user.role || "Member"}</p>
                        {user.bio && <p className="text-gray-300 text-sm max-w-2xl mb-4 leading-relaxed">{user.bio}</p>}

                        <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
                            {user.location && (
                                <div className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4" />
                                    {user.location}
                                </div>
                            )}
                            {user.portfolioLink && (
                                <div className="flex items-center gap-1">
                                    <LinkIcon className="w-4 h-4" />
                                    <a href={user.portfolioLink} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">{user.portfolioLink}</a>
                                </div>
                            )}
                            <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                Joined {user.createdAt.toLocaleDateString()}
                            </div>
                        </div>

                        <div className="flex gap-6 text-sm">
                            <div><span className="font-bold text-white">{user._count.followedBy}</span> <span className="text-gray-500">Followers</span></div>
                            <div><span className="font-bold text-white">{user._count.following}</span> <span className="text-gray-500">Following</span></div>
                            <div><span className="font-bold text-white">{user._count.projects}</span> <span className="text-gray-500">Projects</span></div>
                        </div>
                    </div>

                    <div className="flex gap-3 pb-2">
                        {!isOwnProfile && (
                            <>
                                <FollowButton targetUserId={user.id} isFollowing={isFollowing} />
                                <Link href={`/messages?recipientId=${user.id}`}>
                                    <Button variant="outline" className="gap-2 border-white/10 hover:bg-white/5 text-white">
                                        <MessageSquare className="w-4 h-4" />
                                        Message
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>

                {/* Tabs - Client Component */}
                <ProfileTabs posts={profilePosts as any} />
            </div>
        </main>
    );
}
