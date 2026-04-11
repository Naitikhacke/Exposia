"use client";

import { LeftSidebar } from "@/components/layout/sidebar-left";
import { RightSidebar } from "@/components/layout/sidebar-right";
import { PostCard } from "./post-card";
import { motion } from "framer-motion";

interface FeedPageProps {
    posts: any[];
    user?: any;
    activity?: {
        newProjects: number;
        newCreators: number;
    };
    trendingProjects?: any[];
    trendingTags?: string[];
}

export function FeedPage({ posts, user, activity, trendingProjects, trendingTags }: FeedPageProps) {

    return (
        <div className="min-h-screen pt-24 pb-10">
            <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8 flex justify-center items-start gap-8">

                {/* Left Sidebar */}
                <div className="hidden lg:block w-[280px] shrink-0 sticky top-24 h-[calc(100vh-8rem)] overflow-y-auto no-scrollbar pb-8">
                    <LeftSidebar user={user} />
                </div>

                {/* Main Feed */}
                <div className="flex-1 w-full max-w-[640px]">
                    <div className="space-y-8">
                        {posts.map((post) => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>

                    {/* Loading / End of Feed */}
                    <div className="py-8 text-center">
                        <div className="inline-block w-8 h-8 border-[3px] border-primary/20 border-t-primary rounded-full animate-spin" />
                    </div>
                </div>

                <div className="hidden xl:block w-[300px] shrink-0 sticky top-24 h-[calc(100vh-8rem)] overflow-y-auto no-scrollbar pb-8">
                    <RightSidebar 
                        activity={activity} 
                        trendingProjects={trendingProjects}
                        trendingTags={trendingTags}
                    />
                </div>

            </div>
        </div>
    );
}
