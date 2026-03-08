"use client";

import { Navbar } from "@/components/layout/navbar";
import { PostCard } from "@/components/features/feed/post-card";
import { Button } from "@/components/ui/button";
import { Search, Filter, Sparkles, Flame, Clock, Trophy } from "lucide-react";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";

interface ExploreClientProps {
    user?: {
        id: string;
        firstName: string;
        lastName: string;
        email: string;
    } | null;
}

export function ExploreClient({ user }: ExploreClientProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeFilter, setActiveFilter] = useState("All");

    const filters = [
        { name: "All", icon: null },
        { name: "Trending", icon: Flame },
        { name: "Newest", icon: Clock },
        { name: "Curated", icon: Sparkles },
        { name: "Top Rated", icon: Trophy },
    ];

    // Mock Data
    const allPosts = [
        {
            id: "1",
            creator: { id: "user-1", name: "Neon Artist", role: "3D Generalist", avatar: "https://github.com/shadcn.png" },
            content: { type: "image" as const, src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop", aspectRatio: "video" },
            title: "Cyberpunk Cityscape",
            description: "A deep dive into neon aesthetics.",
            tags: ["3D", "Cyberpunk", "Blender"],
            stats: { likes: 1200 }
        },
        {
            id: "2",
            creator: { id: "user-2", name: "Sarah Design", role: "UI/UX", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop" },
            content: { type: "image" as const, src: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2670&auto=format&fit=crop", aspectRatio: "square" },
            title: "Abstract Fluidity",
            description: "Exploration of fluid dynamics in color.",
            tags: ["Abstract", "Art", "Colors"],
            stats: { likes: 850 }
        },
        {
            id: "3",
            creator: { id: "user-3", name: "Code Master", role: "Dev", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=1000&auto=format&fit=crop" },
            content: { type: "image" as const, src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop", aspectRatio: "video" },
            title: "Tech Noir Environment",
            description: "Unreal Engine 5 real-time render.",
            tags: ["UE5", "Environment", "SciFi"],
            stats: { likes: 2100 }
        },
        {
            id: "4",
            creator: { id: "user-4", name: "Alex Rivera", role: "Pro Artist", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1000&auto=format&fit=crop" },
            content: { type: "image" as const, src: "https://images.unsplash.com/photo-1618172193763-c511deb635ca?q=80&w=2564&auto=format&fit=crop", aspectRatio: "square" },
            title: "Geometric Harmony",
            description: "Procedural geometry study.",
            tags: ["Geometry", "Procedural", "Design"],
            stats: { likes: 560 }
        },
        {
            id: "5",
            creator: { id: "user-5", name: "Lena Motion", role: "Motion Designer", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1000&auto=format&fit=crop" },
            content: { type: "image" as const, src: "https://images.unsplash.com/photo-1633218388467-539655d20af9?q=80&w=2670&auto=format&fit=crop", aspectRatio: "video" },
            title: "Kinetic Typography",
            description: "Moving words that inspire.",
            tags: ["Motion", "Typography", "AfterEffects"],
            stats: { likes: 930 }
        },
    ];

    const filteredPosts = useMemo(() => {
        return allPosts.filter(post => {
            const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

            // Mock filter logic (in real app, this would query backend)
            const matchesFilter = activeFilter === "All" ? true :
                activeFilter === "Trending" ? post.stats.likes > 1000 :
                    activeFilter === "Newest" ? true : // Assuming sorted by default
                        activeFilter === "Curated" ? parseInt(post.id) % 2 === 0 : // Arbitrary
                            activeFilter === "Top Rated" ? post.stats.likes > 2000 : true;

            return matchesSearch && matchesFilter;
        });
    }, [searchQuery, activeFilter]);

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar user={user} />

            <div className="pt-24 px-4 md:px-8 max-w-7xl mx-auto">
                {/* Header & Search */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 mb-4">
                            Explore
                        </h1>
                        <p className="text-gray-400 max-w-md">
                            Discover the latest works from top creators in the Exposia community.
                        </p>
                    </div>

                    <div className="w-full md:w-auto flex flex-col gap-4">
                        <div className="relative group w-full md:w-80">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-lg blur opacity-30 group-hover:opacity-75 transition duration-500" />
                            <div className="relative flex items-center bg-black rounded-lg border border-white/10 px-4 py-2.5">
                                <Search className="w-5 h-5 text-gray-400 mr-3" />
                                <input
                                    type="text"
                                    placeholder="Search tags, titles..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="bg-transparent border-none outline-none text-sm text-white placeholder:text-gray-600 w-full"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-3 mb-10">
                    {filters.map((filter) => (
                        <button
                            key={filter.name}
                            onClick={() => setActiveFilter(filter.name)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${activeFilter === filter.name
                                ? "bg-primary/10 border-primary text-primary shadow-[0_0_10px_rgba(0,240,255,0.3)]"
                                : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            {filter.icon && <filter.icon className="w-4 h-4" />}
                            {filter.name}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 pb-20">
                    {filteredPosts.length > 0 ? (
                        filteredPosts.map((post) => (
                            <div key={post.id} className="break-inside-avoid">
                                <PostCard post={post} />
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20 text-gray-500">
                            <p>No results found for "{searchQuery}"</p>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
