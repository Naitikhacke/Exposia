"use client";

import { LeftSidebar } from "@/components/layout/sidebar-left";
import { RightSidebar } from "@/components/layout/sidebar-right";
import { PostCard } from "./post-card";
import { motion } from "framer-motion";

interface FeedPageProps {
    posts: any[];
    user?: any;
}

export function FeedPage({ posts, user }: FeedPageProps) {

    return (
        <div className="min-h-screen bg-background pt-24 pb-10">
            <div className="max-w-[1600px] mx-auto px-4 md:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Left Sidebar */}
                    <div className="hidden lg:block lg:col-span-3 xl:col-span-3">
                        <LeftSidebar user={user} />
                    </div>

                    {/* Main Feed */}
                    <div className="col-span-1 lg:col-span-9 xl:col-span-6 mx-auto w-full max-w-2xl xl:max-w-none">
                        {/* Stories / Quick Updates could go here */}

                        <div className="space-y-6">
                            {posts.map((post) => (
                                <PostCard key={post.id} post={post} />
                            ))}
                        </div>

                        {/* Loading / End of Feed */}
                        <div className="py-8 text-center">
                            <div className="inline-block w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                        </div>
                    </div>

                    {/* Right Sidebar */}
                    <div className="hidden xl:block xl:col-span-3">
                        <RightSidebar />
                    </div>

                </div>
            </div>
        </div>
    );
}
